import type { QuestionRepository } from '../../domain/interfaces/question-repository';
import type { components } from '../../../../shared/infrastructure/analysis-schema';
import { mapProposal } from '../mappers/proposal';
export const repository: QuestionRepository = {
  async interpret(input, signal) {
    const payload: components['schemas']['QuestionRequest'] = input;
    try {
      const res = await fetch('/api/v1/analysis-proposals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal,
      });
      if (!res.ok)
        return {
          error: [401, 403].includes(res.status)
            ? 'denied'
            : res.status === 422
              ? 'invalid'
              : res.status === 502
                ? 'malformed'
                : 'unavailable',
        };
      try {
        return { data: mapProposal(await res.json()) };
      } catch {
        return { error: 'malformed' };
      }
    } catch {
      return { error: 'unavailable' };
    }
  },
};
