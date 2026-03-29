import {createSlice, createAsyncThunk, PayloadAction} from '@reduxjs/toolkit';
import {authHeader} from '../../utils/auth-header';

import {API_URL} from './../../utils/config';

export const getProvider = createAsyncThunk(
  'serviceProvidersSlice/getProvider',
  async ({id}: any) => {
    let header: any = await authHeader();
    const response = await fetch(`${API_URL}/service-providers/${id}`, {
      method: 'GET',
      headers: header,
    });
    return (await response.json()) as any;
  },
);

const serviceProvidersSlice = createSlice({
  name: 'serviceProviders',
  initialState: {
    provider: null as any,
    loading: false,
  },
  reducers: {
    clearMessage(state: any) {
      state.status = null;
    },
  },
  extraReducers: builder => {
    //GET PROVIDER
    builder.addCase(getProvider.pending, state => {
      console.log('Pending');
      state.loading = true;
    });
    builder.addCase(getProvider.fulfilled, (state, action) => {
      console.log('Fulfilled case');
      console.log(action.payload);

      if (action.payload.status) {
        state.provider = action.payload.data.provider;
      }

      state.loading = false;
    });
    builder.addCase(getProvider.rejected, (state, action) => {
      console.log('Rejected');
      console.log(action.error);
      //   updateStatus(state, 'Something went wrong, please try again later');
      state.loading = false;
    });
  },
});

export const {clearMessage} = serviceProvidersSlice.actions;

export default serviceProvidersSlice.reducer;
