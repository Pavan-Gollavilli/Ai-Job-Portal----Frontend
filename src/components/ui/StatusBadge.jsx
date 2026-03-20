import {
  CheckCircle2,
  CircleDot,
  Clock3,
  Eye,
  Star,
  XCircle,
} from "lucide-react";

const stylesByStatus = {
  pending: {
    className: "border-amber-200 bg-amber-50 text-amber-700",
    icon: Clock3,
  },
  reviewed: {
    className: "border-blue-200 bg-blue-50 text-blue-700",
    icon: Eye,
  },
  shortlisted: {
    className: "border-violet-200 bg-violet-50 text-violet-700",
    icon: Star,
  },
  accepted: {
    className: "border-primary-200 bg-primary-50 text-primary-700",
    icon: CheckCircle2,
  },
  active: {
    className: "border-primary-200 bg-primary-50 text-primary-700",
    icon: CircleDot,
  },
  rejected: {
    className: "border-rose-200 bg-rose-50 text-rose-700",
    icon: XCircle,
  },
};

const StatusBadge = ({ status = "Pending", className = "" }) => {
  const key = String(status).toLowerCase();
  const style = stylesByStatus[key] ?? stylesByStatus.pending;
  const Icon = style.icon;

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold ${style.className} ${className}`}
    >
      <Icon size={12} />
      <span>{status}</span>
    </span>
  );
};

export default StatusBadge;
