import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ServiceState {
  services: object;
}

const initialState: ServiceState = {
  services: Object,
};

const projectSlice = createSlice({
  name: "project",
  initialState,
  reducers: {
    setServices(state, action: PayloadAction<string[]>) {
      state.services = action.payload;
    },
  },
});

export const { setServices } = projectSlice.actions;
export default projectSlice.reducer;
