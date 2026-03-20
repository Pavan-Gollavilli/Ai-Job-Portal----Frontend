import { useEffect, useState } from "react";
import { BriefcaseBusiness, Globe, MapPin, Pencil, Save } from "lucide-react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import Card from "../../components/ui/Card";
import toast from "react-hot-toast";
import { getEmployerProfile, updateEmployerProfile } from "../../services/profileService";
import { getErrorMessage } from "../../services/api";
import { useAuth } from "../../context/AuthContext";

const fieldClassName =
  "h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm text-slate-800 placeholder:text-slate-400 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100";

const EmployerProfile = () => {
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [originalData, setOriginalData] = useState(null);
  const [formData, setFormData] = useState({
    companyName: "",
    companyDescription: "",
    companyLocation: "",
    website: "",
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setIsLoading(true);
        const response = await getEmployerProfile();
        if (!response.success) return;
        const profile = response.data || {};
        const profileData = {
          companyName: profile.companyName || "",
          companyDescription: profile.companyDescription || "",
          companyLocation: profile.companyLocation || "",
          website: profile.website || "",
        };
        setFormData(profileData);
        setOriginalData(profileData);
      } catch {
        // profile may not exist yet
      } finally {
        setIsLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    try {
      setIsSaving(true);
      const response = await updateEmployerProfile(formData);

      if (!response.success) throw new Error(response.message || "Failed to update");

      const updatedData = {
        companyName: response.data.companyName || "",
        companyDescription: response.data.companyDescription || "",
        companyLocation: response.data.companyLocation || "",
        website: response.data.website || "",
      };

      setFormData(updatedData);
      setOriginalData(updatedData);
      setIsEditing(false);

      toast.success(response.message || "Profile updated successfully");
    } catch (error) {
      toast.error(getErrorMessage(error, "Unable to save profile"));
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    if (originalData) {
      setFormData(originalData);
    }
    setIsEditing(false);
  };

  const displayName = formData.companyName || user?.name || "Company";
  const initials = displayName.charAt(0).toUpperCase();

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500 shadow-sm">
          Loading profile...
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <Card className="p-5 sm:p-7 xl:max-w-4xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-500 text-3xl font-bold text-white">
                {initials}
              </div>
              <button
                type="button"
                className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-primary-500 text-white shadow-sm"
              >
                <Pencil size={12} />
              </button>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">{displayName}</h1>
              <p className="text-slate-600">{user?.email || ""}</p>
              <p className="mt-1 inline-flex items-center gap-1 text-sm text-slate-500">
                <MapPin size={14} />
                {formData.companyLocation || "Location not set"}
              </p>
            </div>
          </div>

          {!isEditing && (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <Pencil size={14} />
              Edit Profile
            </button>
          )}
        </div>

        <div className="mt-6 grid gap-4 border-t border-slate-100 pt-6 md:grid-cols-2">
          <label className="space-y-2 md:col-span-2">
            <span className="text-sm font-semibold text-slate-700">Company Name</span>
            <div className="relative">
              <BriefcaseBusiness
                size={17}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                name="companyName"
                value={formData.companyName}
                onChange={handleInputChange}
                readOnly={!isEditing}
                placeholder="Company name"
                className={`${fieldClassName} ${!isEditing ? "bg-slate-50 opacity-80" : ""}`}
              />
            </div>
          </label>

          <label className="space-y-2 md:col-span-2">
            <span className="text-sm font-semibold text-slate-700">Location</span>
            <div className="relative">
              <MapPin
                size={17}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                name="companyLocation"
                value={formData.companyLocation}
                onChange={handleInputChange}
                readOnly={!isEditing}
                placeholder="City, Country"
                className={`${fieldClassName} ${!isEditing ? "bg-slate-50 opacity-80" : ""}`}
              />
            </div>
          </label>

          <label className="space-y-2 md:col-span-2">
            <span className="text-sm font-semibold text-slate-700">Website</span>
            <div className="relative">
              <Globe
                size={17}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="url"
                name="website"
                value={formData.website}
                onChange={handleInputChange}
                readOnly={!isEditing}
                placeholder="https://company.com"
                className={`${fieldClassName} ${!isEditing ? "bg-slate-50 opacity-80" : ""}`}
              />
            </div>
          </label>

          <label className="space-y-2 md:col-span-2">
            <span className="text-sm font-semibold text-slate-700">Company Description</span>
            <textarea
              rows={4}
              name="companyDescription"
              value={formData.companyDescription}
              onChange={handleInputChange}
              readOnly={!isEditing}
              placeholder="Tell job seekers about your company..."
              className={`w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100 ${
                !isEditing ? "bg-slate-50 opacity-80" : ""
              }`}
            />
          </label>
        </div>

        {isEditing && (
          <div className="mt-6 flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={handleCancel}
              className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={isSaving}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-primary-500 px-5 text-sm font-semibold text-white transition hover:bg-primary-600 disabled:opacity-60"
            >
              <Save size={14} />
              {isSaving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        )}
      </Card>
    </DashboardLayout>
  );
};

export default EmployerProfile;
