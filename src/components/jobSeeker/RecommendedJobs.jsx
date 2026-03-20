import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import JobCard from "../jobs/JobCard";
import toast from "react-hot-toast";
import { getJobs } from "../../services/jobService";
import { getRecommendedJobs } from "../../services/aiService";
import { getJobSeekerProfile } from "../../services/profileService";
import { getErrorMessage } from "../../services/api";
import { Sparkles, Zap } from "lucide-react";

const RecommendedJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const [isAiMode, setIsAiMode] = useState(false);

  // Load standard jobs on mount
  useEffect(() => {
    const fetchStandardJobs = async () => {
      try {
        setIsLoading(true);
        const response = await getJobs();
        if (!response.success) throw new Error(response.message || "Failed to fetch jobs");
        setJobs((response.data || []).slice(0, 4));
      } catch (error) {
        toast.error(getErrorMessage(error, "Unable to load jobs"));
      } finally {
        setIsLoading(false);
      }
    };
    fetchStandardJobs();
  }, []);

  const handleAiMatches = async () => {
    try {
      setIsLoading(true);
      const profileRes = await getJobSeekerProfile();
      if (!profileRes.success || !profileRes.data?.skills?.length) {
        toast.error("Please add skills to your profile for AI matching.");
        setIsLoading(false);
        return;
      }
      
      const aiRes = await getRecommendedJobs(profileRes.data.skills);
      if (aiRes.success && aiRes.data?.length > 0) {
        setJobs(aiRes.data);
        setIsAiMode(true);
        toast.success("AI found the best matches for your profile!");
      } else {
        toast.error("AI couldn't find specific matches right now.");
      }
    } catch (err) {
      toast.error("AI matching failed.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section>
      <div className="mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          {isAiMode ? "AI Job Matches" : "Latest Jobs"}
          {isAiMode && (
            <span className="inline-flex items-center gap-1 rounded-md bg-indigo-50 px-2 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-inset ring-indigo-600/20">
              <Zap size={14} className="fill-indigo-700/20 text-indigo-700" />
              AI Curated
            </span>
          )}
        </h3>
        <div className="flex items-center gap-4">
          {!isAiMode && (
            <button
              onClick={handleAiMatches}
              disabled={isLoading}
              className="flex items-center gap-1.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 px-3 py-1.5 rounded-lg transition"
            >
              <Zap size={16} className="fill-white/20" />
              Get AI Matches
            </button>
          )}
          <Link
            to="/jobseeker/jobs"
            className="text-sm font-semibold text-slate-600 transition hover:text-primary-600"
          >
            Explore all
          </Link>
        </div>
      </div>

      {isLoading ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm font-medium text-slate-500 shadow-sm">
          Loading jobs...
        </div>
      ) : jobs.length ? (
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          {jobs.map((job) => (
            <JobCard key={job._id} job={job} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm font-medium text-slate-500 shadow-sm">
          No jobs available right now.
        </div>
      )}
    </section>
  );
};

export default RecommendedJobs;
