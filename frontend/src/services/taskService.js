import api from "./api";

const taskService = {

    // Get all delivery tasks
    getAllTasks: async () => {
        const response = await api.get("/api/tasks/all");
        return response.data;
    },

    // Get pending tasks
    getPendingTasks: async () => {
        const response = await api.get("/api/tasks/pending");
        return response.data;
    },

    // Get available couriers
    getAvailableCouriers: async () => {
        const response = await api.get(
            "/api/tasks/available-couriers"
        );
        return response.data;
    },

    // Create a new delivery task
    createTask: async (taskData) => {
        const response = await api.post(
            "/api/tasks/create",
            taskData
        );
        return response.data;
    },

    // Assign a courier to a task
    assignTask: async (taskId, courierId) => {
        const response = await api.put(
            `/api/tasks/${taskId}/assign`,
            {
                courierId: courierId
            }
        );
        return response.data;
    },

    // Update task status
    updateTaskStatus: async (taskId, status) => {
        const response = await api.put(
            `/api/tasks/${taskId}/status`,
            null,
            {
                params: {
                    status: status
                }
            }
        );
        return response.data;
    },

    // Get a single task
    getTaskById: async (taskId) => {
        const response = await api.get(
            `/api/tasks/${taskId}`
        );
        return response.data;
    }

};

export default taskService;