const rawUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const SOCKET_URL = rawUrl.replace(/\/+$/, "");
export const API_BASE_URL = `${SOCKET_URL}/api`;
