import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import JobCard from "../../components/jobs/JobCard";
import JobSearch from "../../components/jobs/JobSearch";
import JobFilter from "../../components/jobs/JobFilter";
import toast from "react-hot-toast";
import { getJobs } from "../../services/jobService";
import { applyToJob } from "../../services/applicationService";
import { getJobSeekerProfile } from "../../services/profileService";
import { getErrorMessage } from "../../services/api";

const BrowseJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [applyingJobId, setApplyingJobId] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    location: "",
    jobType: [],
    experienceLevel: "",
    minSalary: 5,
  });

  const handleClearFilters = () => {
    setFilters({
      location: "",
      jobType: [],
      experienceLevel: "",
      minSalary: 5,
    });
  };

  const filteredJobs = jobs.filter((job) => {
    // 1. Search Query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesTitle = job.title?.toLowerCase().includes(query);
      const matchesCompany = job.company?.toLowerCase().includes(query);
      if (!matchesTitle && !matchesCompany) return false;
    }

    // 2. Location
    if (filters.location) {
      const locQuery = filters.location.toLowerCase();
      if (!job.location?.toLowerCase().includes(locQuery)) return false;
    }

    // 3. Job Type
    if (filters.jobType.length > 0) {
      if (!filters.jobType.includes(job.jobType)) return false;
    }

    // 4. Experience Level (matches newly added "0-1 years" etc to job.experienceRequired)
    if (filters.experienceLevel) {
      const levelStr = filters.experienceLevel;
      const jobExp = job.experienceRequired || 0; // Default to 0 if not set

      if (levelStr === "0-1 years" && jobExp > 1) return false;
      if (levelStr === "2-4 years" && (jobExp < 2 || jobExp > 4)) return false;
      if (levelStr === "5-7 years" && (jobExp < 5 || jobExp > 7)) return false;
      if (levelStr === "8+ years" && jobExp < 8) return false;
    }

    // 5. Salary Range (minSalary)
    if (filters.minSalary > 5) {
      // Assuming job.salaryRange.min limits exist, else we just check max or a string
      // Let's parse numbers from salaryRange if it's a string, or if it's an object use .min
      let jobMinSalary = 0;
      if (typeof job.salaryRange === "object" && job.salaryRange !== null) {
        jobMinSalary = job.salaryRange.min || 0;
      } else if (typeof job.salaryRange === "string") {
        // e.g. "₹8L - ₹15L" -> extract first digit sequence
        const match = job.salaryRange.match(/\d+/);
        if (match) jobMinSalary = parseInt(match[0], 10);
      } else if (typeof job.salaryRange === "number") {
        jobMinSalary = job.salaryRange;
      }
      
      if (jobMinSalary < filters.minSalary) return false;
    }

    return true;
  });

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setIsLoading(true);
        const response = await getJobs();

        if (!response.success) {
          throw new Error(response.message || "Failed to fetch jobs");
        }

        setJobs(response.data || []);
      } catch (error) {
        toast.error(getErrorMessage(error, "Unable to load jobs"));
      } finally {
        setIsLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const handleApply = async (jobId) => {
    try {
      setApplyingJobId(jobId);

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
      toast.error(getErrorMessage(error, "Unable to apply for job"));
    } finally {
      setApplyingJobId("");
    }
  };

  return (
    <DashboardLayout>
      <header className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Browse Jobs</h1>
        <p className="mt-1 text-slate-600">
          {filteredJobs.length} {filteredJobs.length === 1 ? 'opportunity' : 'opportunities'} found
        </p>
      </header>

      <section className="mb-6">
        <JobFilter 
          filters={filters} 
          onChange={setFilters} 
          onClear={handleClearFilters} 
        />
      </section>

      <div className="mb-6">
        <JobSearch 
          value={searchQuery}
          onChange={setSearchQuery} 
        />
      </div>

      {isLoading ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm font-medium text-slate-500 shadow-sm">
          Loading jobs...
        </div>
      ) : filteredJobs.length ? (
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          {filteredJobs.map((job) => (
            <JobCard
              key={job._id}
              job={job}
              onApply={handleApply}
              isApplying={applyingJobId === job._id}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm font-medium text-slate-500 shadow-sm">
          No jobs available right now.
        </div>
      )}
    </DashboardLayout>
  );
};

export default BrowseJobs;
