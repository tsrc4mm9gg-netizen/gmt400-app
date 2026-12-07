const fs = require('node:fs');
const { spawnSync } = require('node:child_process');
const origin = 'https://www.gmt400.pl';
const DEFAULT_WAIT_ATTEMPTS = 30;
const DEFAULT_WAIT_INTERVAL_MS = 30000;
const checks = [], catalogChecks = [];
const sleep = ms => new Promise(resolve => setTimeout(resolve,ms));
const isFullSha = value => typeof value === 'string' && /^[a-f0-9]{40}$/i.test(value);
function parseIntEnv(raw, min, fallback) {
 const parsed = Number.parseInt(raw ?? '', 10);
 return Number.isInteger(parsed) && parsed >= min ? parsed : fallback;
}
function readWaitConfig(env = process.env) {
 return {
  attempts: parseIntEnv(env.DEPLOY_WAIT_ATTEMPTS, 1, DEFAULT_WAIT_ATTEMPTS),
  intervalMs: parseIntEnv(env.DEPLOY_WAIT_INTERVAL_MS, 0, DEFAULT_WAIT_INTERVAL_MS)
 };
}
function fetchRemoteCommit(sha) {
 if (!isFullSha(sha)) return;
 if (spawnSync('git',['cat-file','-e',sha+'^{commit}'],{timeout:10000}).status !== 0) spawnSync('git',['fetch','--no-tags','origin',sha],{timeout:20000,stdio:'ignore'});
}
function assessDeployment(expected,deployed,cwd = process.cwd()) {
 if (![expected,deployed].every(isFullSha)) return {passed:false,reason:'deployment_sha_unavailable_or_invalid'};
 const git = args => spawnSync('git',args,{cwd,encoding:'utf8',timeout:15000});
 for (const sha of [expected,deployed]) if (git(['cat-file','-e',sha+'^{commit}']).status !== 0) return {passed:false,reason:'commit_history_unavailable'};
 if (expected === deployed) return {passed:true,reason:'sha_matched'};
 if (git(['merge-base','--is-ancestor',expected,deployed]).status !== 0) return {passed:false,reason:'deployed_commit_does_not_include_audited_commit'};
 const diff = git(['diff','--name-only',expected,deployed]);
 if (diff.status !== 0) return {passed:false,reason:'commit_comparison_failed'};
 const changedFiles = diff.stdout.trim() ? diff.stdout.trim().split('\n') : [];
 const meaningful = changedFiles.filter(path => !path.startsWith('.diagnostics/'));
 return {passed:meaningful.length === 0,reason:meaningful.length ? 'application_or_configuration_changed' : 'descendant_differs_only_in_reports',changedFiles};
}
async function read(path) { const response = await fetch(origin+path,{cache:'no-store',headers:{Accept:'application/json'},signal:AbortSignal.timeout(15000)}); return {response,data:await response.json()}; }
async function probe(name,path,status,validate) {
 const row = {name,path,passed:false,checkedAt:new Date().toISOString()};
 try { const {response,data} = await read(path); row.status = response.status; row.passed = response.status === status && Boolean(validate(data)); row.reason = row.passed ? 'response_contract_passed' : 'unexpected_status_or_payload'; } catch (error) {row.reason = 'network_timeout_or_invalid_json'; row.error = error.message;}
 checks.push(row);
}
/** Poll deployment status until expectedSha is included or wait budget expires. */
async function waitForDeployment({
 expectedSha = process.env.GITHUB_SHA || null,
 attempts,
 intervalMs,
 readStatus = () => read('/api/status'),
 fetchCommit = fetchRemoteCommit,
 assess = assessDeployment,
 sleepFn = sleep,
 log = console.log
} = {}) {
 const config = readWaitConfig();
 const maxAttempts = Number.isInteger(attempts) && attempts > 0 ? attempts : config.attempts;
 const waitMs = Number.isInteger(intervalMs) && intervalMs >= 0 ? intervalMs : config.intervalMs;
 let deployedSha = null, lastSeenSha = null, version = {passed:false,reason:'deployment_sha_unavailable_or_invalid'};
 for (let attempt = 0; attempt < maxAttempts; attempt++) {
  try {
   const {response,data} = await readStatus();
   deployedSha = response?.ok ? data?.deployment?.commitSha || null : null;
   if (deployedSha) lastSeenSha = deployedSha;
  } catch {
   deployedSha = null;
  }
  await fetchCommit(deployedSha);
  version = assess(expectedSha,deployedSha);
  if (version.passed) {
   log(`[deploy-wait] attempt ${attempt + 1}/${maxAttempts}: verified (${version.reason}, expected=${expectedSha}, deployed=${deployedSha})`);
   return {deployedSha,version};
  }
  if (!isFullSha(expectedSha)) {
   log(`[deploy-wait] attempt ${attempt + 1}/${maxAttempts}: invalid expected SHA (${version.reason}, expected=${expectedSha || 'none'}, deployed=${deployedSha || 'none'})`);
   return {deployedSha:deployedSha || lastSeenSha,version:{...version,attempts:attempt + 1}};
  }
  if (attempt === 0 || (attempt + 1) % 5 === 0 || attempt === maxAttempts - 1) {
   log(`[deploy-wait] attempt ${attempt + 1}/${maxAttempts}: waiting (${version.reason}, expected=${expectedSha}, deployed=${deployedSha || 'none'})`);
  }
  if (attempt < maxAttempts - 1) await sleepFn(waitMs);
 }
 const finalSha = deployedSha || lastSeenSha;
 const timeoutReason = version.reason === 'application_or_configuration_changed' ? version.reason : 'deployment_not_reached_within_timeout';
 return {
  deployedSha: finalSha,
  version: {
   ...version,
   passed: false,
   reason: timeoutReason,
   lastReason: version.reason,
   attempts: maxAttempts
  }
 };
}
async function main() {
 checks.length = 0;
 catalogChecks.length = 0;
 const expectedSha = process.env.GITHUB_SHA || null;
 const {deployedSha,version} = await waitForDeployment({expectedSha});
 checks.push({name:'Deployment contains audited application version',expectedSha,deployedSha,...version});
 const approx = (a,b,tolerance=.051) => typeof a === 'number' && Number.isFinite(a) && Math.abs(a-b)<=tolerance;
 await probe('Pressure conversion','/api/units?type=pressure&value=32',200,p => approx(p.output?.value,32*.0689475729,.000001));
 await probe('Polish decimal comma','/api/units?type=length&value=1%2C5',200,p => approx(p.output?.value,1.5*1.609344,.000001));
 await probe('Invalid conversion type','/api/units?type=constructor&value=1',400,p => typeof p.error === 'string');
 await probe('RPO lookup','/api/rpo?q=G80%20Z71',200,p => ['G80','Z71'].every(code => p.results?.some(item => item.code === code)));
 await probe('RPO invalid limit','/api/rpo?q=G80&limit=-1',400,p => typeof p.error === 'string');
 await probe('Polish diagnostic search','/api/diagnostics?q=wypadanie%20zaplonow&system=OBD-II',200,p => p.results?.some(item => item.code === 'P0300'));
 await probe('OBD combined filter','/api/diagnostics?q=P0300&system=OBD-I',200,p => Array.isArray(p.results) && p.results.length === 0);
 await probe('Tire calculation','/api/calculators?tool=tire&width=265&aspect=75&rim=16&oldWidth=235&oldAspect=75&oldRim=16&speed=60&axleRatio=3.73',200,p => approx(p.actualSpeedAtIndicatedSpeed,60*(16*25.4+2*265*.75)/(16*25.4+2*235*.75)));
 await probe('Negative tire speed rejected','/api/calculators?tool=tire&width=265&aspect=75&rim=16&speed=-1',400,p => typeof p.error === 'string');
 await probe('Gear ratio','/api/calculators?tool=gear-ratio&tireDiameterInches=31.6&engineRpm=2000&transmissionRatio=1&axleRatio=3.73',200,p => approx(p.speedMph,2000*31.6/(3.73*336.13)));
 await probe('Compression ratio','/api/calculators?tool=compression-ratio&cylinderVolumeCc=716&combustionChamberCc=64',200,p => approx(p.compressionRatio,780/64,.0051));
 await probe('1999 Suburban 2WD catalog links','/api/parts?model=Suburban%201500&year=1999&engine=5.7L%20V8&drivetrain=2wd',200,p => p.coverage?.completePartsCatalog === false && p.externalCatalogs?.length === 1 && p.externalCatalogs[0].drivetrain === '2wd');
 const catalogs = [
  ['FRAM air filter catalog','https://www.fram.com/engine-air-filters/chevrolet/k1500-suburban/1999'],
  ['Summit WIX oil filter catalog','https://www.summitracing.com/search/brand/wix-filters/part-type/oil-filters/year/1999/make/chevrolet/model/k1500-suburban/engine-size/5-7l-350'],
  ['RockAuto oil filter catalog','https://www.rockauto.com/en/catalog/chevrolet,1999,c1500+suburban,5.7l+v8,1352988,engine,oil+filter,5340']
 ];
 for (const [name,url] of catalogs) {
  const row = {name,url,passed:false,scope:'HTTP HTML availability only, not verified fitment'};
  try {const response = await fetch(url,{headers:{Accept:'text/html'},signal:AbortSignal.timeout(20000)}); row.status=response.status; row.finalUrl=response.url; const html=await response.text(); row.passed=response.ok && /text\/html/i.test(response.headers.get('content-type') || '') && html.length>100 && !/access denied|verify you are human|captcha challenge/i.test(html); row.reason=row.passed ? 'html_available_not_fitment_verified' : 'catalog_availability_not_confirmed';} catch (error) {row.reason='catalog_network_or_timeout'; row.error=error.message;}
  catalogChecks.push(row);
  if (!row.passed) console.warn('::warning::External catalog not verified: '+name+' — '+row.reason);
 }
 const applicationPassed=checks.length===13 && checks.every(row=>row.passed);
 const catalogsVerified=catalogChecks.length===3 && catalogChecks.every(row=>row.passed);
 const report={auditorCodeSha:expectedSha,deployedSha,runId:process.env.GITHUB_RUN_ID || null,checkedAt:new Date().toISOString(),origin,applicationPassed,catalogsVerified,passed:applicationPassed && catalogsVerified,conclusion:!applicationPassed ? 'application_verification_failed' : catalogsVerified ? 'all_scoped_checks_passed' : 'application_passed_with_external_catalog_warnings',scope:'Live application contracts and validated commit ancestry. Only .diagnostics differences are allowed in descendants. Catalog monitoring is separate; full passed remains false when any catalog is unverified. No VIN or credentials submitted to tested endpoints.',checks,catalogChecks};
 fs.mkdirSync('.diagnostics',{recursive:true}); fs.writeFileSync('.diagnostics/tools-production-report.json',JSON.stringify(report,null,2)+'\n');
 if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,'### Production application: '+(applicationPassed?'PASS':'FAIL')+'\n### External catalogs: '+(catalogsVerified?'VERIFIED':'WARNINGS — NOT FULLY VERIFIED')+'\n'+[...checks,...catalogChecks].map(row=>'- '+(row.passed?'PASS':'NOT VERIFIED')+': '+row.name+' — '+row.reason).join('\n')+'\nFull audit passed: '+report.passed+'\n');
 if (!applicationPassed) process.exitCode=1;
}
module.exports={assessDeployment,readWaitConfig,waitForDeployment,main};
if (require.main === module) main().catch(error=>{console.error(error.message);process.exitCode=1;});
