import { Eye } from "lucide-react";
import { Link } from "react-router-dom";
import Card from "../ui/Card";
import StatusBadge from "../ui/StatusBadge";

const applicationRows = [
  {
    title: "Senior React Developer",
    company: "Stripe",
    date: "Jan 15, 2026",
    status: "Reviewed",
  },
  {
    title: "Product Designer",
    company: "Figma",
    date: "Jan 18, 2026",
    status: "Pending",
  },
  {
    title: "Backend Engineer",
    company: "Vercel",
    date: "Jan 20, 2026",
    status: "Shortlisted",
  },
  {
    title: "ML Engineer",
    company: "OpenAI",
    date: "Jan 23, 2026",
    status: "Rejected",
  },
];

const formatDate = (value) => {
  if (!value) {
    return "-";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
  });
};

const mapApplicationToRow = (application) => ({
  id: application?._id,
  jobId: application?.jobId?._id,
  title: application?.jobId?.title || "Unavailable",
  company: application?.jobId?.companyName || "Unavailable",
  date: formatDate(application?.createdAt),
  status: application?.status || "Pending",
});

const ApplicationTable = ({ applications = null, isLoading = false }) => {
  const rows = Array.isArray(applications)
    ? applications.map(mapApplicationToRow)
    : applicationRows;

  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-[720px] w-full text-left">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-6 py-4 font-semibold">Job</th>
              <th className="px-6 py-4 font-semibold">Company</th>
              <th className="px-6 py-4 font-semibold">Date Applied</th>
              <th className="px-6 py-4 font-semibold">Status</th>
              <th className="px-6 py-4 font-semibold">Action</th>
            </tr>
          </thead>

          <tbody>
            {isLoading ? (
              <tr className="border-t border-slate-100 text-sm text-slate-700">
                <td colSpan={5} className="px-6 py-8 text-center text-slate-500">
                  Loading applications...
                </td>
              </tr>
            ) : rows.length ? (
              rows.map((item) => (
                <tr
                  key={item.id || `${item.title}-${item.company}`}
                  className="border-t border-slate-100 text-sm text-slate-700"
                >
                  <td className="px-6 py-4 font-semibold text-slate-900">{item.title}</td>
                  <td className="px-6 py-4">{item.company}</td>
                  <td className="px-6 py-4 text-slate-500">{item.date}</td>
                  <td className="px-6 py-4">
                    <StatusBadge status={item.status} />
                  </td>
                  <td className="px-6 py-4">
                    {item.jobId ? (
                      <Link
                        to={`/jobseeker/jobs/${item.jobId}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                      >
                        <Eye size={14} />
                        View
                      </Link>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-semibold text-slate-400"
                      >
                        <Eye size={14} />
                        View
                      </button>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr className="border-t border-slate-100 text-sm text-slate-700">
                <td colSpan={5} className="px-6 py-8 text-center text-slate-500">
                  No applications found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
};

export default ApplicationTable;
