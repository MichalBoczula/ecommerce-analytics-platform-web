import type { Filters } from '../../../analysis/domain/model/analysis';
export type Locale = 'pl-PL' | 'en-GB';
export type Question = { question: string; locale: Locale };
export type Outcome =
  | { kind: 'ready'; filters: Filters }
  | { kind: 'clarification_required' | 'unsupported'; message: string };
export type Problem = 'denied' | 'invalid' | 'unavailable' | 'malformed';
