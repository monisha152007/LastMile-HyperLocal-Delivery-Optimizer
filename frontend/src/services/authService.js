import api from "./api";

const authService = {
  login: async (username, password) => {
    const response = await api.post("/api/auth/login", {
      username: username,
      password: password,
    });

    return response.data;
  },

  register: async (data) => {
    const response = await api.post("/api/auth/register", data);

    return response.data;
  },
};

export default authService;