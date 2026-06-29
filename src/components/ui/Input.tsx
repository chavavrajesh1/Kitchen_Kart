import type { FieldError, UseFormRegisterReturn } from "react-hook-form";

interface InputProps {
    label: string;
    type?: string;
    placeholder?: string;
    register: UseFormRegisterReturn;
    error?: FieldError;
}

const Input = ({
    label,
    type="text",
    placeholder,
    register,
    error,
}: InputProps) => {
    return (
        <div className="form-group">
            <label>{label}</label>

            <input type={type} placeholder={placeholder} {...register} />

            {error && (
                <p className="error">
                    {error.message}
                </p>
            )}
        </div>
    );
};

export default Input;