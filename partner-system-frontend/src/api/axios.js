import axios from "axios";
import { logout } from "../auth/logout";

const api = axios.create({
  baseURL: "http://localhost:5290/api",
});

api.interceptors.request.use(config => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// api.interceptors.response.use(
//   res => res,
//   err => {
//     if (err.response?.status === 401) {
//       logout();
//     }
//     return Promise.reject(err);
//   }
// );

api.interceptors.response.use(
  res => res,
  err => {
    if (
      err.response?.status === 401 &&
      localStorage.getItem("token")
    ) {
      logout();
    }
    return Promise.reject(err);
  }
);


export default api;