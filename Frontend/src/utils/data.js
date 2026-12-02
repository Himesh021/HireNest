const API_BASE_URL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.PROD ? "" : "http://localhost:5001");

export const USER_API_ENDPOINT = `${API_BASE_URL}/api/users`;
export const JOB_API_ENDPOINT = `${API_BASE_URL}/api/job`;
export const APPLICATION_API_ENDPOINT = `${API_BASE_URL}/api/application`;
export const AUTH_API_ENDPOINT = `${API_BASE_URL}/api/auth`;
export const COMPANY_API_ENDPOINT = `${API_BASE_URL}/api/company`;

