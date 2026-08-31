import api from "./api";

const taskService = {

    getAllTasks: async () => {
        const response = await api.get(
            "/api/tasks/all"
        );

        return response.data;
    },

    getPendingTasks: async () => {
        const response = await api.get(
            "/api/tasks/pending"
        );

        return response.data;
    },

    getAvailableCouriers: async () => {
        const response = await api.get(
            "/api/tasks/available-couriers"
        );

        return response.data;
    },

    createTask: async (taskData) => {
        const response = await api.post(
            "/api/tasks/create",
            taskData
        );

        return response.data;
    },

    assignTask: async (taskId, courierId) => {
        const response = await api.put(
            `/api/tasks/${taskId}/assign`,
            {
                courierId: Number(courierId)
            }
        );

        return response.data;
    },

    updateTaskStatus: async (taskId, status) => {
        const response = await api.put(
            `/api/tasks/${taskId}/status`,
            null,
            {
                params: {
                    status
                }
            }
        );

        return response.data;
    },

    getTaskById: async (taskId) => {
        const response = await api.get(
            `/api/tasks/${taskId}`
        );

        return response.data;
    }

};

export default taskService;