import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Lock, Mail, Zap } from "lucide-react";
import toast from "react-hot-toast";
import AuthLayout from "../../components/layout/AuthLayout";
import { loginUser } from "../../services/authService";
import { getErrorMessage } from "../../services/api";
import { useAuth } from "../../context/AuthContext";

const Login = () => {
  const auth = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleLogin = async (event) => {
    event.preventDefault();

    try {
      setIsLoading(true);
      const response = await loginUser(formData);

      if (!response.success) {
        throw new Error(response.message || "Login failed");
      }

      auth.login(response.data, response.token);

      toast.success(response.message || "Login successful");

      navigate("/profile-selection");
    } catch (error) {
      toast.error(getErrorMessage(error, "Unable to login"));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout panelClassName="max-w-[560px]">
      <div className="mx-auto w-full max-w-[480px]">
        <div className="mb-10 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-500 text-white shadow-sm">
            <Zap size={18} />
          </span>
          <span className="text-2xl font-bold tracking-tight text-slate-800">
            JobFlow
          </span>
        </div>

        <h1 className="text-4xl font-bold tracking-tight text-slate-900">
          Welcome back
        </h1>
        <p className="mt-2 text-lg text-slate-500">
          Sign in to your account to continue
        </p>

        <form onSubmit={handleLogin}>
          <div className="mt-8 space-y-5">
            <label className="block space-y-2">
              <span className="text-sm font-semibold text-slate-700">
                Email address
              </span>
              <div className="relative">
                <Mail
                  size={18}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="you@company.com"
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm text-slate-800 placeholder:text-slate-400 shadow-sm transition focus:border-primary-400 focus:outline-none focus:ring-4 focus:ring-primary-100"
                />
              </div>
            </label>

            <label className="block space-y-2">
              <span className="text-sm font-semibold text-slate-700">
                Password
              </span>
              <div className="relative">
                <Lock
                  size={18}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                  placeholder="********"
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-11 text-sm text-slate-800 placeholder:text-slate-400 shadow-sm transition focus:border-primary-400 focus:outline-none focus:ring-4 focus:ring-primary-100"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((current) => !current)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </label>
          </div>

          <div className="mt-5 flex items-center justify-between text-sm text-slate-600">
            <label className="inline-flex items-center gap-2">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-slate-300 text-primary-500 focus:ring-primary-400"
              />
              Remember me
            </label>
            <button
              type="button"
              className="font-semibold text-primary-600 hover:text-primary-700"
            >
              Forgot password?
            </button>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="btn-primary mt-5 w-full"
          >
            {isLoading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <p className="mt-9 text-center text-sm text-slate-500">
          No account yet?{" "}
          <Link
            to="/register"
            className="font-semibold text-primary-600 hover:text-primary-700"
          >
            Create one
          </Link>
        </p>

        <p className="mt-12 text-center text-sm text-slate-400">
          By continuing, you agree to our Terms and Privacy Policy
        </p>
      </div>
    </AuthLayout>
  );
};

export default Login;
