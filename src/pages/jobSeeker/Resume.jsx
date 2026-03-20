import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import ResumeDropzone from "../../components/resume/ResumeDropzone";
import AIScoringCard from "../../components/resume/AIScoringCard";
import Card from "../../components/ui/Card";
import { FileText, ShieldCheck, Zap } from "lucide-react";
import { getJobSeekerProfile } from "../../services/profileService";
import { getResumeScore } from "../../services/aiService";

const Resume = () => {
  const [aiData, setAiData] = useState(() => {
    const saved = localStorage.getItem("aiResumeData");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return { score: 0, strengths: [], improvements: [] };
      }
    }
    return { score: 0, strengths: [], improvements: [] };
  });
  const [isLoadingAi, setIsLoadingAi] = useState(false);

  const handleAnalyze = async () => {
    try {
      setIsLoadingAi(true);
      const profileRes = await getJobSeekerProfile();
      if (profileRes.success && profileRes.data) {
        const aiRes = await getResumeScore(profileRes.data);
        if (aiRes.success && aiRes.data) {
          setAiData(aiRes.data);
          localStorage.setItem("aiResumeData", JSON.stringify(aiRes.data));
        }
      }
    } catch (err) {
      console.error("Failed to fetch AI resume score", err);
    } finally {
      setIsLoadingAi(false);
    }
  };

  return (
    <DashboardLayout>
      <header className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Resume Upload</h1>
        <p className="mt-1 text-slate-600">
          Keep your latest resume ready so employers can discover your profile.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[2fr_1fr]">
        <div className="flex flex-col gap-5">
          <ResumeDropzone />
        </div>

        <div className="flex flex-col gap-5">
          <Card className="p-5 sm:p-6">
            <h3 className="text-lg font-bold text-slate-900">Tips for better visibility</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li className="flex items-start gap-2">
                <FileText size={16} className="mt-0.5 text-primary-600" />
                Use role-focused resume titles and measurable achievements.
              </li>
              <li className="flex items-start gap-2">
                <ShieldCheck size={16} className="mt-0.5 text-primary-600" />
                Add updated project links and key skills to match job filters.
              </li>
              <li className="flex items-start gap-2">
                <FileText size={16} className="mt-0.5 text-primary-600" />
                Keep one-page and ATS-friendly formatting for faster screening.
              </li>
            </ul>
          </Card>

          {!isLoadingAi && (
            <button 
              onClick={handleAnalyze}
              className={`w-full flex items-center justify-center gap-2 text-white py-3 rounded-xl font-semibold shadow-sm transition ${aiData.score > 0 ? 'bg-slate-800 hover:bg-slate-900' : 'bg-indigo-600 hover:bg-indigo-700'}`}
            >
              <Zap size={20} className={aiData.score > 0 ? "fill-white/20" : "fill-white/20"} />
              {aiData.score > 0 ? "Re-Analyze Resume" : "AI Evaluate Resume"}
            </button>
          )}

          <AIScoringCard 
            score={aiData.score} 
            strengths={aiData.strengths} 
            improvements={aiData.improvements} 
            isLoading={isLoadingAi} 
          />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Resume;
