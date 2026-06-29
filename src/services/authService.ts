import type { ForgotPasswordResponse, LoginResponse, LogoutResponse, RegisterResponse, ResetPasswordResponse } from "../types/authApiTypes";
import type { LoginFormData, RegisterFormData } from "../validations";
import { api } from "./api";

interface AuthResponse {
    message: string;
    token?: string;
    user: {
        id: string;
        name: string;
        email: string;
    };
}

export const authService = {
    login: async (data: LoginFormData): Promise<LoginResponse> => {
        const response = await api.post<LoginResponse>(
            "/auth/login",
            data
        );

        return response.data;
    },

    register: async (data: RegisterFormData): Promise<RegisterResponse> => {
        const response = await api.post<RegisterResponse>(
            "/auth/register",
            data
        );

        return response.data;
    },

    logout: async (): Promise<LogoutResponse> => {
        const response = await api.post<LogoutResponse>(
            "/auth/logout"
        );

        return response.data;
    },

    forgotPassword: async (email: string): Promise<ForgotPasswordResponse> => {
        const response = await api.post<ForgotPasswordResponse>(
            "/auth/forgot-password",
            {
                email,
            }
        );

        return response.data;
    },

    resetPassword: async (
        token: string,
        password: string
    ): Promise<ResetPasswordResponse> => {
        const response = await api.post<ResetPasswordResponse>(
            "/auth/reset-password",
            {
                token,
                password,
            }
        );

        return response.data;
    }
}