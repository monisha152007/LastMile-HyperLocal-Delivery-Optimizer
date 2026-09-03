import api from "./api";

const adminService = {
  getUsers: async () => {
    const response = await api.get("/api/admin/users");
    return response.data;
  },

  toggleStatus: async (id) => {
    const response = await api.put(`/api/admin/users/${id}/toggle-status`);
    return response.data;
  },

  updateRole: async (id, role) => {
    const response = await api.put(
      `/api/admin/users/${id}/role?role=${encodeURIComponent(role)}`
    );

    return response.data;
  },

  deleteUser: async (id) => {
    const response = await api.delete(`/api/admin/users/${id}`);
    return response.data;
  },

  getAuditTasks: async () => {
    const response = await api.get("/api/admin/audit/tasks");
    return response.data;
  }
};

export default adminService;