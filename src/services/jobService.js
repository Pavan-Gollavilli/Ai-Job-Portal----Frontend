import { request } from "./api";

export const getJobs = () =>
  request({
    url: "/jobs",
    method: "get",
  });

export const getJobById = (jobId) =>
  request({
    url: `/jobs/${jobId}`,
    method: "get",
  });

export const getMyJobs = () =>
  request({
    url: "/jobs/my-jobs",
    method: "get",
  });

export const postJob = (payload) =>
  request({
    url: "/jobs/post-job",
    method: "post",
    data: payload,
  });

export const updateJob = (jobId, payload) =>
  request({
    url: `/jobs/update-job/${jobId}`,
    method: "put",
    data: payload,
  });

export const deleteJob = (jobId) =>
  request({
    url: `/jobs/delete-job/${jobId}`,
    method: "delete",
  });

export const getSingleJob = (jobId) =>
  request({
    url: `/jobs/${jobId}`,
    method: "get",
  });
