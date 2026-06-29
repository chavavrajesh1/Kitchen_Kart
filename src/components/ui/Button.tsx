
interface ButtonProps {
    children: React.ReactNode;
    type?: "submit" | "button";
    loading?: boolean;
}

const Button = ({
    children,
    type = "button",
    loading = false,    
}: ButtonProps) => {
    return (
        <button type={type} className="submit-btn" disabled={loading}>
            {loading ? "Loading..." : children}
        </button>
    );
};

export default Button;