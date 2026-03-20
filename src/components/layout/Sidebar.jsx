import { createElement } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  BriefcaseBusiness,
  FileText,
  LayoutDashboard,
  LogOut,
  Plus,
  Upload,
  UserRound,
  Users,
  X,
  Zap,
} from "lucide-react";

const menuByRole = {
  jobSeeker: [
    { label: "Dashboard", to: "/jobseeker/dashboard", icon: LayoutDashboard },
    { label: "Jobs", to: "/jobseeker/jobs", icon: BriefcaseBusiness },
    { label: "Applications", to: "/jobseeker/applications", icon: FileText },
    { label: "Profile", to: "/jobseeker/profile", icon: UserRound },
    { label: "Resume", to: "/jobseeker/resume", icon: Upload },
  ],
  employer: [
    { label: "Dashboard", to: "/employer/dashboard", icon: LayoutDashboard },
    { label: "Post Job", to: "/employer/post-job", icon: Plus },
    { label: "Manage Jobs", to: "/employer/manage-jobs", icon: BriefcaseBusiness },
    { label: "Applicants", to: "/employer/applicants", icon: Users },
    { label: "Profile", to: "/employer/profile", icon: UserRound },
  ],
};

const Sidebar = ({ role = "jobSeeker", mobile = false, onClose = () => {} }) => {
  const auth = useAuth();
  const navigate = useNavigate();
  const menu = menuByRole[role] ?? menuByRole.jobSeeker;

  const handleLogout = () => {
    auth.logout();
    navigate("/login");
  };

  const navClassName = ({ isActive }) =>
    `group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
      isActive
        ? "bg-primary-50 text-primary-700"
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
    }`;

  return (
    <aside className="flex h-full flex-col border-r border-slate-200 bg-white">
      <div className="flex items-center justify-between border-b border-slate-200 px-6 py-6">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-500 text-white shadow-sm">
            <Zap size={18} />
          </span>
          <span className="text-2xl font-bold tracking-tight text-slate-800">
             Ai JobPortal
          </span>
        </div>
        {mobile && (
          <button
            type="button"
            aria-label="Close sidebar"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X size={20} />
          </button>
        )}
      </div>

      <nav className="space-y-1 px-3 py-6">
        {menu.map(({ label, to, icon }) => (
          <NavLink key={label} to={to} className={navClassName}>
            {({ isActive }) => (
              <>
                {createElement(icon, { size: 18 })}
                <span>{label}</span>
                <span
                  className={`ml-auto h-2 w-2 rounded-full transition ${
                    isActive ? "bg-primary-500" : "bg-transparent"
                  }`}
                />
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto border-t border-slate-200 p-3">
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
