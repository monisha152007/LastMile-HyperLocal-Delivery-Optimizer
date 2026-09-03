import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import taskService from "../../services/taskService";

export const fetchTasks = createAsyncThunk(
  "tasks/fetchTasks",
  async (_, { rejectWithValue }) => {
    try {
      return await taskService.getAllTasks();
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          error.response?.data ||
          error.message ||
          "Unable to fetch tasks"
      );
    }
  }
);

const taskSlice = createSlice({
  name: "tasks",

  initialState: {
    items: [],
    loading: false,
    error: null,
    searchQuery: ""
  },

  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },

    setTasks: (state, action) => {
      const data = action.payload;

      state.items = Array.isArray(data)
        ? data
        : data?.content || [];
    }
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;

        const data = action.payload;

        state.items = Array.isArray(data)
          ? data
          : data?.content || [];
      })

      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { setSearchQuery, setTasks } = taskSlice.actions;

export default taskSlice.reducer;