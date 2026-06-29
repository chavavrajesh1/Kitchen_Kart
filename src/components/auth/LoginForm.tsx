import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import Input from "../ui/Input";
import Button from "../ui/Button";
import PasswordInput from "../ui/PasswordInput";
import { loginSchema, type LoginFormData } from "../../validations";
import { authService } from "../../services";


const LoginForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
        const response = await authService.login(data);
        
        console.log(response);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Login</h2>

        <form onSubmit={handleSubmit(onSubmit)}>
            <Input
              label="Email"
              type="email"
              placeholder="Enter Email"
              register={register("email")}
              error={errors.email}
            />


            <PasswordInput
              label="Password"
              placeholder="Enter Password"
              register={register("password")}
              error={errors.password}
            />


          <Button type="submit" loading={isSubmitting}>
            Login
          </Button>
        </form>

        <p className="auth-link">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginForm;
