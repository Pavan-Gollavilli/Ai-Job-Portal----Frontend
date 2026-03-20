import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import DashboardLayout from "../../components/layout/DashboardLayout";
import ApplicationTable from "../../components/applications/ApplicationTable";
import { getMyApplications } from "../../services/applicationService";
import { getErrorMessage } from "../../services/api";

const Applications = () => {
  const [applications, setApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        setIsLoading(true);
        const response = await getMyApplications();

        if (!response.success) {
          throw new Error(response.message || "Failed to fetch applications");
        }

        setApplications(response.data || []);
      } catch (error) {
        toast.error(getErrorMessage(error, "Unable to load applications"));
      } finally {
        setIsLoading(false);
      }
    };

    fetchApplications();
  }, []);

  const validApplications = applications.filter(app => app.jobId && app.jobId._id);
  return (
    <DashboardLayout>
      <header className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Applications</h1>
        <p className="mt-1 text-slate-600">
          Track your submitted applications and their status updates
        </p>
      </header>
      <ApplicationTable applications={validApplications} isLoading={isLoading} />
    </DashboardLayout>
  );
};

export default Applications;
