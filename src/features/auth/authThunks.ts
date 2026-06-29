import { createAsyncThunk } from "@reduxjs/toolkit";
import type { LoginFormData, RegisterFormData } from "../../validations";
import { authService } from "../../services";
import type { AxiosError } from "axios";
import type { LoginResponse } from "../../types/authApiTypes";

export const loginUser = createAsyncThunk<LoginResponse, LoginFormData, {rejectValue: string}>(
    "auth/login",

    async ( data, { rejectWithValue } ) => {
        try {
            return await authService.login(data);
        } catch (error) {
            const err = error as AxiosError<{ message: string }>;

            return rejectWithValue(
                err.response?.data?.message || "Login Failed"
            );
        }
    }
);

export const registerUser = createAsyncThunk(
    "auth/register",

    async (
        data: RegisterFormData,
        { rejectWithValue }
    ) => {
        try {
            return await authService.register(data);
        } catch (error) {
            const err = error as AxiosError<{ message: string }>;

            return rejectWithValue(
                err.response?.data?.message || "Registration Failed"
            );
        }
    }
);

export const logoutUser = createAsyncThunk(
    "/auth/logout",

    async (_, { rejectWithValue }) => {
        try {
            return await authService.logout();
        } catch (error) {
            const err = error as AxiosError<{ message: string }>;

            return rejectWithValue(
                err.response?.data?.message || "Logout Failed"
            );
        }
    }
);

export const forgotPassword = createAsyncThunk(
    "/auth/forgotPassword",

    async ( email:string, { rejectWithValue }) => {
        try {
            return await authService.forgotPassword(email);
        } catch (error) {
            const err = error as AxiosError<{ message: string }>;

            return rejectWithValue(
                err.response?.data?.message || "Request Failed"
            );
        }
    }
);

export const resetPassword = createAsyncThunk(
    "auth/resetPassword",

    async (
        data: {
            token: string;
            password: string;
        },
        { rejectWithValue }
    ) => {
        try {
            return await authService.resetPassword(
                data.token,
                data.password
            );
        } catch (error) {
            const err = error as AxiosError<{ message: string }>;

            return rejectWithValue(
                err.response?.data?.message || "Reset Password Failed"
            );
        }
    }
);