import { createSlice } from "@reduxjs/toolkit";

const savedUser = localStorage.getItem("user");
const savedToken = localStorage.getItem("token");

const initialState = {
  user: savedUser ? JSON.parse(savedUser) : null,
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
      state.token = payload.token || null;
      state.loading = false;
      state.error = null;

      if (state.token) {
        localStorage.setItem(
          "token",
          state.token
        );
      }

      if (state.user) {
        localStorage.setItem(
          "user",
          JSON.stringify(state.user)
        );
      }
    },

    loginFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload || "Login failed";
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

/*
  These aliases are included because some of your
  frontend files/tests use the setX names.
*/
export const setLoginSuccess = loginSuccess;
export const setLoginFailure = loginFailure;
export const setLogout = logout;

export default authSlice.reducer;