import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  BriefcaseBusiness,
  Check,
  UserRound,
  Zap,
} from "lucide-react";
import AuthLayout from "../../components/layout/AuthLayout";

const roles = [
  {
    id: "jobSeeker",
    title: "Job Seeker",
    subtitle: "Find your dream job",
    icon: UserRound,
  },
  {
    id: "employer",
    title: "Employer",
    subtitle: "Hire top talent",
    icon: BriefcaseBusiness,
  },
];

const RoleSelection = () => {
  const [selectedRole, setSelectedRole] = useState("jobSeeker");
  const navigate = useNavigate();

  const handleContinue = () => {
    navigate(`/register?role=${selectedRole}`);
  };

  return (
    <AuthLayout panelClassName="max-w-[640px]">
      <Link
        to="/login"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition hover:text-slate-600"
      >
        <ArrowLeft size={18} />
        Back
      </Link>

      <div className="mt-8 text-center">
        <span className="mx-auto mb-7 inline-flex h-16 w-16 items-center justify-center rounded-3xl bg-primary-500 text-white shadow-sm">
          <Zap size={26} />
        </span>
        <h1 className="text-4xl font-bold tracking-tight text-slate-900">
          Choose Your Role
        </h1>
        <p className="mt-2 text-slate-500">
          Select how you&apos;d like to use JobFlow
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {roles.map((role) => {
          const Icon = role.icon;
          const active = selectedRole === role.id;

          return (
            <button
              key={role.id}
              type="button"
              onClick={() => setSelectedRole(role.id)}
              className={`rounded-2xl border p-6 text-left transition ${
                active
                  ? "border-primary-400 bg-primary-50"
                  : "border-slate-200 bg-white hover:border-slate-300"
              }`}
            >
              <span
                className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${
                  active
                    ? "bg-primary-500 text-white"
                    : "bg-slate-100 text-slate-500"
                }`}
              >
                <Icon size={22} />
              </span>
              <p className="mt-5 text-2xl font-semibold text-slate-900">
                {role.title}
              </p>
              <p className="mt-1 text-sm text-slate-500">{role.subtitle}</p>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={handleContinue}
        className="mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-primary-500 text-base font-semibold text-white transition hover:bg-primary-600"
      >
        Continue
        <Check size={18} />
      </button>
    </AuthLayout>
  );
};

export default RoleSelection;
