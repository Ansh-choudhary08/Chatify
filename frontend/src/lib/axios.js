import axios from "axios";

const apiOrigin = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, "");

export const axiosInstance = axios.create({
  baseURL: apiOrigin
    ? `${apiOrigin}/api`
    : import.meta.env.MODE === "development"
      ? "http://localhost:3000/api"
      : "/api",
  withCredentials: true,
});
