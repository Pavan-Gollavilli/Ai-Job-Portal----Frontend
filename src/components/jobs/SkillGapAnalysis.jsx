import { Target, CheckCircle, XCircle } from "lucide-react";

const SkillGapAnalysis = ({ 
  skillsRequired = [],
  userSkills = [],
  missingSkills = [],
  matchPercentage = null,
  recommendation = ""
}) => {
  const calcMatchCount = skillsRequired.filter(skill => userSkills.includes(skill)).length;
  const mPercent = matchPercentage !== null ? matchPercentage : (skillsRequired.length > 0 ? Math.round((calcMatchCount / skillsRequired.length) * 100) : 100);
  const mSkills = missingSkills.length > 0 ? missingSkills : skillsRequired.filter(s => !userSkills.includes(s));
  const hSkills = userSkills.filter(s => skillsRequired.includes(s)); // Intersection
  
  // fallback recommendation
  const recText = recommendation || (mSkills.length > 0 ? `Consider acquiring ${mSkills[0]} to increase your chances.` : "You have all required skills!");

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm mt-4 relative overflow-hidden">
      <div className="absolute right-0 top-0 w-32 h-32 bg-blue-50 rounded-full blur-3xl -mr-10 -mt-10"></div>
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
            <Target className="text-blue-500" size={20} />
            AI Skill Gap Analysis
          </h2>
          <span className="text-sm font-medium px-3 py-1 bg-blue-50 text-blue-700 rounded-full">
            {mPercent}% Match
          </span>
        </div>
        
        <p className="text-sm text-slate-600 mb-5">
          Based on our AI analysis, here is how your profile matches this role&apos;s requirements.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Matched Skills */}
          <div>
            <h4 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-1.5">
              <CheckCircle size={16} className="text-emerald-500" />
              Skills You Have ({hSkills.length})
            </h4>
            <div className="flex flex-wrap gap-2">
              {hSkills.map(skill => (
                <span key={skill} className="inline-flex items-center rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Missing Skills */}
          <div>
            <h4 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-1.5">
              <XCircle size={16} className="text-rose-500" />
              Missing Skills ({mSkills.length})
            </h4>
            <div className="flex flex-wrap gap-2">
              {mSkills.map(skill => (
                <span key={skill} className="inline-flex items-center rounded-md bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600 ring-1 ring-inset ring-slate-500/20">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
        
        {mPercent < 100 && (
          <div className="mt-5 p-3 sm:p-4 bg-indigo-50/50 rounded-xl border border-indigo-100 flex items-start sm:items-center gap-3">
            <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600 shrink-0">
              <Target size={18} />
            </div>
            <div>
              <p className="text-sm text-indigo-900 font-medium">Recommendation</p>
              <p className="text-xs text-indigo-700 mt-0.5">
                {recText}
              </p>
            </div>
            <button className="ml-auto mt-2 sm:mt-0 px-3 py-1.5 bg-indigo-600 text-white text-xs font-medium rounded-lg hover:bg-indigo-700 transition shrink-0 shadow-sm">
              Find Courses
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default SkillGapAnalysis;
