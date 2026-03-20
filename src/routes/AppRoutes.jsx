import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import RoleSelection from "../pages/auth/RoleSelection";
import ProfileSelection from "../pages/auth/ProfileSelection";
import JSDashboard from "../pages/jobSeeker/Dashboard";
import BrowseJobs from "../pages/jobSeeker/BrowseJobs";
import JobDetails from "../pages/jobSeeker/JobDetails";
import Applications from "../pages/jobSeeker/Applications";
import Resume from "../pages/jobSeeker/Resume";
import JSProfile from "../pages/jobSeeker/Profile";
import EMDashboard from "../pages/employer/Dashboard";
import PostJob from "../pages/employer/PostJob";
import EditJob from "../pages/employer/EditJob";
import ManageJobs from "../pages/employer/ManageJobs";
import Applicants from "../pages/employer/Applicants";
import EMProfile from "../pages/employer/Profile";
import NotFound from "../pages/NotFound";
import PrivateRoute from "./PrivateRoute";
import RoleRoute from "./RoleRoute";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/role" element={<RoleSelection />} />
        <Route path="/profile-selection" element={<PrivateRoute><ProfileSelection /></PrivateRoute>} />

        {/* JobSeeker protected routes */}
        <Route
          path="/jobseeker/dashboard"
          element={
            <PrivateRoute>
              <RoleRoute allowedRole="jobSeeker">
                <JSDashboard />
              </RoleRoute>
            </PrivateRoute>
          }
        />
        <Route
          path="/jobseeker/jobs"
          element={
            <PrivateRoute>
              <RoleRoute allowedRole="jobSeeker">
                <BrowseJobs />
              </RoleRoute>
            </PrivateRoute>
          }
        />
        <Route
          path="/jobseeker/jobs/:id"
          element={
            <PrivateRoute>
              <RoleRoute allowedRole="jobSeeker">
                <JobDetails />
              </RoleRoute>
            </PrivateRoute>
          }
        />
        <Route
          path="/jobseeker/applications"
          element={
            <PrivateRoute>
              <RoleRoute allowedRole="jobSeeker">
                <Applications />
              </RoleRoute>
            </PrivateRoute>
          }
        />
        <Route
          path="/jobseeker/resume"
          element={
            <PrivateRoute>
              <RoleRoute allowedRole="jobSeeker">
                <Resume />
              </RoleRoute>
            </PrivateRoute>
          }
        />
        <Route
          path="/jobseeker/profile"
          element={
            <PrivateRoute>
              <RoleRoute allowedRole="jobSeeker">
                <JSProfile />
              </RoleRoute>
            </PrivateRoute>
          }
        />

        {/* Employer protected routes */}
        <Route
          path="/employer/dashboard"
          element={
            <PrivateRoute>
              <RoleRoute allowedRole="employer">
                <EMDashboard />
              </RoleRoute>
            </PrivateRoute>
          }
        />
        <Route
          path="/employer/post-job"
          element={
            <PrivateRoute>
              <RoleRoute allowedRole="employer">
                <PostJob />
              </RoleRoute>
            </PrivateRoute>
          }
        />
        <Route
          path="/employer/edit-job/:id"
          element={
            <PrivateRoute>
              <RoleRoute allowedRole="employer">
                <EditJob />
              </RoleRoute>
            </PrivateRoute>
          }
        />
        <Route
          path="/employer/manage-jobs"
          element={
            <PrivateRoute>
              <RoleRoute allowedRole="employer">
                <ManageJobs />
              </RoleRoute>
            </PrivateRoute>
          }
        />
        <Route
          path="/employer/applicants"
          element={
            <PrivateRoute>
              <RoleRoute allowedRole="employer">
                <Applicants />
              </RoleRoute>
            </PrivateRoute>
          }
        />
        <Route
          path="/employer/profile"
          element={
            <PrivateRoute>
              <RoleRoute allowedRole="employer">
                <EMProfile />
              </RoleRoute>
            </PrivateRoute>
          }
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
