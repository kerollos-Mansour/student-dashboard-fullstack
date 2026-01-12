import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Announcement API
export const announcementAPI = {
    getAll: (semester?: string) => {
        const params = semester ? { semester } : {};
        return api.get('/announcements', { params });
    },
    getById: (id: string) => api.get(`/announcements/${id}`),
    create: (data: any) => api.post('/announcements', data),
    update: (id: string, data: any) => api.put(`/announcements/${id}`, data),
    delete: (id: string) => api.delete(`/announcements/${id}`),
};

// Quiz API
export const quizAPI = {
    getAll: (semester?: string) => {
        const params = semester ? { semester } : {};
        return api.get('/quizzes', { params });
    },
    getById: (id: string) => api.get(`/quizzes/${id}`),
    create: (data: any) => api.post('/quizzes', data),
    update: (id: string, data: any) => api.put(`/quizzes/${id}`, data),
    delete: (id: string) => api.delete(`/quizzes/${id}`),
};

export default api;
