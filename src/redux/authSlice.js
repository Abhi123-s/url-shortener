
import { createSlice } from "@reduxjs/toolkit";

function safeReadUser() {
  try {
    const raw = localStorage.getItem("user");
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (e) {
    console.warn("Failed to parse stored user", e);
    return null;
  }
}

const initialState = {
  user: safeReadUser(),
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser(state, action) {
      state.user = action.payload;
      try {
        localStorage.setItem("user", JSON.stringify(action.payload));
      } catch (e) {
        console.error("Failed to save user to localStorage", e);
      }
    },
    removeUser(state) {
      state.user = null;
      try {
        localStorage.removeItem("user");
      } catch (e) {
        console.error("Failed to remove user from localStorage", e);
      }
    },
  },
});

export const { setUser, removeUser } = authSlice.actions;
export default authSlice.reducer;
