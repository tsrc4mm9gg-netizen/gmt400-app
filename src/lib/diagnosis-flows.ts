import type { Flow } from './diagnosis-flow';
import { FLOW_NIE_ODPALA_KRECI } from './flows/nie-odpala-kreci-5-7-1999';
import { FLOW_NIE_ODPALA_ROZRUSZNIK } from './flows/nie-odpala-rozrusznik-5-7-1999';

/** Rejestr ścieżek diagnostycznych krok po kroku. */
export const FLOWS: Flow[] = [FLOW_NIE_ODPALA_KRECI, FLOW_NIE_ODPALA_ROZRUSZNIK];

export function flowForSymptom(symptomId: string, answers: Record<string, string | undefined> = {}): Flow | undefined {
  if (symptomId === 'nie-odpala' && answers.rozrusznik === 'slabo') {
    return FLOW_NIE_ODPALA_ROZRUSZNIK;
  }
  return FLOWS.find(flow => flow.symptomId === symptomId);
}
