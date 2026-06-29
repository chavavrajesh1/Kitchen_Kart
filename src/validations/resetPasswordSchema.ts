import z from "zod";


export const resetPasswordSchema = z.object({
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

export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;