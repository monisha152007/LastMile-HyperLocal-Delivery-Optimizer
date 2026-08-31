import api from "./api";

const adminService = {

    getUsers: async () => {

        const response = await api.get(
            "/api/admin/users"
        );

        return response.data;
    },

    updateRole: async (id, role) => {

        const response = await api.put(
            `/api/admin/users/${id}/role`,
            null,
            {
                params: {
                    role
                }
            }
        );

        return response.data;
    },

    toggleUser: async (id) => {

        const response = await api.put(
            `/api/admin/users/${id}/toggle`
        );

        return response.data;
    },

    deleteUser: async (id) => {

        const response = await api.delete(
            `/api/admin/users/${id}`
        );

        return response.data;
    },

    getAllTasks: async () => {

        const response = await api.get(
            "/api/admin/tasks"
        );

        return response.data;
    }

};

export default adminService;