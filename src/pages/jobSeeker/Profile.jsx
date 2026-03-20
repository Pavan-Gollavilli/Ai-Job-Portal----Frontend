import { useEffect, useState } from "react";
import {
  Mail,
  MapPin,
  Pencil,
  Phone,
  Plus,
  Save,
  UserRound,
  X,
} from "lucide-react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import Card from "../../components/ui/Card";
import toast from "react-hot-toast";
import { getJobSeekerProfile, updateJobSeekerProfile } from "../../services/profileService";
import { getErrorMessage } from "../../services/api";
import { useAuth } from "../../context/AuthContext";

const fieldClassName =
  "h-11 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm text-slate-800 placeholder:text-slate-400 shadow-sm transition focus:border-primary-400 focus:outline-none focus:ring-4 focus:ring-primary-100";

const Profile = () => {
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [originalData, setOriginalData] = useState(null);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    location: "",
    bio: "",
    skills: [],
    experience: [],
  });
  const [skillsList, setSkillsList] = useState([]);
  const [skillInput, setSkillInput] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setIsLoading(true);
        const response = await getJobSeekerProfile();
        if (!response.success) return;
        const profile = response.data || {};
        const profileData = {
          firstName: profile.firstName || "",
          lastName: profile.lastName || "",
          phone: profile.phone || "",
          location: profile.location || "",
          bio: profile.bio || "",
          skills: profile.skills || [],
          experience: profile.experience || [],
        };
        setFormData(profileData);
        setOriginalData(profileData);
        setSkillsList(profile.skills || []);
      } catch {
        // profile may not exist yet — that's ok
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

  const handleSkillInputChange = (e) => {
    setSkillInput(e.target.value);
  };

  const handleAddSkill = () => {
    const trimmed = skillInput.trim();
    if (trimmed && !skillsList.includes(trimmed)) {
      setSkillsList([...skillsList, trimmed]);
      setSkillInput("");
    }
  };

  const handleKeyDownSkill = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddSkill();
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setSkillsList(skillsList.filter((s) => s !== skillToRemove));
  };

  const handleSave = async () => {
    try {
      setIsSaving(true);
      const payload = { ...formData, skills: skillsList };
      const response = await updateJobSeekerProfile(payload);

      if (!response.success) throw new Error(response.message || "Failed to update");
      
      const updatedData = {
        firstName: response.data.firstName || "",
        lastName: response.data.lastName || "",
        phone: response.data.phone || "",
        location: response.data.location || "",
        bio: response.data.bio || "",
        skills: response.data.skills || [],
        experience: response.data.experience || [],
      };
      
      setFormData(updatedData);
      setOriginalData(updatedData);
      setSkillsList(response.data.skills || []);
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
      setSkillsList(originalData.skills || []);
    }
    setSkillInput("");
    setIsEditing(false);
  };

  const displayName = `${formData.firstName} ${formData.lastName}`.trim() || user?.name || "User";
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
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-500 text-3xl font-bold text-white shadow-sm">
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
                {formData.location || "Location not set"}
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
          <label className="space-y-2">
            <span className="text-sm font-semibold text-slate-700">First Name</span>
            <div className="relative">
              <UserRound
                size={17}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                readOnly={!isEditing}
                placeholder="First name"
                className={`${fieldClassName} ${!isEditing ? "bg-slate-50 opacity-80" : ""}`}
              />
            </div>
          </label>

          <label className="space-y-2">
            <span className="text-sm font-semibold text-slate-700">Last Name</span>
            <div className="relative">
              <UserRound
                size={17}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
                readOnly={!isEditing}
                placeholder="Last name"
                className={`${fieldClassName} ${!isEditing ? "bg-slate-50 opacity-80" : ""}`}
              />
            </div>
          </label>

          <label className="space-y-2">
            <span className="text-sm font-semibold text-slate-700">Email</span>
            <div className="relative">
              <Mail
                size={17}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="email"
                value={user?.email || ""}
                readOnly
                className={`${fieldClassName} cursor-not-allowed bg-slate-50`}
              />
            </div>
          </label>

          <label className="space-y-2">
            <span className="text-sm font-semibold text-slate-700">Phone</span>
            <div className="relative">
              <Phone
                size={17}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                readOnly={!isEditing}
                placeholder="+91 9999 000 000"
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
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                readOnly={!isEditing}
                placeholder="City, Country"
                className={`${fieldClassName} ${!isEditing ? "bg-slate-50 opacity-80" : ""}`}
              />
            </div>
          </label>

          <label className="space-y-2 md:col-span-2">
            <span className="text-sm font-semibold text-slate-700">Bio</span>
            <textarea
              rows={3}
              name="bio"
              value={formData.bio}
              onChange={handleInputChange}
              readOnly={!isEditing}
              placeholder="Tell employers about yourself..."
              className={`w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 shadow-sm transition focus:border-primary-400 focus:outline-none focus:ring-4 focus:ring-primary-100 ${
                !isEditing ? "bg-slate-50 opacity-80" : ""
              }`}
            />
          </label>
        </div>

        <section className="mt-6 border-t border-slate-100 pt-6">
          <h2 className="text-lg font-bold text-slate-900">Skills</h2>
          
          <div className="mt-3 flex flex-wrap gap-2">
            {skillsList.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-1 rounded-xl bg-slate-100 px-3 py-1.5 text-sm font-semibold text-slate-700"
              >
                {skill}
                {isEditing && (
                  <button
                    type="button"
                    onClick={() => handleRemoveSkill(skill)}
                    className="ml-1 rounded-full p-0.5 text-slate-400 hover:bg-slate-200 hover:text-slate-600"
                  >
                    <X size={14} />
                  </button>
                )}
              </span>
            ))}
          </div>

          {isEditing && (
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <input
                type="text"
                value={skillInput}
                onChange={handleSkillInputChange}
                onKeyDown={handleKeyDownSkill}
                placeholder="Type a skill (e.g. React) and press Enter"
                className="h-11 w-full max-w-sm rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-800 placeholder:text-slate-400 shadow-sm transition focus:border-primary-400 focus:outline-none focus:ring-4 focus:ring-primary-100"
              />
              <button
                type="button"
                onClick={handleAddSkill}
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-primary-50 px-4 text-sm font-semibold text-primary-700 transition hover:bg-primary-100"
              >
                <Plus size={16} />
                Add skill
              </button>
            </div>
          )}
        </section>

        {formData.experience.length > 0 && (
          <section className="mt-6 border-t border-slate-100 pt-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Experience</h2>
            </div>
            <div className="space-y-3">
              {formData.experience.map((exp, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 p-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-500 text-sm font-bold text-white shadow-sm">
                      {(exp.company || "C")[0].toUpperCase()}
                    </span>
                    <div>
                      <p className="font-semibold text-slate-900">{exp.role || exp.title}</p>
                      <p className="text-sm text-slate-500">
                        {exp.company} {exp.period ? `- ${exp.period}` : ""}
                      </p>
                    </div>
                  </div>
                  {isEditing && (
                    <button type="button" className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100">
                      <Pencil size={15} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {isEditing && (
          <div className="mt-6 flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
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
              className="btn-primary"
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

export default Profile;
