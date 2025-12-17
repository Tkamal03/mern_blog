import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8000/api", // backend API
    withCredentials: true, // Important: send HttpOnly cookies automatically
});

// Request Interceptor
api.interceptors.request.use(
    (config) => {
        return config;
    },
    (error) => Promise.reject(error)
);

// Response Interceptor
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            console.warn("❌Unauthorized! Redirecting to login...");
            // You can auto-logout or redirect
            // window.location.href = "/";
        }
        return Promise.reject(error);
    }
);

export default api;
