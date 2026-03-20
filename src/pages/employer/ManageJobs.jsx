import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import toast from "react-hot-toast";
import ManageJobsTable from "../../components/employer/ManageJobsTable";
import { deleteJob, getMyJobs } from "../../services/jobService";
import { getErrorMessage } from "../../services/api";

const ManageJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [deletingJobId, setDeletingJobId] = useState("");

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setIsLoading(true);
        const response = await getMyJobs();

        if (!response.success) {
          throw new Error(response.message || "Failed to fetch jobs");
        }

        setJobs(response.data || []);
      } catch (error) {
        toast.error(getErrorMessage(error, "Unable to load your jobs"));
      } finally {
        setIsLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const handleDelete = async (jobId) => {
    try {
      setDeletingJobId(jobId);
      const response = await deleteJob(jobId);

      if (!response.success) {
        throw new Error(response.message || "Failed to delete job");
      }

      toast.success(response.message || "Job deleted successfully");
      setJobs((current) => current.filter((job) => job._id !== jobId));
    } catch (error) {
      toast.error(getErrorMessage(error, "Unable to delete this job"));
    } finally {
      setDeletingJobId("");
    }
  };

  return (
    <DashboardLayout>
      <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Manage Jobs</h1>
          <p className="mt-1 text-slate-600">View and manage all your job postings</p>
        </div>

        <Link
          to="/employer/post-job"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary-500 px-5 text-sm font-semibold text-white transition hover:bg-primary-600"
        >
          <Plus size={16} />
          Post New Job
        </Link>
      </header>
      <ManageJobsTable
        jobs={jobs}
        isLoading={isLoading}
        deletingJobId={deletingJobId}
        onDelete={handleDelete}
      />
    </DashboardLayout>
  );
};

export default ManageJobs;
