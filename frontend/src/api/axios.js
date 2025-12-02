import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Report API endpoints
export const reportAPI = {
  // Create a new report
  createReport: (data) => api.post("/reports", data),

  // Get all reports
  getAllReports: () => api.get("/reports"),

  // Get a single report by ID
  getReportById: (id) => api.get(`/reports/${id}`),

  // Update a report by ID
  updateReport: (id, data) => api.put(`/reports/${id}`, data),

  // Delete a report by ID
  deleteReport: (id) => api.delete(`/reports/${id}`),
};

export default api;
