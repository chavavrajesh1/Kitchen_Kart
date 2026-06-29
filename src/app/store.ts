import { configureStore } from "@reduxjs/toolkit"
import authReducer from "../features/auth/authSlice"

export const store = configureStore({
    reducer: {
        auth: authReducer,
    },
});

// Type for Root State
export type RootState = ReturnType<typeof store.getState>;

// Type for Dispatch
export type AppDispatch = typeof store.dispatch;