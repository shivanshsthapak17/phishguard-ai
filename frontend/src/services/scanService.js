import api from "../api/axios";

export const scanText = (text) => api.post("/scan/text", { text });
export const scanEmail = (subject, body) => api.post("/scan/email", { subject, body });
export const scanURL = (url) => api.post("/scan/url", { url });
