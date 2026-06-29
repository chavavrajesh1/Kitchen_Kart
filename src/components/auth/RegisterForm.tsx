import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "../ui/Input";
import Button from "../ui/Button";
import PasswordInput from "../ui/PasswordInput";
import { registerSchema, type RegisterFormData } from "../../validations";
import { authService } from "../../services";


const RegisterForm = () => {

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const passwordValue = watch("password");

  const getPasswordStrength = () => {
    if (!passwordValue) return "";

    if (passwordValue.length < 8) return "Weak Password";

    if (passwordValue.length < 12) return "Medium Password";

    return "Strong Password";
  };

  const onSubmit = async (data: RegisterFormData) => {
      try {
        const response = await authService.register(data);

        console.log(response);
      } catch (error) {
        console.log(error);
      }
    // API call later
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Create Account</h2>

        <form onSubmit={handleSubmit(onSubmit)}>    

          <Input
            label="Name"
            type="text"
            placeholder="Enter your name"
            register={register("name")}
            error={errors.name}
          />        

          <Input
            label="Email"
            type="email"
            placeholder="Enter your email"
            register={register("email")}
            error={errors.email}
          />
         
          <div className="password-wrapper">
          
            <PasswordInput
              label="Password"
              placeholder="Enter Password"
              register={register("password")}
              error={errors.password}/>


            {passwordValue && (
              <p className="strength">{getPasswordStrength()}</p>
            )}          
          </div>

       
          <div className="password-wrapper">
        
           <PasswordInput
              label="Confirm Password"
              placeholder="Confirm Password"
              register={register("confirmPassword")}
              error={errors.confirmPassword}
            />


          </div>

         
          <Button 
              type="submit"
              loading={isSubmitting}
              >
              Register
          </Button>
        </form>

        <p className="auth-link">
          Already have an account? <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterForm;
