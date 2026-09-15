import api from "./api";

const merchantService = {

  getMyStores: async () => {
    const response = await api.get(
      "/api/merchants/my-stores"
    );

    return response.data;
  },

  getStoreTasks: async (storeId) => {
    const response = await api.get(
      `/api/merchants/stores/${storeId}/tasks`
    );

    return response.data;
  },

  getMyTasks: async () => {
    const response = await api.get(
      "/api/merchants/my-tasks"
    );

    return response.data;
  },

  updateTask: async (taskId, data) => {
    const response = await api.put(
      `/api/merchants/tasks/${taskId}`,
      data
    );

    return response.data;
  },

  deleteTask: async (taskId) => {
    const response = await api.delete(
      `/api/merchants/tasks/${taskId}`
    );

    return response.data;
  },

};

export default merchantService;