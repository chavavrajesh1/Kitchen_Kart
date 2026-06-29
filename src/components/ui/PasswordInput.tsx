
import { useState } from "react";
import type { FieldError, UseFormRegisterReturn } from "react-hook-form";

interface PasswordInputProps {
    label: string;
    placeholder: string;
    register: UseFormRegisterReturn;
    error?: FieldError;
}

const PasswordInput = ({
    label,
    placeholder,
    register,
    error,
}: PasswordInputProps) => {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="form-group">
            <label>{label}</label>

            <div className="password-wrapper">
                <input 
                    type={showPassword ? "text" : "password"} 
                    placeholder={placeholder}
                    {...register}
                />

                <button
                    type="button"
                    className="toggle-btn"
                    onClick={() => setShowPassword(!showPassword)}
                >
                    {showPassword ? "Hide" : "Show"}
                </button>                
            </div>

            {error && (
                <p className="error">
                    {error.message}
                </p>
            )}
        </div>
    );
};

export default PasswordInput;