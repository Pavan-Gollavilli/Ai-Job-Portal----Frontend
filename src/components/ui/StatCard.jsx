import { createElement } from "react";
import { Activity } from "lucide-react";
import Card from "./Card";

const toneStyles = {
  primary: {
    ring: "border-primary-100",
    icon: "bg-primary-100 text-primary-600",
    chip: "bg-primary-100 text-primary-700",
  },
  blue: {
    ring: "border-blue-100",
    icon: "bg-blue-100 text-blue-600",
    chip: "bg-blue-100 text-blue-700",
  },
  rose: {
    ring: "border-rose-100",
    icon: "bg-rose-100 text-rose-600",
    chip: "bg-rose-100 text-rose-700",
  },
  amber: {
    ring: "border-amber-100",
    icon: "bg-amber-100 text-amber-600",
    chip: "bg-amber-100 text-amber-700",
  },
};

const StatCard = ({
  title,
  value,
  change,
  icon = Activity,
  tone = "primary",
}) => {
  const palette = toneStyles[tone] ?? toneStyles.primary;

  return (
    <Card className={`p-5 ${palette.ring}`}>
      <div className="mb-5 flex items-start justify-between gap-3">
        <span
          className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${palette.icon}`}
        >
          {createElement(icon, { size: 20 })}
        </span>
        {change && (
          <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${palette.chip}`}
          >
            {change}
          </span>
        )}
      </div>
      <p className="text-4xl font-bold tracking-tight text-slate-900">{value}</p>
      <p className="mt-1 text-sm text-slate-600">{title}</p>
    </Card>
  );
};

export default StatCard;
