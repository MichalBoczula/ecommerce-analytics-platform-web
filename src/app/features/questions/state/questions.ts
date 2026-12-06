import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react';
import { repository } from '../infrastructure/api/http-question-repository';
import type { Outcome, Problem, Question } from '../domain/model/question';
export const questionApi = createApi({
  reducerPath: 'questionApi',
  baseQuery: fakeBaseQuery<Problem>(),
  endpoints: (build) => ({
    interpret: build.mutation<Outcome, Question>({
      queryFn: (input, { signal }) => repository.interpret(input, signal),
    }),
  }),
});
