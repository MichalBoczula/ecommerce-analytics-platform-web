import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react';
import {
  defaultFilters,
  type Filters,
  type Result,
  type Failure,
} from '../domain/model/analysis';
import { repository } from '../infrastructure/api/http-analysis-repository';
export const filterSlice = createSlice({
  name: 'filters',
  initialState: defaultFilters,
  reducers: {
    changed: (state, action: PayloadAction<Partial<Filters>>) => ({
      ...state,
      ...action.payload,
    }),
  },
});
export const analysisApi = createApi({
  reducerPath: 'analysisApi',
  baseQuery: fakeBaseQuery<Failure>(),
  endpoints: (build) => ({
    run: build.mutation<Result, Filters>({
      queryFn: (filters, { signal }) => repository.run(filters, signal),
    }),
  }),
});
