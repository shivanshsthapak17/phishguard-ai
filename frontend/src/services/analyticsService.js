import api from "../api/axios";

export const getSummary = () => api.get("/analytics/summary");
export const getRecentScans = () => api.get("/analytics/recent");
