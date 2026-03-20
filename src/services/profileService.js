import { request } from "./api";

export const getCurrentUser = () =>
  request({
    url: "/user/me",
    method: "get",
  });

export const getJobSeekerProfile = () =>
  request({
    url: "/jobseeker/profile",
    method: "get",
  });

export const updateJobSeekerProfile = (payload) =>
  request({
    url: "/jobseeker/profile",
    method: "put",
    data: payload,
  });

export const getEmployerProfile = () =>
  request({
    url: "/employer/profile",
    method: "get",
  });

export const updateEmployerProfile = (payload) =>
  request({
    url: "/employer/profile",
    method: "put",
    data: payload,
  });

export const uploadResume = (file) => {
  const formData = new FormData();
  formData.append("resume", file);

  return request({
    url: "/resume/upload",
    method: "post",
    data: formData,
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};
