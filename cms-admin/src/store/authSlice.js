import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

// Safe localStorage access for SSR
const getStoredToken = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('adminToken') || null;
  }
  return null;
};

const getStoredUser = () => {
  if (typeof window !== 'undefined') {
    try {
      const u = localStorage.getItem('adminUser');
      return u ? JSON.parse(u) : null;
    } catch {
      return null;
    }
  }
  return null;
};

// Async login thunk
export const loginAdmin = createAsyncThunk(
  'auth/login',
  async ({ username, password }, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await response.json();
      if (!response.ok) {
        return rejectWithValue(data.error || 'Failed to login.');
      }
      return data; // { token, user: { username, id } }
    } catch (err) {
      return rejectWithValue('Network error. Please make sure the backend is running.');
    }
  }
);

// Async thunk to verify current session on load
export const checkSession = createAsyncThunk(
  'auth/checkSession',
  async (_, { getState, rejectWithValue }) => {
    const token = getState().auth.token;
    if (!token) return rejectWithValue('No token found');
    try {
      const response = await fetch(`${API_URL}/auth/me`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      if (!response.ok) {
        return rejectWithValue(data.error || 'Session expired');
      }
      return data; // { user: { username, id } }
    } catch (err) {
      return rejectWithValue('Network error');
    }
  }
);

const initialState = {
  token: getStoredToken(),
  user: getStoredUser(),
  isAuthenticated: !!getStoredToken(),
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.token = null;
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
      if (typeof window !== 'undefined') {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminUser');
      }
    },
    clearAuthError(state) {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // loginAdmin
      .addCase(loginAdmin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginAdmin.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.token = action.payload.token;
        state.user = action.payload.user;
        if (typeof window !== 'undefined') {
          localStorage.setItem('adminToken', action.payload.token);
          localStorage.setItem('adminUser', JSON.stringify(action.payload.user));
        }
      })
      .addCase(loginAdmin.rejected, (state, action) => {
        state.loading = false;
        state.isAuthenticated = false;
        state.error = action.payload;
      })
      // checkSession
      .addCase(checkSession.rejected, (state) => {
        state.token = null;
        state.user = null;
        state.isAuthenticated = false;
        if (typeof window !== 'undefined') {
          localStorage.removeItem('adminToken');
          localStorage.removeItem('adminUser');
        }
      });
  }
});

export const { logout, clearAuthError } = authSlice.actions;
export default authSlice.reducer;
