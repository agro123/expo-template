import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
//import type {PayloadAction} from '@reduxjs/toolkit';
//import type {PayloadAction} from '@reduxjs/toolkit';
//import {authApi} from 'config/services/authAPI';
import { clearReducer } from '../../config/utils/functions.utils';

export interface AuthState {
  loading: boolean;
  result: any;
  error: any;
  username: string | null;
  token: string | null;
  userData: any | null;
}

const initialState: AuthState = {
  loading: false,
  result: null,
  error: null,
  username: null,
  token: null,
  userData: null,
};

const reduxName = 'authRedux';

export const verifyUsername = createAsyncThunk('auth/verifyUsername', async ({ username }: any, { rejectWithValue }) => {
  try {
    return {};
  } catch (exc: any) {
      console.error(reduxName, 'auth/verifyUsername', exc?.message || exc);
      return rejectWithValue(exc);
  }
});

export const authSlice = createSlice({
  name: reduxName,
  initialState,
  reducers: {
    clearAuthRedux: clearReducer(initialState),
  },
  extraReducers: builder => {

    //verifyUsername
    builder.addCase(verifyUsername.pending, (state) => {
        state.loading = true;
        state.error = null;
    });
    builder.addCase(verifyUsername.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.result = payload;
    });
    builder.addCase(verifyUsername.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
    });

    /* builder.addMatcher(
      authApi.endpoints.verifyUsername.matchFulfilled,
      (state, {payload}) => {
        state.token = payload.token;
        state.username = payload.Usuario;
      },
    ); */
  },
});

export const {clearAuthRedux} = authSlice.actions;

export default authSlice.reducer;
