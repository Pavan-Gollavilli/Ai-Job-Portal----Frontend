import { request } from "./api";

export const registerUser = (payload) =>
  request({
    url: "/auth/register",
    method: "post",
    data: payload,
  });

export const loginUser = (payload) =>
  request({
    url: "/auth/login",
    method: "post",
    data: payload,
  });
