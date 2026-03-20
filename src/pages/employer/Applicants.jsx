import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import DashboardLayout from "../../components/layout/DashboardLayout";
import ApplicantCard from "../../components/employer/ApplicantCard";
import {
  acceptApplicant,
  getApplicantsByJob,
  rejectApplicant,
} from "../../services/applicationService";
import { API_BASE_URL, getErrorMessage } from "../../services/api";
import { getMyJobs } from "../../services/jobService";

const Applicants = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialJobIdRef = useRef(searchParams.get("jobId") || "");
  const [jobs, setJobs] = useState([]);
  const [selectedJobId, setSelectedJobId] = useState(initialJobIdRef.current);
  const [applicants, setApplicants] = useState([]);
  const [isJobsLoading, setIsJobsLoading] = useState(true);
  const [isApplicantsLoading, setIsApplicantsLoading] = useState(false);
  const [processingApplicationId, setProcessingApplicationId] = useState("");

  useEffect(() => {
    const loadJobs = async () => {
      try {
        setIsJobsLoading(true);
        const response = await getMyJobs();

        if (!response.success) {
          throw new Error(response.message || "Failed to fetch jobs");
        }

        const myJobs = response.data || [];
        setJobs(myJobs);

        if (!myJobs.length) {
          setSelectedJobId("");
          setApplicants([]);
          return;
        }

        const queryJobId = initialJobIdRef.current;
        const jobExists = myJobs.some((job) => job._id === queryJobId);
        const nextJobId = jobExists ? queryJobId : myJobs[0]._id;

        setSelectedJobId(nextJobId);

        if (nextJobId !== queryJobId) {
          setSearchParams({ jobId: nextJobId }, { replace: true });
        }
      } catch (error) {
        toast.error(getErrorMessage(error, "Unable to load your jobs"));
      } finally {
        setIsJobsLoading(false);
      }
    };

    loadJobs();
  }, [setSearchParams]);

  useEffect(() => {
    if (!selectedJobId) {
      setApplicants([]);
      return;
    }

    const loadApplicants = async () => {
      try {
        setIsApplicantsLoading(true);
        const response = await getApplicantsByJob(selectedJobId);

        if (!response.success) {
          throw new Error(response.message || "Failed to fetch applicants");
        }

        setApplicants(response.data || []);
      } catch (error) {
        toast.error(getErrorMessage(error, "Unable to load applicants"));
      } finally {
        setIsApplicantsLoading(false);
      }
    };

    loadApplicants();
  }, [selectedJobId]);

  const handleSelectJob = (event) => {
    const jobId = event.target.value;
    setSelectedJobId(jobId);

    if (jobId) {
      setSearchParams({ jobId });
    } else {
      setSearchParams({});
    }
  };

  const handleUpdateApplicationStatus = async (applicationId, action) => {
    try {
      setProcessingApplicationId(applicationId);
      const request = action === "accept" ? acceptApplicant : rejectApplicant;
      const response = await request(applicationId);

      if (!response.success) {
        throw new Error(response.message || "Failed to update applicant status");
      }

      setApplicants((current) =>
        current.map((applicant) =>
          applicant._id === applicationId
            ? { ...applicant, status: action === "accept" ? "Accepted" : "Rejected" }
            : applicant,
        ),
      );

      toast.success(response.message || "Applicant status updated");
    } catch (error) {
      toast.error(getErrorMessage(error, "Unable to update applicant status"));
    } finally {
      setProcessingApplicationId("");
    }
  };

  const handleViewResume = (resumePath) => {
    if (!resumePath) {
      toast.error("Resume not available for this applicant");
      return;
    }

    const serverBaseUrl = API_BASE_URL.replace(/\/api$/, "");
    const normalizedPath = resumePath.replace(/\\/g, "/").replace(/^\/+/, "");
    const resumeUrl = resumePath.startsWith("http")
      ? resumePath
      : `${serverBaseUrl}/${normalizedPath}`;

    window.open(resumeUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <DashboardLayout>
      <header className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Applicants
        </h1>
        <p className="mt-1 text-slate-600">
          Review and manage candidates for your job listings
        </p>
      </header>

      <div className="mb-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <label className="space-y-2">
          <span className="text-sm font-semibold text-slate-700">Select Job</span>
          <select
            value={selectedJobId}
            onChange={handleSelectJob}
            disabled={isJobsLoading || !jobs.length}
            className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-800 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100 disabled:cursor-not-allowed disabled:bg-slate-100"
          >
            {isJobsLoading ? (
              <option>Loading jobs...</option>
            ) : jobs.length ? (
              jobs.map((job) => (
                <option key={job._id} value={job._id}>
                  {job.title} - {job.companyName}
                </option>
              ))
            ) : (
              <option value="">No jobs available</option>
            )}
          </select>
        </label>
      </div>

      {isApplicantsLoading ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm font-medium text-slate-500 shadow-sm">
          Loading applicants...
        </div>
      ) : applicants.length ? (
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          {applicants.map((applicant) => (
            <ApplicantCard
              key={applicant._id}
              applicant={applicant}
              isProcessing={processingApplicationId === applicant._id}
              onAccept={(id) => handleUpdateApplicationStatus(id, "accept")}
              onReject={(id) => handleUpdateApplicationStatus(id, "reject")}
              onViewResume={handleViewResume}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm font-medium text-slate-500 shadow-sm">
          No applicants found for the selected job.
        </div>
      )}
    </DashboardLayout>
  );
};

export default Applicants;
