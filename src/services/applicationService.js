import { request } from "./api";

export const applyToJob = (jobId) =>
  request({
    url: `/applications/apply/${jobId}`,
    method: "post",
  });

export const getMyApplications = () =>
  request({
    url: "/applications/my-applications",
    method: "get",
  });

export const getApplicantsByJob = (jobId) =>
  request({
    url: `/applications/job-applicants/${jobId}`,
    method: "get",
  });

export const acceptApplicant = (applicationId) =>
  request({
    url: `/applications/accept/${applicationId}`,
    method: "put",
  });

export const rejectApplicant = (applicationId) =>
  request({
    url: `/applications/reject/${applicationId}`,
    method: "put",
  });
