import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "../utils/validation";
import { login } from "../store/slices/authSlice";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (data) => {
      try {
        await dispatch(login(data)).unwrap();
        navigate("/dashboard");
      } catch (error) {
        console.log("Login error", error);
      }
  }

  const {loading, error} = useSelector((state) => state.auth);

  return (
    <div className="flex justify-center items-center h-screen">
      <div>
        <h1 className="text-xl font-semibold text-center">
          Login to your account
        </h1>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2 mt-3">
          <div className="flex flex-col gap-2">
            <label className="font-medium text-gray-800">Email</label>
            <input
            {...register("email")}
              className="border rounded-md py-1 px-2 w-[300px]"
              placeholder="wali@gmail.com"
              type="email"
            />
            {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-medium text-gray-800">Password</label>
            <input
             {...register("password")}
              className="border rounded-md py-1 px-2 w-[300px]"
              placeholder="wali123"
              type="password"
            />
            {errors.password && <p className="text-sm text-red-500">{errors.password.message}</p>}
          </div>
          {error && <p className="text-sm text-red-500">{error}</p>}
          <button className="bg-blue-500 hover:bg-blue-600 mt-3 text-white font-medium rounded-md py-1 px-2 w-[300px]">
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
