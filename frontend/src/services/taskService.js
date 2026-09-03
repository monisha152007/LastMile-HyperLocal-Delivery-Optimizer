import api from "./api";

const taskService = {
  getAllTasks: async () => {
    const response = await api.get("/api/tasks/all");
    return response.data;
  },

  getPendingTasks: async () => {
    const response = await api.get("/api/tasks/pending");
    return response.data;
  },

  getAvailableCouriers: async () => {
    const response = await api.get("/api/tasks/available-couriers");
    return response.data;
  },

  getTask: async (id) => {
    const response = await api.get(`/api/tasks/${id}`);
    return response.data;
  },

  createTask: async (data) => {
    const response = await api.post("/api/tasks/create", data);
    return response.data;
  },

  assignTask: async (id, courierId) => {
    const response = await api.put(`/api/tasks/${id}/assign`, {
      courierId: Number(courierId)
    });

    return response.data;
  },

  updateStatus: async (id, status) => {
    const response = await api.put(
      `/api/tasks/${id}/status?status=${encodeURIComponent(status)}`
    );

    return response.data;
  }
};

export default taskService;