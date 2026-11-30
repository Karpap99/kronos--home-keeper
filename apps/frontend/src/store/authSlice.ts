import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { isAxiosError } from 'axios';
import { apiClient, getStoredToken, setStoredToken } from '../api/client';

export interface AuthUser {
  id: string;
  email: string;
}

interface AuthResponse {
  accessToken: string;
  user: AuthUser;
}

interface CredentialsPayload {
  email: string;
  password: string;
}

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  token: getStoredToken(),
  status: 'idle',
  error: null,
};

function extractErrorMessage(error: unknown, fallback: string): string {
  if (isAxiosError<{ message?: string }>(error)) {
    return error.response?.data?.message ?? error.message ?? fallback;
  }
  return fallback;
}

export const login = createAsyncThunk<AuthResponse, CredentialsPayload, { rejectValue: string }>(
  'auth/login',
  async (credentials, { rejectWithValue }) => {
    try {
      const { data } = await apiClient.post<AuthResponse>('/auth/login', credentials);
      setStoredToken(data.accessToken);
      return data;
    } catch (error) {
      return rejectWithValue(extractErrorMessage(error, 'Failed to sign in'));
    }
  },
);

export const register = createAsyncThunk<
  AuthResponse,
  CredentialsPayload,
  { rejectValue: string }
>('auth/register', async (credentials, { rejectWithValue }) => {
  try {
    const { data } = await apiClient.post<AuthResponse>('/auth/register', credentials);
    setStoredToken(data.accessToken);
    return data;
  } catch (error) {
    return rejectWithValue(extractErrorMessage(error, 'Failed to register'));
  }
});

export const fetchCurrentUser = createAsyncThunk<
  AuthUser,
  void,
  { rejectValue: string; state: { auth: AuthState } }
>(
  'auth/fetchCurrentUser',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await apiClient.get<AuthUser>('/auth/me');
      return data;
    } catch (error) {
      setStoredToken(null);
      return rejectWithValue(extractErrorMessage(error, 'Session expired'));
    }
  },
  {
    condition: (_, { getState }) =>
      Boolean(getState().auth.token) && getState().auth.status !== 'loading',
  },
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      state.status = 'idle';
      state.error = null;
      setStoredToken(null);
    },
    clearAuthError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.token = action.payload.accessToken;
        state.user = action.payload.user;
      })
      .addCase(login.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload ?? 'Failed to sign in';
      })
      .addCase(register.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.token = action.payload.accessToken;
        state.user = action.payload.user;
      })
      .addCase(register.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload ?? 'Failed to register';
      })
      .addCase(fetchCurrentUser.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchCurrentUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = action.payload;
      })
      .addCase(fetchCurrentUser.rejected, (state, action) => {
        state.status = 'failed';
        state.token = null;
        state.user = null;
        state.error = action.payload ?? 'Session expired';
      });
  },
});

export const { logout, clearAuthError } = authSlice.actions;
export default authSlice.reducer;
