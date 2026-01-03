import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import axios from "../../shared/axios";
import { User } from "../../shared/types";

interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  loading: false,
  error: null,
};

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (credentials: any, { rejectWithValue }) => {
    try {
      const response = await axios.post("/auth/signin", credentials);
      localStorage.setItem("token", response.data.token);
      return {
        ...response.data.user,
        emailVerified: false,
        photoURL: response.data.user.photoURL || null
      } as User;
    } catch (err: any) {
      // Backend returns simple strings like "User already exists"
      return rejectWithValue(typeof err.response?.data === 'string' ? err.response.data : "Login failed");
    }
  }
);

export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (credentials: any, { rejectWithValue }) => {
    try {
      await axios.post("/auth/signup", credentials);
      return true;
    } catch (err: any) {
      return rejectWithValue(typeof err.response?.data === 'string' ? err.response.data : "Registration failed");
    }
  }
);

export const fetchCurrentUser = createAsyncThunk(
  "auth/fetchCurrentUser",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get("/auth/me");
      return {
        ...response.data,
        emailVerified: false,
        photoURL: response.data.photoURL || null
      } as User;
    } catch (err: any) {
      // If 401/403, just invalid token
      return rejectWithValue("Invalid token");
    }
  }
);

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCurrentUser: (state, action: PayloadAction<User | null>) => {
      state.user = action.payload;
    },
    logout: (state) => {
      state.user = null;
      localStorage.removeItem("token");
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(registerUser.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(registerUser.fulfilled, (state) => { state.loading = false; state.error = null; })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchCurrentUser.fulfilled, (state, action) => {
        state.user = action.payload;
      });
  }
});

export const { setCurrentUser, logout } = authSlice.actions;

export default authSlice.reducer;
