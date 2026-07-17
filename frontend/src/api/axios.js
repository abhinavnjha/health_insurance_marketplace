import axios from "axios";

// In production (Vercel), set VITE_API_BASE_URL in the frontend project's
// Environment Variables to your deployed backend URL, e.g.
//   VITE_API_BASE_URL=https://your-backend.vercel.app/api
// Locally, it falls back to the Django dev server.
const API_BASE =
    import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api";

const api = axios.create({ baseURL: API_BASE });

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("access");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

// Auto-refresh expired access token once, then retry the request
api.interceptors.response.use(
    (res) => res,
    async(error) => {
        const original = error.config;
        if (error.response && error.response.status === 401 && !original._retry) {
            original._retry = true;
            const refresh = localStorage.getItem("refresh");
            if (refresh) {
                try {
                    const { data } = await axios.post(`${API_BASE}/auth/login/refresh/`, { refresh });
                    localStorage.setItem("access", data.access);
                    original.headers.Authorization = `Bearer ${data.access}`;
                    return api(original);
                } catch (e) {
                    localStorage.clear();
                    window.location.href = "/login";
                }
            }
        }
        return Promise.reject(error);
    }
);

export default api;
export { API_BASE };