import { useEffect, useState } from "react";
import {
  Bookmark,
  CalendarClock,
  Eye,
  Send,
} from "lucide-react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import RecentApplications from "../../components/jobSeeker/RecentApplications";
import RecommendedJobs from "../../components/jobSeeker/RecommendedJobs";
import StatCard from "../../components/ui/StatCard";
import { getMyApplications } from "../../services/applicationService";
import { useAuth } from "../../context/AuthContext";

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState([
    { title: "Applications Sent", value: "—", change: "Loading...", icon: Send, tone: "blue" },
    { title: "Saved Jobs", value: "0", change: "", icon: Bookmark, tone: "rose" },
    { title: "Interviews", value: "0", change: "", icon: CalendarClock, tone: "amber" },
    { title: "Profile Views", value: "0", change: "", icon: Eye, tone: "primary" },
  ]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await getMyApplications();
        if (!response.success) return;

        const applications = response.data || [];
        const total = applications.length;
        const accepted = applications.filter((a) => a.status === "Accepted").length;
        const pending = applications.filter((a) => a.status === "Pending").length;

        setStats([
          {
            title: "Applications Sent",
            value: String(total),
            change: `${pending} pending`,
            icon: Send,
            tone: "blue",
          },
          {
            title: "Saved Jobs",
            value: "0",
            change: "",
            icon: Bookmark,
            tone: "rose",
          },
          {
            title: "Interviews",
            value: String(accepted),
            change: accepted > 0 ? `${accepted} accepted` : "None yet",
            icon: CalendarClock,
            tone: "amber",
          },
          {
            title: "Profile Views",
            value: "0",
            change: "",
            icon: Eye,
            tone: "primary",
          },
        ]);
      } catch {
        // silently fail; stats will remain zeros
      }
    };

    fetchStats();
  }, []);

  const displayName = user?.name || "there";

  return (
    <DashboardLayout>
      <header className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Welcome back, {displayName}
        </h1>
        <p className="mt-1 text-slate-600">Let&apos;s continue your job search today.</p>
      </header>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {stats.map((item) => (
          <StatCard key={item.title} {...item} />
        ))}
      </section>

      <section className="mt-6">
        <RecentApplications />
      </section>

      <section className="mt-6">
        <RecommendedJobs />
      </section>
    </DashboardLayout>
  );
};

export default Dashboard;
