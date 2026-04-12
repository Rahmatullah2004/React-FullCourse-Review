import { configureStore, createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: { counter: 0, countWith: 1 },
  reducers: {
    increment: (state, action) => {
      state.countWith = action.payload.countWith;
      state.counter += action.payload.countWith;
    },
    decrement: (state, action) => {
      state.countWith = action.payload.countWith;
      state.counter -= action.payload.countWith;
    },
    reset: (state) => {
      state.countWith = 1;
      state.counter = 0;
    },
    add: (state, action) => {
      state.counter += action.payload.countWith;
    },
  },
});
export const { increment, decrement, reset, add } = counterSlice.actions;

export const storeCounter = configureStore({
  reducer: {
    counter: counterSlice.reducer,
  },
});
