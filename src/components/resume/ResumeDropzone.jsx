import { useEffect, useRef, useState } from "react";
import { CheckCircle2, FileText, UploadCloud } from "lucide-react";
import toast from "react-hot-toast";
import { getJobSeekerProfile, uploadResume } from "../../services/profileService";
import { getErrorMessage, API_BASE_URL } from "../../services/api";

const ResumeDropzone = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [currentResumePath, setCurrentResumePath] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [isLoadingProfile, setIsLoadingProfile] = useState(true);
  const fileInputRef = useRef(null);

  // Load existing resume on mount
  useEffect(() => {
    const loadProfile = async () => {
      try {
        setIsLoadingProfile(true);
        const response = await getJobSeekerProfile();
        if (response.success && response.data?.resume) {
          setCurrentResumePath(response.data.resume);
        }
      } catch {
        // no profile yet
      } finally {
        setIsLoadingProfile(false);
      }
    };

    loadProfile();
  }, []);

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (file) setSelectedFile(file);
  };

  const handleSave = async () => {
    if (!selectedFile) {
      toast.error("Please select a file first");
      return;
    }

    try {
      setIsUploading(true);
      const response = await uploadResume(selectedFile);

      if (!response.success) {
        throw new Error(response.message || "Upload failed");
      }

      toast.success(response.message || "Resume uploaded successfully");
      setCurrentResumePath(response.data?.resume || "");
      setSelectedFile(null);
      // Reset file input
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (error) {
      toast.error(getErrorMessage(error, "Unable to upload resume"));
    } finally {
      setIsUploading(false);
    }
  };

  // Derive a display filename from the stored path
  const getDisplayName = () => {
    if (selectedFile) return selectedFile.name;
    if (currentResumePath) {
      return currentResumePath.replace(/\\/g, "/").split("/").pop();
    }
    return "No resume uploaded yet";
  };

  const getResumeUrl = () => {
    if (!currentResumePath) return null;
    if (currentResumePath.startsWith("http")) return currentResumePath;
    const serverBase = API_BASE_URL.replace(/\/api$/, "");
    const normalized = currentResumePath.replace(/\\/g, "/").replace(/^\/+/, "");
    return `${serverBase}/${normalized}`;
  };

  const hasResume = Boolean(currentResumePath || selectedFile);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-primary-200 bg-primary-50/40 px-6 py-12 text-center transition hover:border-primary-300">
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.doc,.docx"
          className="hidden"
          onChange={handleFileChange}
        />

        <span className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-500 text-white">
          <UploadCloud size={24} />
        </span>
        <p className="text-base font-semibold text-slate-800">
          {selectedFile ? selectedFile.name : "Drag and drop your resume here"}
        </p>
        <p className="mt-1 text-sm text-slate-500">
          {selectedFile ? "Click Save Resume to upload" : "or click to upload. PDF, DOC up to 5MB."}
        </p>
      </label>

      <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-slate-500">
              <FileText size={18} />
            </span>
            <div>
              <p className="font-semibold text-slate-800">
                {isLoadingProfile ? "Loading..." : getDisplayName()}
              </p>
              {currentResumePath && !selectedFile && (
                <a
                  href={getResumeUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-primary-600 hover:underline"
                >
                  View current resume
                </a>
              )}
              {!hasResume && !isLoadingProfile && (
                <p className="text-sm text-slate-500">Upload a resume to apply for jobs</p>
              )}
            </div>
          </div>

          {hasResume && !selectedFile && (
            <span className="inline-flex items-center gap-1 rounded-full bg-primary-100 px-3 py-1 text-xs font-semibold text-primary-700">
              <CheckCircle2 size={12} />
              Active
            </span>
          )}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            {currentResumePath ? "Replace File" : "Choose File"}
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={isUploading || !selectedFile}
            className="inline-flex h-10 items-center justify-center rounded-xl bg-primary-500 px-4 text-sm font-semibold text-white transition hover:bg-primary-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isUploading ? "Uploading..." : "Save Resume"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResumeDropzone;
