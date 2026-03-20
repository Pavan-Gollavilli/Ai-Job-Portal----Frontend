import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BriefcaseBusiness, UserRound, Zap } from "lucide-react";
import AuthLayout from "../../components/layout/AuthLayout";
import { useAuth } from "../../context/AuthContext";

const ProfileSelection = () => {
  const { user } = useAuth();
  const [selectedRole, setSelectedRole] = useState(user?.role || "jobSeeker");
  const navigate = useNavigate();

  const handleContinue = () => {
    const path = selectedRole === "employer" ? "/employer/dashboard" : "/jobseeker/dashboard";
    navigate(path);
  };

  return (
    <AuthLayout panelClassName="max-w-[640px]">
      <div className="text-center">
        <span className="mx-auto mb-7 inline-flex h-16 w-16 items-center justify-center rounded-3xl bg-primary-500 text-white shadow-sm">
          <Zap size={26} />
        </span>
        <h1 className="text-4xl font-bold tracking-tight text-slate-900">
          Select Your Profile
        </h1>
        <p className="mt-2 text-slate-500">
          Choose which profile you want to access
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => setSelectedRole("jobSeeker")}
          className={`rounded-2xl border p-6 text-left transition ${
            selectedRole === "jobSeeker"
              ? "border-primary-400 bg-primary-50"
              : "border-slate-200 bg-white hover:border-slate-300"
          }`}
        >
          <span
            className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${
              selectedRole === "jobSeeker"
                ? "bg-primary-500 text-white"
                : "bg-slate-100 text-slate-500"
            }`}
          >
            <UserRound size={22} />
          </span>
          <p className="mt-5 text-2xl font-semibold text-slate-900">
            Job Seeker
          </p>
          <p className="mt-1 text-sm text-slate-500">Browse and apply for jobs</p>
        </button>

        <button
          type="button"
          onClick={() => setSelectedRole("employer")}
          className={`rounded-2xl border p-6 text-left transition ${
            selectedRole === "employer"
              ? "border-primary-400 bg-primary-50"
              : "border-slate-200 bg-white hover:border-slate-300"
          }`}
        >
          <span
            className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${
              selectedRole === "employer"
                ? "bg-primary-500 text-white"
                : "bg-slate-100 text-slate-500"
            }`}
          >
            <BriefcaseBusiness size={22} />
          </span>
          <p className="mt-5 text-2xl font-semibold text-slate-900">
            Employer
          </p>
          <p className="mt-1 text-sm text-slate-500">Post jobs and hire talent</p>
        </button>
      </div>

      <button
        type="button"
        onClick={handleContinue}
        className="mt-7 inline-flex h-12 w-full items-center justify-center rounded-2xl bg-primary-500 text-base font-semibold text-white transition hover:bg-primary-600"
      >
        Continue to Dashboard
      </button>
    </AuthLayout>
  );
};

export default ProfileSelection;
