import {
  Bookmark,
  BriefcaseBusiness,
  Clock3,
  IndianRupee,
  MapPin,
  MessageSquareText,
} from "lucide-react";
import { Link } from "react-router-dom";

const defaultJob = {
  title: "Senior React Developer",
  companyName: "Stripe",
  initials: "S",
  avatarClassName: "bg-violet-600",
  skillsRequired: ["React", "TypeScript", "Node.js"],
  location: "San Francisco, CA",
  salaryMin: 1400000,
  salaryMax: 1800000,
  posted: "2d ago",
  jobType: "Full-time",
  experienceRequired: 2,
  saved: true,
};

const formatSalary = (salaryMin, salaryMax, fallback) => {
  if (fallback) {
    return fallback;
  }

  if (typeof salaryMin === "number" && typeof salaryMax === "number") {
    return `${salaryMin.toLocaleString("en-IN")}-${salaryMax.toLocaleString(
      "en-IN",
    )}`;
  }

  return "Not disclosed";
};

const getInitials = (companyName, fallback) => {
  if (fallback) {
    return fallback;
  }

  if (!companyName) {
    return "J";
  }

  return companyName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
};

const getPostedLabel = (createdAt, fallback) => {
  if (fallback) {
    return fallback;
  }

  if (!createdAt) {
    return "Recently";
  }

  const createdDate = new Date(createdAt);
  const diffInHours = Math.floor((Date.now() - createdDate.getTime()) / (1000 * 60 * 60));

  if (diffInHours < 1) {
    return "Just now";
  }

  if (diffInHours < 24) {
    return `${diffInHours}h ago`;
  }

  return `${Math.floor(diffInHours / 24)}d ago`;
};

const getExperienceLabel = (exp) => {
  if (exp === 0 || exp === "0") return "0-1 years";
  if (exp === 2 || exp === "2") return "2-4 years";
  if (exp === 5 || exp === "5") return "5-7 years";
  if (exp === 8 || exp === "8") return "8+ years";
  return exp ? `${exp} years` : "Not specified";
};

const JobCard = ({
  job = defaultJob,
  onApply,
  isApplying = false,
  applyDisabled = false,
}) => {
  const jobId = job?._id || job?.id;
  const companyName = job?.companyName || job?.company || "Company";
  const skills = job?.skillsRequired || job?.skills || [];
  const salary = formatSalary(job?.salaryMin, job?.salaryMax, job?.salary);
  const posted = getPostedLabel(job?.createdAt, job?.posted);
  const type = job?.jobType || job?.type || "Full-time";
  const experience = getExperienceLabel(job?.experienceRequired);
  const initials = getInitials(companyName, job?.initials);
  const canApply = typeof onApply === "function" && Boolean(jobId);

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-4">
          <div
            className={`flex h-14 w-14 items-center justify-center rounded-2xl text-xl font-bold text-white ${job.avatarClassName || "bg-primary-600"}`}
          >
            {initials}
          </div>
          <div>
            {jobId ? (
              <Link
                to={`/jobseeker/jobs/${jobId}`}
                className="text-lg font-semibold text-slate-900 transition hover:text-primary-700"
              >
                {job.title}
              </Link>
            ) : (
              <h3 className="text-lg font-semibold text-slate-900">{job.title}</h3>
            )}
            <p className="mt-1 text-sm text-slate-500">{companyName}</p>
          </div>
        </div>

        <button
          type="button"
          aria-label="Save job"
          className={`rounded-xl p-2.5 transition ${
            job.saved
              ? "bg-primary-100 text-primary-600"
              : "text-slate-300 hover:bg-slate-100 hover:text-slate-500"
          }`}
        >
          <Bookmark size={18} />
        </button>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={`${job.title}-${companyName}-${skill}`}
            className="rounded-xl bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-slate-500">
        <span className="inline-flex items-center gap-1.5">
          <MapPin size={16} />
          {job.location}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <BriefcaseBusiness size={16} />
          {experience}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <IndianRupee size={16} />
          {salary}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Clock3 size={16} />
          {posted}
        </span>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="inline-flex items-center gap-1.5 text-sm text-slate-500">
          <MessageSquareText size={15} />
          {job.applicantCount ?? 0} applicants
        </span>

        <div className="flex items-center gap-2">
          <span className="rounded-xl bg-slate-100 px-3 py-1.5 text-sm font-semibold text-slate-600">
            {type}
          </span>
          {jobId && (
            <Link
              to={`/jobseeker/jobs/${jobId}`}
              className="rounded-xl border border-slate-200 bg-white px-4 py-1.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              View
            </Link>
          )}
          <button
            type="button"
            onClick={() => canApply && onApply(jobId)}
            disabled={!canApply || isApplying || applyDisabled || job.hasApplied}
            className="btn-primary"
          >
            {job.hasApplied ? "Applied" : isApplying ? "Applying..." : "Apply"}
          </button>
        </div>
      </div>
    </article>
  );
};

export default JobCard;
