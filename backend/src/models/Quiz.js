const mongoose = require('mongoose');

const quizSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Please provide a quiz title'],
            trim: true,
            maxlength: [200, 'Title cannot be more than 200 characters'],
        },
        description: {
            type: String,
            required: [true, 'Please provide quiz description'],
        },
        subject: {
            type: String,
            required: [true, 'Please specify the subject'],
            trim: true,
        },
        semester: {
            type: String,
            required: [true, 'Please specify the semester'],
            enum: ['Fall 2025', 'Spring 2026', 'Summer 2026', 'Fall 2026'],
        },
        totalMarks: {
            type: Number,
            required: [true, 'Please specify total marks'],
            min: [1, 'Total marks must be at least 1'],
        },
        duration: {
            type: Number,
            required: [true, 'Please specify duration in minutes'],
            min: [1, 'Duration must be at least 1 minute'],
        },
        dueDate: {
            type: Date,
            required: [true, 'Please specify due date'],
        },
        status: {
            type: String,
            enum: ['upcoming', 'active', 'completed'],
            default: 'upcoming',
        },
        isActive: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    }
);

// Index for faster queries
quizSchema.index({ semester: 1, dueDate: 1 });

// Virtual to check if quiz is overdue
quizSchema.virtual('isOverdue').get(function () {
    return this.dueDate < new Date() && this.status !== 'completed';
});

module.exports = mongoose.model('Quiz', quizSchema);
