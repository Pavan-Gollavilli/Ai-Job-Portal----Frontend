import { Zap, CheckCircle2, AlertCircle } from "lucide-react";
import Card from "../ui/Card";

const AIScoringCard = ({ score = 0, strengths = [], improvements = [], isLoading = false }) => {
  if (isLoading) {
    return (
      <Card className="p-5 sm:p-6 mt-5 bg-gradient-to-br from-indigo-500/5 via-white to-purple-500/5 border-indigo-100 shadow-sm animate-pulse">
        <div className="h-6 w-32 bg-indigo-100 rounded mb-4"></div>
        <div className="space-y-4">
          <div className="h-2 w-full bg-slate-200 rounded"></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="h-24 bg-emerald-50 rounded-xl"></div>
            <div className="h-24 bg-amber-50 rounded-xl"></div>
          </div>
        </div>
      </Card>
    );
  }

  if (score === 0) return null; // Don't show if no score yet

  return (
    <Card className="p-5 sm:p-6 mt-5 bg-gradient-to-br from-indigo-500/5 via-white to-purple-500/5 border-indigo-100 shadow-sm relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
      
      <div className="flex items-center justify-between mb-4 relative z-10">
        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <Zap className="text-indigo-600" size={22} fill="currentColor" />
          AI Resume Analysis
        </h3>
        <div className="flex flex-col items-end">
          <span className="text-xs font-medium text-slate-500 mb-1">ATS Compatibility</span>
          <span className="inline-flex items-center justify-center rounded-full bg-indigo-100 px-3 py-1 text-sm font-bold text-indigo-700">
            {score}/100
          </span>
        </div>
      </div>
      
      <div className="space-y-5 relative z-10">
        <div>
          <div className="flex justify-between text-sm font-medium mb-2">
            <span className="text-slate-700">Resume Strength</span>
            <span className="text-indigo-600">{score}%</span>
          </div>
          <div className="w-full bg-indigo-100/50 rounded-full h-2.5 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2.5 rounded-full transition-all duration-1000 ease-out" 
              style={{ width: `${score}%` }}
            ></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-1 gap-4">
          <div className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-100/50">
            <span className="flex items-center gap-2 text-sm font-bold text-emerald-700 mb-2">
              <CheckCircle2 size={18} className="text-emerald-500" /> Strengths
            </span>
            <ul className="text-sm text-slate-600 space-y-1.5 list-disc list-inside ml-1">
              {strengths.length > 0 ? strengths.map((s, i) => <li key={i}>{s}</li>) : <li>Good formatting</li>}
            </ul>
          </div>
          <div className="bg-amber-50/50 p-4 rounded-xl border border-amber-100/50">
            <span className="flex items-center gap-2 text-sm font-bold text-amber-700 mb-2">
              <AlertCircle size={18} className="text-amber-500" /> Areas to Improve
            </span>
            <ul className="text-sm text-slate-600 space-y-1.5 list-disc list-inside ml-1">
              {improvements.length > 0 ? improvements.map((s, i) => <li key={i}>{s}</li>) : <li>Add more details</li>}
            </ul>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default AIScoringCard;
