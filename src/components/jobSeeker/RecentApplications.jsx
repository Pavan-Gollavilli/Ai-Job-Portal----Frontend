import { useEffect, useState } from "react";
import { Eye } from "lucide-react";
import { Link } from "react-router-dom";
import Card from "../ui/Card";
import StatusBadge from "../ui/StatusBadge";
import toast from "react-hot-toast";
import { getMyApplications } from "../../services/applicationService";
import { getErrorMessage } from "../../services/api";

const RecentApplications = () => {
  const [applications, setApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        setIsLoading(true);
        const response = await getMyApplications();
        if (!response.success) throw new Error(response.message || "Failed to fetch");
        // Filter out applications where the job has been deleted, then show up to 5
        const validApps = (response.data || []).filter(app => app.jobId && app.jobId._id);
        setApplications(validApps.slice(0, 5));
      } catch (error) {
        toast.error(getErrorMessage(error, "Unable to load recent applications"));
      } finally {
        setIsLoading(false);
      }
    };

    fetchApplications();
  }, []);

  return (
    <Card className="overflow-hidden p-0">
      <div className="flex items-center justify-between px-5 py-4 sm:px-6">
        <h3 className="text-lg font-bold text-slate-900">Recent Applications</h3>
        <Link
          to="/jobseeker/applications"
          className="text-sm font-semibold text-slate-600 transition hover:text-primary-600"
        >
          View all
        </Link>
      </div>

      <div className="overflow-x-auto border-t border-slate-100">
        {isLoading ? (
          <div className="px-6 py-4 text-sm text-slate-500">Loading applications...</div>
        ) : applications.length === 0 ? (
          <div className="px-6 py-4 text-sm text-slate-500">No applications yet.</div>
        ) : (
          <table className="min-w-[640px] w-full text-left">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-6 py-3 font-semibold">Role</th>
                <th className="px-6 py-3 font-semibold">Company</th>
                <th className="px-6 py-3 font-semibold">Date Applied</th>
                <th className="px-6 py-3 font-semibold">Status</th>
                <th className="px-6 py-3 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app) => (
                <tr
                  key={app._id}
                  className="border-t border-slate-100 text-sm text-slate-700"
                >
                  <td className="px-6 py-4 font-semibold text-slate-900">
                    {app.jobId?.title || "Unavailable"}
                  </td>
                  <td className="px-6 py-4 text-slate-500">
                    {app.jobId?.companyName || "Unavailable"}
                  </td>
                  <td className="px-6 py-4 text-slate-500">
                    {new Date(app.createdAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                    })}
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={app.status} />
                  </td>
                  <td className="px-6 py-4">
                    {app.jobId?._id ? (
                      <Link
                        to={`/jobseeker/jobs/${app.jobId._id}`}
                        className="inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-slate-700 transition hover:text-primary-600"
                      >
                        <Eye size={14} />
                        View
                      </Link>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-slate-400 cursor-not-allowed"
                      >
                        <Eye size={14} />
                        View
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </Card>
  );
};

export default RecentApplications;
