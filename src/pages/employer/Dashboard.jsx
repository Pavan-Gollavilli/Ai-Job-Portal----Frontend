import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { Link } from "react-router-dom";
import { BriefcaseBusiness, FileText, Plus, Sparkles, TrendingUp } from "lucide-react";
import StatCard from "../../components/ui/StatCard";
import RecentJobs from "../../components/employer/RecentJobs";
import Card from "../../components/ui/Card";
import StatusBadge from "../../components/ui/StatusBadge";
import { getMyJobs } from "../../services/jobService";
import { getApplicantsByJob } from "../../services/applicationService";
import { useAuth } from "../../context/AuthContext";

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState([
    { title: "Jobs Posted", value: "—", change: "", icon: BriefcaseBusiness, tone: "blue" },
    { title: "Applications", value: "—", change: "", icon: FileText, tone: "rose" },
    { title: "Shortlisted", value: "—", change: "", icon: Sparkles, tone: "amber" },
    { title: "Active Listings", value: "—", change: "", icon: TrendingUp, tone: "primary" },
  ]);
  const [latestApplicants, setLatestApplicants] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const jobsResponse = await getMyJobs();
        if (!jobsResponse.success) return;

        const jobs = jobsResponse.data || [];
        const totalJobs = jobs.length;

        // Fetch applicants for the first job if available
        let totalApplicants = 0;
        let accepted = 0;
        let recentApplicants = [];

        if (jobs.length > 0) {
          const appResponse = await getApplicantsByJob(jobs[0]._id);
          if (appResponse.success) {
            const apps = appResponse.data || [];
            totalApplicants = apps.length;
            accepted = apps.filter((a) => a.status === "Accepted").length;
            recentApplicants = apps.slice(0, 3).map((a) => ({
              initials: (a.applicantId?.name || "U").substring(0, 2).toUpperCase(),
              name: a.applicantId?.name || "Unknown",
              details: a.applicantId?.email || "",
              status: a.status,
              _id: a._id,
            }));
          }
        }

        setStats([
          { title: "Jobs Posted", value: String(totalJobs), change: `${totalJobs} total`, icon: BriefcaseBusiness, tone: "blue" },
          { title: "Applications", value: String(totalApplicants), change: "", icon: FileText, tone: "rose" },
          { title: "Shortlisted", value: String(accepted), change: accepted > 0 ? `${accepted} accepted` : "None yet", icon: Sparkles, tone: "amber" },
          { title: "Active Listings", value: String(totalJobs), change: "", icon: TrendingUp, tone: "primary" },
        ]);

        setLatestApplicants(recentApplicants);
      } catch {
        // silently fail
      }
    };

    fetchData();
  }, []);

  return (
    <DashboardLayout>
      <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Employer Dashboard</h1>
          <p className="mt-1 text-slate-600">{user?.name ? `Welcome, ${user.name}` : "Manage your job listings and find top talent"}</p>
        </div>
        <Link
          to="/employer/post-job"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary-500 px-5 text-sm font-semibold text-white transition hover:bg-primary-600"
        >
          <Plus size={16} />
          Post a Job
        </Link>
      </header>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {stats.map((item) => (
          <StatCard key={item.title} {...item} />
        ))}
      </section>

      <div className="mt-6 grid grid-cols-1 gap-5">
        <Card className="p-5 sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900">Recent Applicants</h2>
            <Link
              to="/employer/applicants"
              className="text-sm font-semibold text-slate-600 transition hover:text-primary-600"
            >
              See all
            </Link>
          </div>

          {latestApplicants.length === 0 ? (
            <p className="text-sm text-slate-500">No applicants yet.</p>
          ) : (
            <div className="space-y-3">
              {latestApplicants.map((applicant) => (
                <div
                  key={applicant._id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 p-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-200 text-sm font-semibold text-slate-700">
                      {applicant.initials}
                    </span>
                    <div>
                      <p className="font-semibold text-slate-900">{applicant.name}</p>
                      <p className="text-sm text-slate-500">{applicant.details}</p>
                    </div>
                  </div>
                  <StatusBadge status={applicant.status} />
                </div>
              ))}
            </div>
          )}
        </Card>

        <RecentJobs />
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
