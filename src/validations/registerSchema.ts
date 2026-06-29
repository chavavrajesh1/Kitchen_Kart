import z, { email } from "zod";


export const registerSchema = z
    .object({
        name: z
            .string()
            .min(3, "Name must be atleast 3 characters")
            .max(30, "Name must be less than 30 characters"),

        email: z
            .string()
            .min(1, "Email is required")
            .email("Enter a valid email"),

        password: z
            .string()
            .min(6, "Password must be atleast 6 characters"),

        confirmPassword: z
            .string()
            .min(6, "Confirm Password is required"),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Passwords do not match",
        path: ["confirmPassword"],
    });

    export type RegisterFormData = z.infer<typeof registerSchema>;