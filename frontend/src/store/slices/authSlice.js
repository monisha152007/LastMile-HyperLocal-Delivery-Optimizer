import { createSlice } from "@reduxjs/toolkit";

let savedUser = null;

try {
  const storedUser =
    localStorage.getItem("user");

  if (storedUser) {
    savedUser = JSON.parse(storedUser);
  }
} catch (error) {
  savedUser = null;
}

const savedToken =
  localStorage.getItem("token");

const initialState = {
  user: savedUser,
  token: savedToken || null,
  loading: false,
  error: null
};

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {

    loginSuccess: (state, action) => {
      const payload =
        action.payload || {};

      let user = payload.user;

      if (!user) {
        user = {
          username:
            payload.username || "",
          role:
            payload.role || ""
        };
      }

      state.user = user;
      state.token =
        payload.token || null;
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
      state.error =
        action.payload ||
        "Login failed";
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

// Compatibility aliases
export const setLoginSuccess =
  loginSuccess;

export const setLoginFailure =
  loginFailure;

export const setLogout =
  logout;

export default authSlice.reducer;