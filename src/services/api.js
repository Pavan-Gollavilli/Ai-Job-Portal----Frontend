import axios from "axios";

export const API_BASE_URL = "http://localhost:5000/api";
export const TOKEN_KEY = "token";

const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(TOKEN_KEY);

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

export const parseApiResponse = (response) => {
  const payload = response?.data ?? {};

  return {
    success: Boolean(payload.success),
    message: payload.message ?? "",
    data: payload.data ?? null,
    token: payload.token ?? null,
    raw: payload,
  };
};

export const getErrorMessage = (error, fallback = "Something went wrong") => {
  if (error?.response?.data?.message) {
    return error.response.data.message;
  }

  if (error?.message) {
    return error.message;
  }

  return fallback;
};

export const request = async (config) => {
  const response = await api(config);
  return parseApiResponse(response);
};

export default api;
