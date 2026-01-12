const Announcement = require('../models/Announcement');

// @desc    Get all announcements
// @route   GET /api/announcements
// @access  Public
exports.getAllAnnouncements = async (req, res) => {
    try {
        const { semester, priority } = req.query;
        const filter = { isActive: true };

        if (semester) {
            filter.semester = semester;
        }

        if (priority) {
            filter.priority = priority;
        }

        const announcements = await Announcement.find(filter).sort({
            publishedDate: -1,
        });

        res.status(200).json({
            success: true,
            count: announcements.length,
            data: announcements,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error',
            error: error.message,
        });
    }
};

// @desc    Get single announcement
// @route   GET /api/announcements/:id
// @access  Public
exports.getAnnouncementById = async (req, res) => {
    try {
        const announcement = await Announcement.findById(req.params.id);

        if (!announcement) {
            return res.status(404).json({
                success: false,
                message: 'Announcement not found',
            });
        }

        res.status(200).json({
            success: true,
            data: announcement,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error',
            error: error.message,
        });
    }
};

// @desc    Create new announcement
// @route   POST /api/announcements
// @access  Public
exports.createAnnouncement = async (req, res) => {
    try {
        const announcement = await Announcement.create(req.body);

        res.status(201).json({
            success: true,
            data: announcement,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Failed to create announcement',
            error: error.message,
        });
    }
};

// @desc    Update announcement
// @route   PUT /api/announcements/:id
// @access  Public
exports.updateAnnouncement = async (req, res) => {
    try {
        const announcement = await Announcement.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true,
            }
        );

        if (!announcement) {
            return res.status(404).json({
                success: false,
                message: 'Announcement not found',
            });
        }

        res.status(200).json({
            success: true,
            data: announcement,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Failed to update announcement',
            error: error.message,
        });
    }
};

// @desc    Delete announcement
// @route   DELETE /api/announcements/:id
// @access  Public
exports.deleteAnnouncement = async (req, res) => {
    try {
        const announcement = await Announcement.findByIdAndDelete(req.params.id);

        if (!announcement) {
            return res.status(404).json({
                success: false,
                message: 'Announcement not found',
            });
        }

        res.status(200).json({
            success: true,
            message: 'Announcement deleted successfully',
            data: {},
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error',
            error: error.message,
        });
    }
};
