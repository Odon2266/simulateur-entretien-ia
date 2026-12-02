const rawApiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export const ROOT_API_URL = rawApiUrl.replace(/\/+$/, '').replace(/\/api$/, '');
export const API_BASE_URL = `${ROOT_API_URL}/api`;