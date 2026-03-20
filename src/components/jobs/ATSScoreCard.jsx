import { Cpu, ChevronRight } from "lucide-react";

const ATSScoreCard = ({ score = 88, message = "" }) => {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm mt-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          {/* Circular Progress Indicator */}
          <div className="relative flex items-center justify-center w-16 h-16 shrink-0">
            <svg className="w-full h-full -rotate-90">
              <circle
                cx="32"
                cy="32"
                r="28"
                stroke="currentColor"
                strokeWidth="6"
                fill="transparent"
                className="text-slate-100"
              />
              <circle
                cx="32"
                cy="32"
                r="28"
                stroke="currentColor"
                strokeWidth="6"
                fill="transparent"
                strokeDasharray="175"
                strokeDashoffset={175 - (175 * score) / 100}
                className={`${score >= 80 ? 'text-emerald-500' : score >= 60 ? 'text-amber-500' : 'text-rose-500'} transition-all duration-1000 ease-out`}
              />
            </svg>
            <span className="absolute text-sm font-bold text-slate-900">{score}%</span>
          </div>

          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-1.5">
              <Cpu size={18} className="text-indigo-500" />
              ATS Match Score
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              {message || (score >= 80 ? "Your profile strongly matches this job profile." : "Your profile aligns moderately with this role.")}
            </p>
          </div>
        </div>

        <button className="flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition px-4 py-2 bg-indigo-50 rounded-lg shrink-0">
          View Detailed Insights <ChevronRight size={16} />
        </button>
      </div>
    </section>
  );
};

export default ATSScoreCard;
