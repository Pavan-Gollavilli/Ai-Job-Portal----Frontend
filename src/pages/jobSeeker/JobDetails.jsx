import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import DashboardLayout from "../../components/layout/DashboardLayout";
import JobCard from "../../components/jobs/JobCard";
import ATSScoreCard from "../../components/jobs/ATSScoreCard";
import SkillGapAnalysis from "../../components/jobs/SkillGapAnalysis";
import { Zap } from "lucide-react";
import { getJobById } from "../../services/jobService";
import { getJobSeekerProfile } from "../../services/profileService";
import { getSkillGapAnalysis, getAtsScore } from "../../services/aiService";
import { applyToJob } from "../../services/applicationService";
import { getErrorMessage } from "../../services/api";

const JobDetails = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isApplying, setIsApplying] = useState(false);
  const [aiData, setAiData] = useState({
    atsScore: 0,
    atsMessage: "",
    matchPercentage: null,
    skillsHave: [],
    skillsMissing: [],
    recommendation: "",
  });
  const [isLoadingAi, setIsLoadingAi] = useState(false);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        setIsLoading(true);
        const response = await getJobById(id);

        if (!response.success) {
          throw new Error(response.message || "Failed to fetch job details");
        }

        setJob(response.data);
      } catch (error) {
        toast.error(getErrorMessage(error, "Unable to load job details"));
      } finally {
        setIsLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  const handleAnalyzeFit = async () => {
    try {
      if (!job) return;
      
      setIsLoadingAi(true);
      const profileRes = await getJobSeekerProfile();
      if (profileRes.success && profileRes.data) {
        const userSkills = profileRes.data.skills || [];
        const reqSkills = job.requirements || [];

        const [skillGapRes, atsRes] = await Promise.all([
          getSkillGapAnalysis(userSkills, reqSkills),
          getAtsScore(profileRes.data, job.description || "")
        ]);

        setAiData({
          atsScore: atsRes.success && atsRes.data?.score ? atsRes.data.score : 0,
          atsMessage: atsRes.success && atsRes.data?.message ? atsRes.data.message : "",
          matchPercentage: skillGapRes.success && skillGapRes.data?.matchPercentage !== undefined ? skillGapRes.data.matchPercentage : null,
          skillsHave: skillGapRes.success && skillGapRes.data?.skillsHave ? skillGapRes.data.skillsHave : userSkills,
          skillsMissing: skillGapRes.success && skillGapRes.data?.skillsMissing ? skillGapRes.data.skillsMissing : [],
          recommendation: skillGapRes.success && skillGapRes.data?.recommendation ? skillGapRes.data.recommendation : "",
        });
      }
    } catch (error) {
      console.error("AI analysis failed", error);
      toast.error("Failed to analyze job fit.");
    } finally {
      setIsLoadingAi(false);
    }
  };

  const handleApply = async (jobId) => {
    try {
      setIsApplying(true);

      // Check if resume is uploaded
      const profileResponse = await getJobSeekerProfile();
      if (!profileResponse.success || !profileResponse.data?.resume) {
        toast.error("Please upload your resume before applying for a job.");
        return;
      }

      const response = await applyToJob(jobId);

      if (!response.success) {
        throw new Error(response.message || "Failed to apply for job");
      }

      toast.success(response.message || "Applied successfully");
    } catch (error) {
      toast.error(getErrorMessage(error, "Unable to apply for this job"));
    } finally {
      setIsApplying(false);
    }
  };

  return (
    <DashboardLayout>
      <header className="mb-6">
        <Link
          to="/jobseeker/jobs"
          className="mb-3 inline-flex text-sm font-semibold text-slate-600 transition hover:text-primary-600"
        >
          Back to Browse Jobs
        </Link>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Job Details</h1>
        <p className="mt-1 text-slate-600">Review this role and apply directly.</p>
      </header>

      {isLoading ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm font-medium text-slate-500 shadow-sm">
          Loading job details...
        </div>
      ) : !job ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm font-medium text-slate-500 shadow-sm">
          Job not found.
        </div>
      ) : (
        <div className="space-y-4">
          <JobCard job={job} onApply={handleApply} isApplying={isApplying} />
          
          {isLoadingAi ? (
            <div className="animate-pulse space-y-4 my-4">
              <div className="h-20 bg-slate-200 rounded-2xl"></div>
              <div className="h-40 bg-slate-200 rounded-2xl"></div>
            </div>
          ) : aiData.atsScore > 0 ? (
            <>
              <ATSScoreCard score={aiData.atsScore} message={aiData.atsMessage} />
              <SkillGapAnalysis 
                skillsRequired={job.requirements || []} 
                userSkills={aiData.skillsHave} 
                missingSkills={aiData.skillsMissing}
                matchPercentage={aiData.matchPercentage}
                recommendation={aiData.recommendation}
              />
            </>
          ) : (
            <button 
              onClick={handleAnalyzeFit}
              className="w-full flex items-center justify-center gap-2 bg-indigo-50 border border-indigo-100 text-indigo-700 py-3 rounded-xl font-semibold hover:bg-indigo-100 transition mt-4"
            >
              <Zap size={20} className="fill-indigo-700/20" />
              Analyze Resume Match (AI)
            </button>
          )}
          
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">Description</h2>
            <p className="mt-2 whitespace-pre-wrap text-sm text-slate-600">
              {job.description || "No description provided for this role."}
            </p>
          </section>
        </div>
      )}
    </DashboardLayout>
  );
};

export default JobDetails;
