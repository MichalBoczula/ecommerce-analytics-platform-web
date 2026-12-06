import type { AnalysisRepository } from '../../domain/interfaces/analysis-repository';
import { fromResponse, toRequest } from '../mappers/analysis-mapper';
export const repository: AnalysisRepository = {
  async run(filters, signal) {
    try {
      const response = await fetch('/api/v1/analyses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(toRequest(filters)),
        signal,
      });
      if (!response.ok)
        return {
          error:
            response.status === 503
              ? 'unavailable'
              : [401, 403].includes(response.status)
                ? 'denied'
                : response.status === 422
                  ? 'invalid'
                  : 'connection',
        };
      return { data: fromResponse(await response.json(), filters) };
    } catch {
      return { error: 'connection' };
    }
  },
};
