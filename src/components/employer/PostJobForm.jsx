import { useEffect, useMemo, useState } from "react";
import {
  BriefcaseBusiness,
  FileText,
  IndianRupee,
  Layers,
  MapPin,
  Send,
  Sparkles,
} from "lucide-react";
import toast from "react-hot-toast";
import { postJob, updateJob } from "../../services/jobService";
import { getErrorMessage } from "../../services/api";
import { useNavigate } from "react-router-dom";

const initialFormData = {
  title: "",
  companyName: "",
  jobType: "Full Time",
  location: "",
  salaryMin: "",
  salaryMax: "",
  description: "",
  skillsInput: "",
  experienceRequired: "0",
  status: "Active",
};

const inputClassName =
  "h-11 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm text-slate-800 placeholder:text-slate-400 shadow-sm transition focus:border-primary-400 focus:outline-none focus:ring-4 focus:ring-primary-100";

const PostJobForm = ({ job = null, isEdit = false }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(initialFormData);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (job && isEdit) {
      setFormData({
        title: job.title || "",
        companyName: job.companyName || "",
        jobType: job.jobType || "Full Time",
        location: job.location || "",
        salaryMin: job.salaryMin?.toString() || "",
        salaryMax: job.salaryMax?.toString() || "",
        description: job.description || "",
        skillsInput: Array.isArray(job.skillsRequired) ? job.skillsRequired.join(", ") : "",
        experienceRequired: job.experienceRequired?.toString() || "0",
        status: job.status || "Active",
      });
    }
  }, [job, isEdit]);

  const skillTags = useMemo(() => {
    return formData.skillsInput
      .split(",")
      .map((skill) => skill.trim())
      .filter(Boolean);
  }, [formData.skillsInput]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!formData.title.trim()) {
      toast.error("Job title is required");
      return;
    }

    if (!formData.location.trim()) {
      toast.error("Location is required");
      return;
    }

    if (!formData.description.trim() || formData.description.trim().length < 20) {
      toast.error("Description must be at least 20 characters");
      return;
    }

    const salaryMin = Number(formData.salaryMin);
    const salaryMax = Number(formData.salaryMax);

    if (Number.isNaN(salaryMin) || Number.isNaN(salaryMax)) {
      toast.error("Salary values must be valid numbers");
      return;
    }

    if (salaryMin > salaryMax) {
      toast.error("Min salary cannot be greater than max salary");
      return;
    }

    const storedUser = localStorage.getItem("user");
    let parsedUser = null;

    try {
      parsedUser = storedUser ? JSON.parse(storedUser) : null;
    } catch {
      parsedUser = null;
    }
    const fallbackCompanyName = parsedUser?.name || "Company";

    try {
      setIsLoading(true);
      
      const payload = {
        title: formData.title.trim(),
        companyName: formData.companyName.trim() || fallbackCompanyName,
        jobType: formData.jobType,
        location: formData.location.trim(),
        salaryMin,
        salaryMax,
        experienceRequired: Number(formData.experienceRequired),
        skillsRequired: skillTags,
        description: formData.description.trim(),
        status: formData.status,
      };

      const response = isEdit
        ? await updateJob(job._id, payload)
        : await postJob(payload);

      if (!response.success) {
        throw new Error(response.message || `Failed to ${isEdit ? "update" : "post"} job`);
      }

      toast.success(response.message || `Job ${isEdit ? "updated" : "posted"} successfully`);
      
      if (isEdit) {
        navigate("/employer/manage-jobs");
      } else {
        setFormData(initialFormData);
      }
    } catch (error) {
      toast.error(getErrorMessage(error, `Unable to ${isEdit ? "update" : "post"} job`));
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData(initialFormData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2">
          <span className="text-sm font-semibold text-slate-700">Job Title</span>
          <div className="relative">
            <BriefcaseBusiness
              size={18}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. Senior React Developer"
              className={inputClassName}
            />
          </div>
        </label>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-slate-700">Company Name</span>
          <div className="relative">
            <BriefcaseBusiness
              size={18}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              placeholder="e.g. JobFlow Inc."
              className={inputClassName}
            />
          </div>
        </label>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-slate-700">Job Type</span>
          <div className="relative">
            <Layers
              size={18}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <select
              name="jobType"
              value={formData.jobType}
              onChange={handleChange}
              className={inputClassName}
            >
              <option value="Full Time">Full-time</option>
              <option value="Remote">Remote</option>
              <option value="Part Time">Part-time</option>
              <option value="Internship">Internship</option>
            </select>
          </div>
        </label>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-slate-700">Location</span>
          <div className="relative">
            <MapPin
              size={18}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g. New York, NY or Remote"
              className={inputClassName}
            />
          </div>
        </label>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-slate-700">Min Salary (INR)</span>
          <div className="relative">
            <IndianRupee
              size={18}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="number"
              name="salaryMin"
              value={formData.salaryMin}
              onChange={handleChange}
              placeholder="e.g. 1200000"
              className={inputClassName}
            />
          </div>
        </label>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-slate-700">Max Salary (INR)</span>
          <div className="relative">
            <IndianRupee
              size={18}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="number"
              name="salaryMax"
              value={formData.salaryMax}
              onChange={handleChange}
              placeholder="e.g. 1800000"
              className={inputClassName}
            />
          </div>
        </label>

        <label className="space-y-2 md:col-span-2">
          <span className="text-sm font-semibold text-slate-700">Job Description</span>
          <div className="relative">
            <FileText
              size={18}
              className="pointer-events-none absolute left-4 top-5 text-slate-400"
            />
            <textarea
              rows={4}
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe the role, responsibilities, and what makes it unique..."
              className="w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 pt-4 text-sm text-slate-800 placeholder:text-slate-400 shadow-sm transition focus:border-primary-400 focus:outline-none focus:ring-4 focus:ring-primary-100"
            />
          </div>
        </label>

        <label className="space-y-2 md:col-span-2">
          <span className="text-sm font-semibold text-slate-700">Required Skills</span>
          <div className="relative">
            <Sparkles
              size={18}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              name="skillsInput"
              value={formData.skillsInput}
              onChange={handleChange}
              placeholder="Type comma-separated skills (e.g. React, Node.js)"
              className={inputClassName}
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {skillTags.map((skill) => (
              <span
                key={skill}
                className="rounded-xl border border-primary-200 bg-primary-50 px-3 py-1 text-sm font-semibold text-primary-700"
              >
                {skill}
              </span>
            ))}
          </div>
        </label>

        <label className="space-y-2 md:col-span-2">
          <span className="text-sm font-semibold text-slate-700">Experience Required</span>
          <div className="relative">
            <BriefcaseBusiness
              size={18}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <select
              name="experienceRequired"
              value={formData.experienceRequired}
              onChange={handleChange}
              className={inputClassName}
            >
              <option value="0">0-1 years</option>
              <option value="2">2-4 years</option>
              <option value="5">5-7 years</option>
              <option value="8">8+ years</option>
            </select>
          </div>
        </label>

        <label className="space-y-2 md:col-span-2">
          <span className="text-sm font-semibold text-slate-700">Status</span>
          <div className="relative">
            <BriefcaseBusiness
              size={18}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className={inputClassName}
            >
              <option value="Active">Active</option>
              <option value="Closed">Closed</option>
            </select>
          </div>
        </label>
      </div>

      <div className="mt-6 flex items-center justify-end gap-3 border-t border-slate-100 pt-5">
        <button
          type="button"
          onClick={handleCancel}
          className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isLoading}
          className="btn-primary"
        >
          <Send size={14} />
          {isLoading ? (isEdit ? "Updating..." : "Posting...") : (isEdit ? "Update Job" : "Post Job")}
        </button>
      </div>
    </form>
  );
};

export default PostJobForm;
