import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Filters, Result, Failure } from '../domain/model/settlement';
import { repository } from '../infrastructure/api/http-settlement-repository';
export const settlementApi = createApi({
  reducerPath: 'settlementApi',
  baseQuery: fakeBaseQuery<Failure>(),
  endpoints: (build) => ({
    run: build.mutation<Result, Filters>({
      queryFn: (filters, { signal }) => repository.run(filters, signal),
    }),
  }),
});
