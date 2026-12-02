import type { Flow } from './diagnosis-flow';
import { FLOW_NIE_ODPALA_KRECI } from './flows/nie-odpala-kreci-5-7-1999';

/** Rejestr ścieżek diagnostycznych krok po kroku. */
export const FLOWS: Flow[] = [FLOW_NIE_ODPALA_KRECI];

export function flowForSymptom(symptomId: string): Flow | undefined {
  return FLOWS.find(flow => flow.symptomId === symptomId);
}
