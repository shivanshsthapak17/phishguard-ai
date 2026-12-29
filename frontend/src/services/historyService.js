import api from "../api/axios";

export const getHistory = () => api.get("/history/");
