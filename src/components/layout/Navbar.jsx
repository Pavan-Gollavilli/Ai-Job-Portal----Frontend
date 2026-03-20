import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Bell,
  ChevronDown,
  Menu,
  Search,
  UserRound,
  Zap,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const Navbar = ({ role = "jobSeeker", onMenuClick = () => {} }) => {
  const auth = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const profileRoute =
    role === "employer" ? "/employer/dashboard" : "/jobseeker/profile";
  const userInitial = auth.user?.name?.charAt(0).toUpperCase() || "U";

  const handleSignOut = () => {
    auth.logout();
    setOpen(false);
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur sm:px-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <button
            type="button"
            onClick={onMenuClick}
            className="rounded-xl p-2 text-slate-600 transition hover:bg-slate-100 lg:hidden"
            aria-label="Open sidebar"
          >
            <Menu size={18} />
          </button>

          <span className="hidden h-10 w-10 items-center justify-center rounded-xl bg-primary-500 text-white shadow-sm lg:flex">
            <Zap size={18} />
          </span>

          <div className="relative hidden w-full max-w-xl sm:block">
            <Search
              size={18}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              placeholder="Search jobs, companies..."
              className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm text-slate-800 placeholder:text-slate-400 transition focus:border-primary-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary-100"
            />
          </div>
        </div>

        <div className="relative flex items-center gap-3">
          <button
            type="button"
            aria-label="Notifications"
            className="relative rounded-xl p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <Bell size={19} />
            <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-rose-500 ring-2 ring-white" />
          </button>

          <button
            type="button"
            onClick={() => setOpen((current) => !current)}
            className="flex items-center gap-2 rounded-xl border border-transparent px-1.5 py-1 transition hover:border-slate-200"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-500 text-sm font-bold text-white shadow-sm">
              {userInitial}
            </span>
            <ChevronDown size={16} className="text-slate-400" />
          </button>

          {open && (
            <div className="absolute right-0 top-14 w-48 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
              <Link
                to={profileRoute}
                className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
              >
                <UserRound size={16} />
                Profile
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                className="mt-1 flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
              >
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
