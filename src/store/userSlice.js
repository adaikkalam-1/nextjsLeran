import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const nearByGetThunk = createAsyncThunk("nearBy/get", async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  console.log("response", response);
  const data = await response.json();
  return data;
});

const initialState = {
  post: { data: [], loading: false, error: null },
  get: { data: [], loading: false, error: null },
  delete: { data: [], loading: false, error: null },
  update: { data: [], loading: false, error: null },
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(nearByGetThunk.pending, (state) => {
      state.get.loading = true;
    });
    builder.addCase(nearByGetThunk.fulfilled, (state, action) => {
      state.get.data = action.payload;
      state.get.loading = false;
    });
    builder.addCase(nearByGetThunk.rejected, (state, action) => {
      state.get.loading = false;
      state.get.error = action.payload;
    });
  },
});

export const userReducer = userSlice.reducer;
