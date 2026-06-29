import { createSlice } from "@reduxjs/toolkit";
import type { AuthState } from "./authTypes";
import { loginUser } from "./authThunks";

const initialState: AuthState = {
    user: null,
    token: null,
    loading: false,
    error: null,
    isAuthenticated: false,
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        // Reducers later
    },
    extraReducers: (builder) => {
        builder 

        // Login Started
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

        // Login Success
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;

                state.user = action.payload.user;
                state.token = action.payload.token;
                state.isAuthenticated = true;
            })

            // Login Failed
            .addCase(loginUser.rejected, (state) => {
                state.loading = false;
                state.error = "Login Failed";
            });
    },
});

export default authSlice.reducer;