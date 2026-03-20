import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Eye, EyeOff, Lock, Mail, UserRound, Zap, BriefcaseBusiness } from "lucide-react";
import toast from "react-hot-toast";
import AuthLayout from "../../components/layout/AuthLayout";
import { registerUser } from "../../services/authService";
import { getErrorMessage } from "../../services/api";

const Register = () => {
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: searchParams.get("role") === "employer" ? "employer" : "jobSeeker",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleRegister = async (event) => {
    event.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error("Password and confirm password must match");
      return;
    }

    try {
      setIsLoading(true);

      const response = await registerUser({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role,
      });

      if (!response.success) {
        throw new Error(response.message || "Registration failed");
      }

      toast.success(response.message || "Account created successfully");
      navigate("/login");
    } catch (error) {
      toast.error(getErrorMessage(error, "Unable to register account"));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout panelClassName="max-w-[620px]">
      <div className="mx-auto w-full max-w-[520px]">
        <div className="mb-10 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-500 text-white shadow-sm">
            <Zap size={18} />
          </span>
          <span className="text-2xl font-bold tracking-tight text-slate-800">JobFlow</span>
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Create your account</h1>
        <p className="mt-2 text-slate-500">Join JobFlow to explore jobs and manage applications</p>

        <form onSubmit={handleRegister}>
          <div className="mt-8 space-y-5">
            <label className="block space-y-2">
              <span className="text-sm font-semibold text-slate-700">Full Name</span>
              <div className="relative">
                <UserRound
                  size={18}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="Alex Kim"
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm text-slate-800 placeholder:text-slate-400 shadow-sm transition focus:border-primary-400 focus:outline-none focus:ring-4 focus:ring-primary-100"
                />
              </div>
            </label>

            <label className="block space-y-2">
              <span className="text-sm font-semibold text-slate-700">Email address</span>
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
              <span className="text-sm font-semibold text-slate-700">Password</span>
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
                  placeholder="Create a password"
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

            <label className="block space-y-2">
              <span className="text-sm font-semibold text-slate-700">Confirm Password</span>
              <div className="relative">
                <Lock
                  size={18}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  required
                  placeholder="Repeat your password"
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-11 text-sm text-slate-800 placeholder:text-slate-400 shadow-sm transition focus:border-primary-400 focus:outline-none focus:ring-4 focus:ring-primary-100"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((current) => !current)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </label>

            <div className="space-y-2">
              <span className="text-sm font-semibold text-slate-700">I am a</span>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setFormData((current) => ({ ...current, role: "jobSeeker" }))}
                  className={`flex items-center gap-3 rounded-xl border p-4 transition ${
                    formData.role === "jobSeeker"
                      ? "border-primary-400 bg-primary-50"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <UserRound size={20} className={formData.role === "jobSeeker" ? "text-primary-600" : "text-slate-400"} />
                  <span className={`text-sm font-medium ${formData.role === "jobSeeker" ? "text-primary-700" : "text-slate-600"}`}>
                    Job Seeker
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setFormData((current) => ({ ...current, role: "employer" }))}
                  className={`flex items-center gap-3 rounded-xl border p-4 transition ${
                    formData.role === "employer"
                      ? "border-primary-400 bg-primary-50"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <BriefcaseBusiness size={20} className={formData.role === "employer" ? "text-primary-600" : "text-slate-400"} />
                  <span className={`text-sm font-medium ${formData.role === "employer" ? "text-primary-700" : "text-slate-600"}`}>
                    Employer
                  </span>
                </button>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="btn-primary mt-6 w-full"
          >
            {isLoading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <p className="mt-7 text-center text-sm text-slate-500">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-primary-600 hover:text-primary-700">
            Sign In
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
};

export default Register;
