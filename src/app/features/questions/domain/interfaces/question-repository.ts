import type { Outcome, Problem, Question } from '../model/question';
export interface QuestionRepository {
  interpret(
    input: Question,
    signal: AbortSignal,
  ): Promise<{ data: Outcome } | { error: Problem }>;
}
