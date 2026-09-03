import { createSlice } from "@reduxjs/toolkit";

const savedUser = localStorage.getItem("user");
const savedToken = localStorage.getItem("token");

const initialState = {
  user: savedUser
    ? JSON.parse(savedUser)
    : null,

  token: savedToken || null,

  loading: false,

  error: null
};

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    loginSuccess: (state, action) => {
      const payload = action.payload || {};

      let user = payload.user;

      if (!user) {
        user = {
          username: payload.username,
          role: payload.role
        };
      }

      state.user = user;
      state.token = payload.token;
      state.loading = false;
      state.error = null;

      if (payload.token) {
        localStorage.setItem(
          "token",
          payload.token
        );
      }

      if (user) {
        localStorage.setItem(
          "user",
          JSON.stringify(user)
        );
      }
    },

    loginFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    logout: (state) => {
      state.user = null;
      state.token = null;
      state.loading = false;
      state.error = null;

      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }
  }
});

export const {
  loginSuccess,
  loginFailure,
  logout
} = authSlice.actions;

export default authSlice.reducer;