import { Eye, Pencil, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import Card from "../ui/Card";
import StatusBadge from "../ui/StatusBadge";

const jobs = [
  {
    initials: "S",
    avatarClassName: "bg-violet-600",
    title: "Senior React Developer",
    location: "San Francisco, CA",
    type: "Full-time",
    applicants: 43,
    posted: "2d ago",
    status: "Active",
  },
  {
    initials: "F",
    avatarClassName: "bg-rose-500",
    title: "Product Designer",
    location: "Remote",
    type: "Remote",
    applicants: 67,
    posted: "1d ago",
    status: "Active",
  },
  {
    initials: "V",
    avatarClassName: "bg-slate-800",
    title: "Backend Engineer",
    location: "New York, NY",
    type: "Hybrid",
    applicants: 29,
    posted: "3d ago",
    status: "Active",
  },
  {
    initials: "O",
    avatarClassName: "bg-primary-600",
    title: "ML Engineer",
    location: "San Francisco, CA",
    type: "Full-time",
    applicants: 112,
    posted: "5h ago",
    status: "Active",
  },
  {
    initials: "A",
    avatarClassName: "bg-orange-500",
    title: "DevOps Engineer",
    location: "Seattle, WA",
    type: "Full-time",
    applicants: 55,
    posted: "1w ago",
    status: "Active",
  },
  {
    initials: "Sh",
    avatarClassName: "bg-primary-600",
    title: "iOS Developer",
    location: "Toronto, CA",
    type: "Hybrid",
    applicants: 38,
    posted: "4d ago",
    status: "Active",
  },
];

const avatarClasses = [
  "bg-violet-600",
  "bg-rose-500",
  "bg-slate-800",
  "bg-primary-600",
  "bg-orange-500",
  "bg-primary-600",
];

const formatPosted = (value) => {
  if (!value) {
    return "-";
  }

  const createdDate = new Date(value);
  const diffInHours = Math.floor((Date.now() - createdDate.getTime()) / (1000 * 60 * 60));

  if (diffInHours < 1) {
    return "Just now";
  }

  if (diffInHours < 24) {
    return `${diffInHours}h ago`;
  }

  return `${Math.floor(diffInHours / 24)}d ago`;
};

const mapApiJob = (job, index) => {
  const companyName = job?.companyName || "Company";
  const initials = companyName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return {
    _id: job?._id,
    initials: initials || "J",
    avatarClassName: avatarClasses[index % avatarClasses.length],
    title: job?.title || "Untitled role",
    location: job?.location || "-",
    type: job?.jobType || "-",
    applicants: job?.applicantCount || 0,
    posted: formatPosted(job?.createdAt),
    status: job?.status || "Active",
  };
};

const ManageJobsTable = ({
  jobs: jobsFromApi = null,
  isLoading = false,
  deletingJobId = "",
  onDelete,
}) => {
  const rows = Array.isArray(jobsFromApi)
    ? jobsFromApi.map(mapApiJob)
    : jobs;

  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-[980px] w-full text-left">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-6 py-4 font-semibold">Job</th>
              <th className="px-6 py-4 font-semibold">Location</th>
              <th className="px-6 py-4 font-semibold">Type</th>
              <th className="px-6 py-4 font-semibold">Applicants</th>
              <th className="px-6 py-4 font-semibold">Posted</th>
              <th className="px-6 py-4 font-semibold">Status</th>
              <th className="px-6 py-4 font-semibold">Actions</th>
            </tr>
          </thead>

          <tbody>
            {isLoading ? (
              <tr className="border-t border-slate-100 text-sm text-slate-700">
                <td colSpan={7} className="px-6 py-8 text-center text-slate-500">
                  Loading jobs...
                </td>
              </tr>
            ) : rows.length ? (
              rows.map((job) => (
                <tr
                  key={job._id || `${job.title}-${job.location}`}
                  className="border-t border-slate-100 text-sm text-slate-700"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-xl text-xs font-semibold text-white ${job.avatarClassName}`}
                      >
                        {job.initials}
                      </span>
                      <span className="font-semibold text-slate-900">{job.title}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{job.location}</td>
                  <td className="px-6 py-4">
                    <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
                      {job.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-semibold text-slate-900">{job.applicants}</td>
                  <td className="px-6 py-4 text-slate-500">{job.posted}</td>
                  <td className="px-6 py-4">
                    <StatusBadge status={job.status} />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => { if (job._id) window.location.href = `/employer/edit-job/${job._id}`; }}
                        disabled={!job._id}
                        className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-700 disabled:cursor-not-allowed disabled:text-slate-300"
                        aria-label="Edit job"
                      >
                        <Pencil size={15} />
                      </button>
                      {job._id ? (
                        <Link
                          to={`/employer/applicants?jobId=${job._id}`}
                          className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-700"
                          aria-label="View job applicants"
                        >
                          <Eye size={15} />
                        </Link>
                      ) : (
                        <button
                          type="button"
                          disabled
                          className="rounded-lg p-1.5 text-slate-300"
                          aria-label="View job"
                        >
                          <Eye size={15} />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => job._id && onDelete?.(job._id)}
                        disabled={!job._id || deletingJobId === job._id}
                        className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-rose-600 disabled:cursor-not-allowed disabled:text-slate-300"
                        aria-label="Delete job"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr className="border-t border-slate-100 text-sm text-slate-700">
                <td colSpan={7} className="px-6 py-8 text-center text-slate-500">
                  No jobs posted yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
};

export default ManageJobsTable;
