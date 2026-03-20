import { BriefcaseBusiness, CheckCircle2, Download, MapPin, XCircle } from "lucide-react";
import StatusBadge from "../ui/StatusBadge";

const defaultApplicant = {
  name: "Aisha Patel",
  initials: "AP",
  experience: "5 yrs experience",
  role: "Senior React Developer",
  location: "NYC",
  status: "Pending",
};

const getInitials = (name, fallback) => {
  if (fallback) {
    return fallback;
  }

  if (!name) {
    return "AP";
  }

  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
};

const ApplicantCard = ({
  applicant = defaultApplicant,
  isProcessing = false,
  onAccept,
  onReject,
  onViewResume,
}) => {
  const status = applicant?.status || "Pending";
  const applicantUser =
    applicant?.applicantId && typeof applicant.applicantId === "object"
      ? applicant.applicantId
      : null;
  const jobInfo = applicant?.jobId && typeof applicant.jobId === "object" ? applicant.jobId : null;
  const applicationId = applicant?._id || applicant?.id;
  const applicantName = applicantUser?.name || applicant?.name || "Applicant";
  const initials = getInitials(applicantName, applicant?.initials);
  const experienceLabel = applicant?.experience || applicantUser?.email || "Experience not provided";
  const roleLabel = jobInfo?.title || applicant?.role || "Role not specified";
  const locationLabel = applicant?.location || "Location not provided";
  const canOpenResume = Boolean(applicant?.resume);

  const isAccepted = status === "Accepted";
  const isRejected = status === "Rejected";

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-200 text-sm font-bold text-slate-700">
            {initials}
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">{applicantName}</h3>
            <p className="text-sm text-slate-500">{experienceLabel}</p>
          </div>
        </div>
        <StatusBadge status={status} />
      </div>

      <div className="mt-4 space-y-1.5 text-sm text-slate-600">
        <p className="inline-flex items-center gap-2">
          <BriefcaseBusiness size={14} />
          {roleLabel}
        </p>
        <p className="inline-flex items-center gap-2">
          <MapPin size={14} />
          {locationLabel}
        </p>
      </div>

      <div className="mt-4 border-t border-slate-100 pt-3">
        <button
          type="button"
          onClick={() => canOpenResume && onViewResume?.(applicant.resume)}
          disabled={!canOpenResume}
          className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          <Download size={14} />
          View Resume
        </button>

        <div className="mt-2 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => applicationId && onAccept?.(applicationId)}
            disabled={!applicationId || isProcessing || isAccepted}
            className={`inline-flex h-10 items-center justify-center gap-1 rounded-xl border text-sm font-semibold transition ${
              isAccepted
                ? "border-primary-500 bg-primary-500 text-white"
                : "border-primary-100 bg-primary-50 text-primary-700 hover:bg-primary-100 disabled:cursor-not-allowed disabled:opacity-60"
            }`}
          >
            <CheckCircle2 size={14} />
            Accept
          </button>

          <button
            type="button"
            onClick={() => applicationId && onReject?.(applicationId)}
            disabled={!applicationId || isProcessing || isRejected}
            className={`inline-flex h-10 items-center justify-center gap-1 rounded-xl border text-sm font-semibold transition ${
              isRejected
                ? "border-rose-500 bg-rose-500 text-white"
                : "border-rose-100 bg-rose-50 text-rose-700 hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-60"
            }`}
          >
            <XCircle size={14} />
            Reject
          </button>
        </div>
      </div>
    </article>
  );
};

export default ApplicantCard;
