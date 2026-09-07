import api from "./api";

const authService = {
  login: async (credentials) => {
    const response = await api.post(
      "/api/auth/login",
      {
        username: credentials.username,
        password: credentials.password,
      }
    );

    return response.data;
  },

  register: async (data) => {
    const response = await api.post(
      "/api/auth/register",
      data
    );

    return response.data;
  },
};

export default authService;