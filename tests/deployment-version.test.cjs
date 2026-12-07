const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {execFileSync}=require('node:child_process');
const {assessDeployment,readWaitConfig,waitForDeployment}=require('../scripts/check-tools-production.cjs');
const {selectNhtsaGmt400Model}=require('../scripts/check-official-production.cjs');
function fixture(task) {const cwd=fs.mkdtempSync(path.join(os.tmpdir(),'gmt-version-')); const git=(...args)=>execFileSync('git',args,{cwd,encoding:'utf8',stdio:['ignore','pipe','pipe']}).trim(); const cleanup=()=>fs.rmSync(cwd,{recursive:true,force:true}); try {git('init');git('config','user.email','test@example.invalid');git('config','user.name','Synthetic test');git('config','commit.gpgsign','false');fs.mkdirSync(path.join(cwd,'src'));fs.mkdirSync(path.join(cwd,'.diagnostics'));fs.writeFileSync(path.join(cwd,'src/app.txt'),'base');git('add','.');git('commit','-m','base');const base=git('rev-parse','HEAD');const commit=(file,text)=>{fs.writeFileSync(path.join(cwd,file),text);git('add','.');git('commit','-m','test change');return git('rev-parse','HEAD');};const result=task({cwd,git,base,commit}); if (result && typeof result.then === 'function') return result.finally(cleanup); cleanup(); return result;} catch (error) {cleanup(); throw error;} }
test('exact commit passes and malformed SHA fails',()=>fixture(({cwd,base})=>{assert.equal(assessDeployment(base,base,cwd).passed,true);assert.equal(assessDeployment(base,'main;bad',cwd).passed,false);}));
test('descendant with only diagnostic reports passes',()=>fixture(({cwd,base,commit})=>{const newer=commit('.diagnostics/report.json','{}');const result=assessDeployment(base,newer,cwd);assert.equal(result.passed,true);assert.equal(result.reason,'descendant_differs_only_in_reports');}));
test('older commit remains rejected even when difference is only a report',()=>fixture(({cwd,base,commit})=>{const newer=commit('.diagnostics/report.json','{}');assert.equal(assessDeployment(newer,base,cwd).passed,false);}));
test('source or workflow changes in a descendant remain rejected',()=>fixture(({cwd,base,commit})=>{const newer=commit('src/app.txt','changed code');assert.equal(assessDeployment(base,newer,cwd).passed,false);fs.mkdirSync(path.join(cwd,'.github/workflows'),{recursive:true});const workflow=commit('.github/workflows/test.yml','name: test');assert.equal(assessDeployment(newer,workflow,cwd).passed,false);}));
test('readWaitConfig defaults to 30 attempts x 30s and honors env overrides',()=>{
 assert.deepEqual(readWaitConfig({}),{attempts:30,intervalMs:30000});
 assert.deepEqual(readWaitConfig({DEPLOY_WAIT_ATTEMPTS:'0',DEPLOY_WAIT_INTERVAL_MS:'-5'}),{attempts:30,intervalMs:30000});
 assert.deepEqual(readWaitConfig({DEPLOY_WAIT_ATTEMPTS:'4',DEPLOY_WAIT_INTERVAL_MS:'0'}),{attempts:4,intervalMs:0});
});
test('waitForDeployment passes when deployment catches up on subsequent attempt',async()=>{
 await fixture(async({cwd,base,commit})=>{
  const newer=commit('src/app.txt','deployed build');
  const seen=[base,base,newer];
  const sleeps=[];
  const logs=[];
  let index=0;
  const result=await waitForDeployment({
   expectedSha:newer,
   attempts:5,
   intervalMs:25,
   readStatus:async()=>({response:{ok:true},data:{deployment:{commitSha:seen[index++]}}}),
   fetchCommit:()=>{},
   assess:(expected,deployed)=>assessDeployment(expected,deployed,cwd),
   sleepFn:async ms=>{sleeps.push(ms);},
   log:msg=>logs.push(msg)
  });
  assert.equal(result.deployedSha,newer);
  assert.equal(result.version.passed,true);
  assert.equal(result.version.reason,'sha_matched');
  assert.deepEqual(sleeps,[25,25]);
  assert.equal(index,3);
  assert.ok(logs.some(line=>line.includes('attempt 3/5: verified')));
 });
});
test('waitForDeployment fails cleanly on timeout while honoring env configuration',async()=>{
 await fixture(async({cwd,base,commit})=>{
  const newer=commit('src/app.txt','pending deploy');
  const prevAttempts=process.env.DEPLOY_WAIT_ATTEMPTS;
  const prevInterval=process.env.DEPLOY_WAIT_INTERVAL_MS;
  process.env.DEPLOY_WAIT_ATTEMPTS='3';
  process.env.DEPLOY_WAIT_INTERVAL_MS='10';
  const sleeps=[];
  const logs=[];
  try {
   const result=await waitForDeployment({
    expectedSha:newer,
    readStatus:async()=>({response:{ok:true},data:{deployment:{commitSha:base}}}),
    fetchCommit:()=>{},
    assess:(expected,deployed)=>assessDeployment(expected,deployed,cwd),
    sleepFn:async ms=>{sleeps.push(ms);},
    log:msg=>logs.push(msg)
   });
   assert.equal(result.deployedSha,base);
   assert.equal(result.version.passed,false);
   assert.equal(result.version.reason,'deployment_not_reached_within_timeout');
   assert.equal(result.version.lastReason,'deployed_commit_does_not_include_audited_commit');
   assert.equal(result.version.attempts,3);
   assert.deepEqual(sleeps,[10,10]);
   assert.ok(logs.some(line=>line.includes('attempt 1/3: waiting')));
  } finally {
   if (prevAttempts===undefined) delete process.env.DEPLOY_WAIT_ATTEMPTS; else process.env.DEPLOY_WAIT_ATTEMPTS=prevAttempts;
   if (prevInterval===undefined) delete process.env.DEPLOY_WAIT_INTERVAL_MS; else process.env.DEPLOY_WAIT_INTERVAL_MS=prevInterval;
  }
 });
});
test('waitForDeployment rejects missing expected SHA immediately without waiting',async()=>{
 const sleeps=[];
 const result=await waitForDeployment({
  expectedSha:null,
  attempts:5,
  intervalMs:100,
  readStatus:async()=>({response:{ok:true},data:{deployment:{commitSha:'a'.repeat(40)}}}),
  fetchCommit:()=>{},
  sleepFn:async ms=>{sleeps.push(ms);},
  log:()=>{}
 });
 assert.equal(result.version.passed,false);
 assert.equal(result.version.reason,'deployment_sha_unavailable_or_invalid');
 assert.equal(sleeps.length,0);
});
test('selectNhtsaGmt400Model prefers Tahoe/Suburban and falls back to C/K Pickups',()=>{
 const withBoth=[{text:'C/K PICKUPS',value:'C/K PICKUPS'},{text:'TAHOE',value:'TAHOE'}];
 assert.equal(selectNhtsaGmt400Model(withBoth)?.value,'TAHOE');
 const withSuburban=[{text:'C/K PICKUPS',value:'C/K PICKUPS'},{text:'Suburban 1500',value:'Suburban 1500'}];
 assert.equal(selectNhtsaGmt400Model(withSuburban)?.value,'Suburban 1500');
 const nhtsa1999=['BLAZER','ASTRO','C/K PICKUPS','BERETTA','C SERIES','BUS CHASSIS','C/K SERIES','C PICKUP','C/K CHASSIS CAB','C/K 3500'].map(v=>({text:v,value:v}));
 assert.equal(selectNhtsaGmt400Model(nhtsa1999)?.value,'C/K PICKUPS');
 assert.equal(selectNhtsaGmt400Model([{text:'C/K  Pickup',value:' c/k  pickup '}])?.value,' c/k  pickup ');
 assert.equal(selectNhtsaGmt400Model([{text:'ASTRO',value:'ASTRO'},{text:'BLAZER',value:'BLAZER'}]),null);
 assert.equal(selectNhtsaGmt400Model([]),null);
 assert.equal(selectNhtsaGmt400Model(null),null);
});
