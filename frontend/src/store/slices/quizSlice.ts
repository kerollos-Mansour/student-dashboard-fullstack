import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { quizAPI } from '../../services/api';

export interface Quiz {
    _id: string;
    title: string;
    description: string;
    subject: string;
    semester: string;
    totalMarks: number;
    duration: number;
    dueDate: string;
    status: 'upcoming' | 'active' | 'completed';
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}

interface QuizState {
    quizzes: Quiz[];
    loading: boolean;
    error: string | null;
}

const initialState: QuizState = {
    quizzes: [],
    loading: false,
    error: null,
};

export const fetchQuizzes = createAsyncThunk(
    'quizzes/fetchAll',
    async (semester?: string) => {
        const response = await quizAPI.getAll(semester);
        return response.data.data;
    }
);

export const createQuiz = createAsyncThunk(
    'quizzes/create',
    async (quiz: Partial<Quiz>) => {
        const response = await quizAPI.create(quiz);
        return response.data.data;
    }
);

export const updateQuiz = createAsyncThunk(
    'quizzes/update',
    async ({ id, data }: { id: string; data: Partial<Quiz> }) => {
        const response = await quizAPI.update(id, data);
        return response.data.data;
    }
);

export const deleteQuiz = createAsyncThunk(
    'quizzes/delete',
    async (id: string) => {
        await quizAPI.delete(id);
        return id;
    }
);

const quizSlice = createSlice({
    name: 'quizzes',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            // Fetch quizzes
            .addCase(fetchQuizzes.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchQuizzes.fulfilled, (state, action) => {
                state.loading = false;
                state.quizzes = action.payload;
            })
            .addCase(fetchQuizzes.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch quizzes';
            })
            // Create quiz
            .addCase(createQuiz.fulfilled, (state, action) => {
                state.quizzes.push(action.payload);
            })
            // Update quiz
            .addCase(updateQuiz.fulfilled, (state, action) => {
                const index = state.quizzes.findIndex((q) => q._id === action.payload._id);
                if (index !== -1) {
                    state.quizzes[index] = action.payload;
                }
            })
            // Delete quiz
            .addCase(deleteQuiz.fulfilled, (state, action) => {
                state.quizzes = state.quizzes.filter((q) => q._id !== action.payload);
            });
    },
});

export default quizSlice.reducer;
