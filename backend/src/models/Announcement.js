const mongoose = require('mongoose');

const announcementSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Please provide an announcement title'],
            trim: true,
            maxlength: [200, 'Title cannot be more than 200 characters'],
        },
        content: {
            type: String,
            required: [true, 'Please provide announcement content'],
        },
        semester: {
            type: String,
            required: [true, 'Please specify the semester'],
            enum: ['Fall 2025', 'Spring 2026', 'Summer 2026', 'Fall 2026'],
        },
        priority: {
            type: String,
            enum: ['low', 'medium', 'high'],
            default: 'medium',
        },
        author: {
            type: String,
            required: [true, 'Please provide author name'],
            default: 'Admin',
        },
        isActive: {
            type: Boolean,
            default: true,
        },
        publishedDate: {
            type: Date,
            default: Date.now,
        },
    },
    {
        timestamps: true,
    }
);

// Index for faster queries
announcementSchema.index({ semester: 1, publishedDate: -1 });

module.exports = mongoose.model('Announcement', announcementSchema);
