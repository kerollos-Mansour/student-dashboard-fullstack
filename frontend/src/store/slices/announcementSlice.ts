import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { announcementAPI } from '../../services/api';

export interface Announcement {
    _id: string;
    title: string;
    content: string;
    semester: string;
    priority: 'low' | 'medium' | 'high';
    author: string;
    isActive: boolean;
    publishedDate: string;
    createdAt: string;
    updatedAt: string;
}

interface AnnouncementState {
    announcements: Announcement[];
    loading: boolean;
    error: string | null;
}

const initialState: AnnouncementState = {
    announcements: [],
    loading: false,
    error: null,
};

export const fetchAnnouncements = createAsyncThunk(
    'announcements/fetchAll',
    async (semester?: string) => {
        const response = await announcementAPI.getAll(semester);
        return response.data.data; // response.data is axios response, .data is our API data
    }
);

export const createAnnouncement = createAsyncThunk(
    'announcements/create',
    async (announcement: Partial<Announcement>) => {
        const response = await announcementAPI.create(announcement);
        return response.data.data;
    }
);

export const updateAnnouncement = createAsyncThunk(
    'announcements/update',
    async ({ id, data }: { id: string; data: Partial<Announcement> }) => {
        const response = await announcementAPI.update(id, data);
        return response.data.data;
    }
);

export const deleteAnnouncement = createAsyncThunk(
    'announcements/delete',
    async (id: string) => {
        await announcementAPI.delete(id);
        return id;
    }
);

const announcementSlice = createSlice({
    name: 'announcements',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            // Fetch announcements
            .addCase(fetchAnnouncements.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchAnnouncements.fulfilled, (state, action) => {
                state.loading = false;
                state.announcements = action.payload;
            })
            .addCase(fetchAnnouncements.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch announcements';
            })
            // Create announcement
            .addCase(createAnnouncement.fulfilled, (state, action) => {
                state.announcements.unshift(action.payload);
            })
            // Update announcement
            .addCase(updateAnnouncement.fulfilled, (state, action) => {
                const index = state.announcements.findIndex(
                    (a) => a._id === action.payload._id
                );
                if (index !== -1) {
                    state.announcements[index] = action.payload;
                }
            })
            // Delete announcement
            .addCase(deleteAnnouncement.fulfilled, (state, action) => {
                state.announcements = state.announcements.filter(
                    (a) => a._id !== action.payload
                );
            });
    },
});

export default announcementSlice.reducer;
