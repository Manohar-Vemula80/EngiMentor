const rawUrl = import.meta.env.VITE_API_URL || "https://engimentor-fyqe.onrender.com";

export const SOCKET_URL = rawUrl.replace(/\/+$/, "");
export const API_BASE_URL = `${SOCKET_URL}/api`;
