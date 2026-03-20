import { Link } from "react-router-dom";
import { Home, SearchX } from "lucide-react";

const NotFound = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-600">
          <SearchX size={24} />
        </div>
        <h1 className="text-2xl font-bold text-slate-900">Page not found</h1>
        <p className="mt-2 text-sm text-slate-500">
          The page you are looking for does not exist in this UI flow.
        </p>
        <Link
          to="/login"
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-primary-500 px-4 py-2.5 font-semibold text-white transition hover:bg-primary-600"
        >
          <Home size={16} />
          Go to Login
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
