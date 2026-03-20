import { Funnel, MapPin } from "lucide-react";
import SalaryRange from "./SalaryRange";

const jobTypes = ["Full Time", "Part Time", "Remote", "Internship"];
const experienceLevels = ["0-1 years", "2-4 years", "5-7 years", "8+ years"];

const JobFilter = ({ 
  filters = { location: "", jobType: [], experienceLevel: "", minSalary: 5 }, 
  onChange = () => {},
  onClear = () => {} 
}) => {
  const handleJobTypeToggle = (type) => {
    const isSelected = filters.jobType.includes(type);
    const newJobTypes = isSelected
      ? filters.jobType.filter((t) => t !== type)
      : [...filters.jobType, type];
    
    onChange({ ...filters, jobType: newJobTypes });
  };
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-6 flex items-center gap-2">
        <Funnel size={20} className="text-slate-700" />
        <h3 className="text-xl font-bold text-slate-900">Filters</h3>
      </div>

      <div className="relative">
        <MapPin
          size={18}
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          type="text"
          value={filters.location}
          onChange={(e) => onChange({ ...filters, location: e.target.value })}
          placeholder="Location..."
          className="h-12 w-full rounded-2xl border border-slate-200 bg-white pl-11 pr-4 text-sm text-slate-800 placeholder:text-slate-400 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100"
        />
      </div>

      <div className="mt-7 grid gap-7 lg:grid-cols-3">
        <div>
          <h4 className="text-base font-bold text-slate-800">Job Type</h4>
          <div className="mt-4 space-y-3">
            {jobTypes.map((type) => (
              <label
                key={type}
                className="flex items-center gap-3 text-sm text-slate-700"
              >
                <input
                  type="checkbox"
                  checked={filters.jobType.includes(type)}
                  onChange={() => handleJobTypeToggle(type)}
                  className="h-5 w-5 rounded-md border-slate-300 text-primary-500 focus:ring-primary-400"
                />
                <span>{type}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-base font-bold text-slate-800">Experience Level</h4>
          <div className="mt-4 space-y-3">
            {experienceLevels.map((level) => (
              <label
                key={level}
                className="flex items-center gap-3 text-sm text-slate-700"
              >
                <input
                  type="radio"
                  name="experienceLevel"
                  value={level}
                  checked={filters.experienceLevel === level}
                  onChange={(e) => onChange({ ...filters, experienceLevel: e.target.value })}
                  className="h-5 w-5 border-slate-300 text-primary-500 focus:ring-primary-400"
                />
                <span>{level}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-base font-bold text-slate-800">Salary Range</h4>
          <div className="mt-4">
            <SalaryRange 
              value={filters.minSalary} 
              onChange={(val) => onChange({ ...filters, minSalary: val })} 
            />
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={onClear}
        className="mt-7 inline-flex h-11 w-full items-center justify-center rounded-xl border border-primary-500 bg-white px-4 text-sm font-semibold text-primary-600 transition hover:bg-primary-50"
      >
        Clear Filters
      </button>
    </section>
  );
};

export default JobFilter;
