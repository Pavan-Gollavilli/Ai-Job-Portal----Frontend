import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";
import PostJobForm from "../../components/employer/PostJobForm";
import { getSingleJob } from "../../services/jobService";
import toast from "react-hot-toast";
import { getErrorMessage } from "../../services/api";

const EditJob = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        setIsLoading(true);
        const response = await getSingleJob(id);
        if (!response.success) throw new Error(response.message);
        setJob(response.data);
      } catch (error) {
        toast.error(getErrorMessage(error, "Unable to load job"));
      } finally {
        setIsLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500 shadow-sm">
          Loading job...
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <header className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Edit Job</h1>
        <p className="mt-1 text-slate-600">Update job details</p>
      </header>
      <PostJobForm job={job} isEdit />
    </DashboardLayout>
  );
};

export default EditJob;
