import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8081",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    let token = localStorage.getItem("token");

    // Check other possible token keys
    if (!token) {
      token = localStorage.getItem("jwt");
    }

    if (!token) {
      token = localStorage.getItem("accessToken");
    }

    // Check auth object
    if (!token) {
      const auth = localStorage.getItem("auth");

      if (auth) {
        try {
          const parsed = JSON.parse(auth);

          token =
            parsed?.token ||
            parsed?.accessToken ||
            parsed?.jwt ||
            parsed?.user?.token ||
            parsed?.user?.accessToken ||
            null;
        } catch (error) {
          // Ignore invalid JSON
        }
      }
    }

    // Check user object
    if (!token) {
      const user = localStorage.getItem("user");

      if (user) {
        try {
          const parsed = JSON.parse(user);

          token =
            parsed?.token ||
            parsed?.accessToken ||
            parsed?.jwt ||
            null;
        } catch (error) {
          // Ignore invalid JSON
        }
      }
    }

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("jwt");
      localStorage.removeItem("accessToken");
      localStorage.removeItem("auth");
      localStorage.removeItem("user");

      window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);

export default api;