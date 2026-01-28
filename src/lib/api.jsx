import axiosInstance from "./axiosInstance";
import { saveUserId, clearUserId } from "./storage";

export const API = {
    login: async ({ email, password }) => {
        const { data } = await axiosInstance.post("/auth/login", { email, password });
        if (data?.success && data?.user_id) {
            saveUserId(data.user_id);
        }
        return data;
    },


    signup: async ({ email, password, access_key, user_name }) => {
        const { data } = await axiosInstance.post("/auth/signup", {
            email,
            password,
            access_key,
            user_name,  
        });

        if (data?.success && data?.user_id) {
            saveUserId(data.user_id);
        }

        return data;
    },


    chat: async ({ query }) => {
        const { data } = await axiosInstance.post("/chat", {
            query,
        });
        return data;
    },


    mindMap: async ({ user_id }) => {
        try {
            const res = await axiosInstance.post("/mind_map", { user_id });

            const payload = res?.data;

            if (Array.isArray(payload)) {
                return { success: true, data: payload, message: "" };
            }

            const success = payload?.success !== false;
            const data = Array.isArray(payload?.data) ? payload.data : [];
            const message = payload?.message || "";

            return { success, data, message };
        } catch (err) {
            const status = err?.response?.status;
            const message =
                err?.response?.data?.message ||
                err?.message ||
                "Something went wrong";

            return {
                success: false,
                data: [],
                message: status === 404 ? "mind_map endpoint not found (404)" : message,
                status,
            };
        }
    },



    topPriorities: async ({ user_id }) => {
        try {
            const res = await axiosInstance.post("/top_priorities", { user_id });
            const payload = res?.data || {};

            const success = payload?.success !== false;
            const tasks = Array.isArray(payload?.tasks) ? payload.tasks : [];
            const message = payload?.message || "";

            return { success, tasks, message };
        } catch (err) {
            const status = err?.response?.status;
            const message =
                err?.response?.data?.message ||
                err?.message ||
                "Something went wrong";

            return {
                success: false,
                tasks: [],
                message: status === 404 ? "top_priorities endpoint not found (404)" : message,
                status,
            };
        }
    },


    connectedApps: async ({ user_id }) => {
        try {
            const res = await axiosInstance.request({
                method: "GET",
                url: "/connected_apps",
                params: { user_id },
                data: { user_id },
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json",
                },
            });

            return res.data;
        } catch (err) {
            const status = err?.response?.status ?? null;
            return {
                success: false,
                connected_apps: [],
                message:
                    err?.response?.data?.message || err?.message || "Something went wrong",
                status,
            };
        }
    },



    logout: async () => {
        clearUserId();
        return { success: true };
    },
};
