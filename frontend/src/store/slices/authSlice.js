import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import authService from "../../services/authService";

const storedUser = localStorage.getItem("user");
const storedToken = localStorage.getItem("token");

const initialState = {
  user: storedUser ? JSON.parse(storedUser) : null,
  token: storedToken || null,
  loading: false,
  error: null
};

export const login = createAsyncThunk(
  "auth/login",
  async ({ username, password }, { rejectWithValue }) => {
    try {
      const data = await authService.login(username, password);

      return {
        token: data.token,
        user: {
          username: data.username,
          role: data.role
        }
      };
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.response?.data ||
        error.message ||
        "Login failed";

      return rejectWithValue(message);
    }
  }
);

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    setLoginSuccess: (state, action) => {
      const payload = action.payload || {};

      let user = payload.user;

      if (!user && (payload.username || payload.role)) {
        user = {
          username: payload.username,
          role: payload.role
        };
      }

      state.token = payload.token || null;
      state.user = user || null;
      state.loading = false;
      state.error = null;

      if (state.token) {
        localStorage.setItem("token", state.token);
      }

      if (state.user) {
        localStorage.setItem("user", JSON.stringify(state.user));
      }
    },

    setLoginFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload || "Login failed";
    },

    setLogout: (state) => {
      state.user = null;
      state.token = null;
      state.loading = false;
      state.error = null;

      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }
  },

  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.token = action.payload.token;
        state.user = action.payload.user;

        localStorage.setItem("token", action.payload.token);
        localStorage.setItem(
          "user",
          JSON.stringify(action.payload.user)
        );
      })

      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Login failed";
      });
  }
});

export const {
  setLoginSuccess,
  setLoginFailure,
  setLogout
} = authSlice.actions;

export default authSlice.reducer;