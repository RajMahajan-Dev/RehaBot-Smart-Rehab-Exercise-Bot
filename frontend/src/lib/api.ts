// API Configuration
// Default: same-origin /api, served by the Vercel functions in frontend/api.
// Set VITE_API_URL only for local development against the Express backend.
export const API_BASE_URL = import.meta.env.DEV ? import.meta.env.VITE_API_URL || '' : '';

export const API_ENDPOINTS = {
  generate: `${API_BASE_URL}/api/generate`,
  save: `${API_BASE_URL}/api/save`,
  load: (id: string) => `${API_BASE_URL}/api/load/${id}`,
  routines: `${API_BASE_URL}/api/routines`,
  delete: (id: string) => `${API_BASE_URL}/api/delete/${id}`,
  health: `${API_BASE_URL}/api/health`,
};
