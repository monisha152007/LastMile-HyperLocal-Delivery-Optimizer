import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    tasks: [],
    loading: false,
    error: null
};

const taskSlice = createSlice({

    name: "tasks",

    initialState,

    reducers: {

        setTasks: (state, action) => {
            state.tasks = action.payload;
        },

        setLoading: (state, action) => {
            state.loading = action.payload;
        },

        setError: (state, action) => {
            state.error = action.payload;
        },

        clearTasks: (state) => {
            state.tasks = [];
            state.error = null;
        }

    }

});

export const {
    setTasks,
    setLoading,
    setError,
    clearTasks
} = taskSlice.actions;

export default taskSlice.reducer;