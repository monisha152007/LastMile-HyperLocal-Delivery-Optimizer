import { createSlice } from "@reduxjs/toolkit";

const savedUser = localStorage.getItem("user");
const savedToken = localStorage.getItem("token");

const initialState = {
    user: savedUser ? JSON.parse(savedUser) : null,
    token: savedToken || null,
    isAuthenticated: !!savedToken
};

const authSlice = createSlice({
    name: "auth",

    initialState,

    reducers: {

        login: (state, action) => {

            const {
                token,
                username,
                role
            } = action.payload;

            state.token = token;

            state.user = {
                username,
                role
            };

            state.isAuthenticated = true;

            localStorage.setItem(
                "token",
                token
            );

            localStorage.setItem(
                "user",
                JSON.stringify(state.user)
            );
        },

        logout: (state) => {

            state.user = null;
            state.token = null;
            state.isAuthenticated = false;

            localStorage.removeItem("token");
            localStorage.removeItem("user");
        }

    }
});

export const {
    login,
    logout
} = authSlice.actions;

export default authSlice.reducer;