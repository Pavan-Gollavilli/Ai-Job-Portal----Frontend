import DashboardLayout from "../../components/layout/DashboardLayout";
import PostJobForm from "../../components/employer/PostJobForm";

const PostJob = () => {
  return (
    <DashboardLayout>
      <header className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Post a New Job</h1>
        <p className="mt-1 text-slate-600">
          Fill in the details to attract the right candidates
        </p>
      </header>
      <PostJobForm />
    </DashboardLayout>
  );
};

export default PostJob;
