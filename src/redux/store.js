import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import courseReducer from "./courseSlice";
import leaveReducer from "./leaveSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    courses: courseReducer,
    leaves: leaveReducer
  }
});