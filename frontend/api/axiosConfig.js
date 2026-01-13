import axios from "axios";

// Tự động nhận diện URL dựa trên môi trường
const baseURL = import.meta.env.VITE_BACKEND_URL || "http://localhost:4001";

const api = axios.create({
  baseURL: baseURL,
  withCredentials: true, // Luôn gửi cookie kèm theo
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
