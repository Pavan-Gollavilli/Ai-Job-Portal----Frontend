import { Search } from "lucide-react";

const JobSearch = ({
  value = "",
  onChange = () => {},
  placeholder = "Search job title or company...",
  className = "",
}) => {
  return (
    <div className={`relative ${className}`}>
      <Search
        size={19}
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-12 w-full rounded-2xl border border-slate-200 bg-white pl-11 pr-4 text-sm text-slate-800 placeholder:text-slate-400 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100"
      />
    </div>
  );
};

export default JobSearch;
