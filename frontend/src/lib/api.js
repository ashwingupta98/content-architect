import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API = `${BACKEND_URL}/api`;

export const apiClient = axios.create({
    baseURL: API,
    timeout: 130000,
});

// Brand Profiles
export const listBrandProfiles = () =>
    apiClient.get("/brand-profiles").then((r) => r.data);
export const getBrandProfile = (id) =>
    apiClient.get(`/brand-profiles/${id}`).then((r) => r.data);
export const createBrandProfile = (payload) =>
    apiClient.post("/brand-profiles", payload).then((r) => r.data);
export const updateBrandProfile = (id, payload) =>
    apiClient.put(`/brand-profiles/${id}`, payload).then((r) => r.data);
export const deleteBrandProfile = (id) =>
    apiClient.delete(`/brand-profiles/${id}`).then((r) => r.data);

// Generation
export const generateBlog = (payload) =>
    apiClient.post("/generate/blog", payload).then((r) => r.data);
export const generateEmail = (payload) =>
    apiClient.post("/generate/email-sequence", payload).then((r) => r.data);
export const generateSocial = (payload) =>
    apiClient.post("/generate/social", payload).then((r) => r.data);
export const generateAd = (payload) =>
    apiClient.post("/generate/ad-copy", payload).then((r) => r.data);
export const generateLanding = (payload) =>
    apiClient.post("/generate/landing-page", payload).then((r) => r.data);
export const generateCaseStudy = (payload) =>
    apiClient.post("/generate/case-study", payload).then((r) => r.data);

export const generateByChannel = {
    blog: generateBlog,
    email: generateEmail,
    social: generateSocial,
    ad: generateAd,
    "landing-page": generateLanding,
    "case-study": generateCaseStudy,
};

// Library
export const listContent = (params = {}) =>
    apiClient.get("/content", { params }).then((r) => r.data);
export const getContent = (id) =>
    apiClient.get(`/content/${id}`).then((r) => r.data);
export const updateContent = (id, payload) =>
    apiClient.put(`/content/${id}`, payload).then((r) => r.data);
export const regenerateContent = (id) =>
    apiClient.post(`/content/${id}/regenerate`).then((r) => r.data);
export const deleteContent = (id) =>
    apiClient.delete(`/content/${id}`).then((r) => r.data);

// Stats / Recent
export const getStats = () => apiClient.get("/stats").then((r) => r.data);
export const getRecent = (limit = 8) =>
    apiClient.get("/recent", { params: { limit } }).then((r) => r.data);

// Performance Review
export const analyzePerformance = (payload) =>
    apiClient.post("/analyze/performance", payload).then((r) => r.data);
export const listPerformanceReviews = () =>
    apiClient.get("/performance-reviews").then((r) => r.data);
