import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Card from "../ui/Card";
import StatusBadge from "../ui/StatusBadge";
import toast from "react-hot-toast";
import { getMyJobs } from "../../services/jobService";
import { getErrorMessage } from "../../services/api";

const RecentJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setIsLoading(true);
        const response = await getMyJobs();
        if (!response.success) throw new Error(response.message || "Failed to fetch jobs");
        // Show up to 3 most recent jobs on the dashboard
        setJobs((response.data || []).slice(0, 3));
      } catch (error) {
        toast.error(getErrorMessage(error, "Unable to load active jobs"));
      } finally {
        setIsLoading(false);
      }
    };

    fetchJobs();
  }, []);

  return (
    <Card className="p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-bold text-slate-900">Active Jobs</h3>
        <Link
          to="/employer/manage-jobs"
          className="text-sm font-semibold text-slate-600 transition hover:text-primary-600"
        >
          Manage
        </Link>
      </div>

      {isLoading ? (
        <div className="text-sm text-slate-500">Loading jobs...</div>
      ) : jobs.length === 0 ? (
        <div className="text-sm text-slate-500">No jobs posted yet.</div>
      ) : (
        <div className="space-y-3">
          {jobs.map((job) => {
            const initial = (job.title || "J")[0].toUpperCase();
            return (
              <div
                key={job._id}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 p-3"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary-500 text-xs font-semibold text-white">
                    {initial}
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900">{job.title}</p>
                    <p className="text-xs text-slate-500">
                      {job.companyName} ·{" "}
                      {new Date(job.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                      })}
                    </p>
                  </div>
                </div>
                <StatusBadge status="Active" />
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
};

export default RecentJobs;
