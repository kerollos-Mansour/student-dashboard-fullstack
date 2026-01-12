const Quiz = require('../models/Quiz');

// @desc    Get all quizzes
// @route   GET /api/quizzes
// @access  Public
exports.getAllQuizzes = async (req, res) => {
    try {
        const { semester, subject, status } = req.query;
        const filter = { isActive: true };

        if (semester) {
            filter.semester = semester;
        }

        if (subject) {
            filter.subject = subject;
        }

        if (status) {
            filter.status = status;
        }

        const quizzes = await Quiz.find(filter).sort({ dueDate: 1 });

        res.status(200).json({
            success: true,
            count: quizzes.length,
            data: quizzes,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error',
            error: error.message,
        });
    }
};

// @desc    Get single quiz
// @route   GET /api/quizzes/:id
// @access  Public
exports.getQuizById = async (req, res) => {
    try {
        const quiz = await Quiz.findById(req.params.id);

        if (!quiz) {
            return res.status(404).json({
                success: false,
                message: 'Quiz not found',
            });
        }

        res.status(200).json({
            success: true,
            data: quiz,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error',
            error: error.message,
        });
    }
};

// @desc    Create new quiz
// @route   POST /api/quizzes
// @access  Public
exports.createQuiz = async (req, res) => {
    try {
        const quiz = await Quiz.create(req.body);

        res.status(201).json({
            success: true,
            data: quiz,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Failed to create quiz',
            error: error.message,
        });
    }
};

// @desc    Update quiz
// @route   PUT /api/quizzes/:id
// @access  Public
exports.updateQuiz = async (req, res) => {
    try {
        const quiz = await Quiz.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });

        if (!quiz) {
            return res.status(404).json({
                success: false,
                message: 'Quiz not found',
            });
        }

        res.status(200).json({
            success: true,
            data: quiz,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Failed to update quiz',
            error: error.message,
        });
    }
};

// @desc    Delete quiz
// @route   DELETE /api/quizzes/:id
// @access  Public
exports.deleteQuiz = async (req, res) => {
    try {
        const quiz = await Quiz.findByIdAndDelete(req.params.id);

        if (!quiz) {
            return res.status(404).json({
                success: false,
                message: 'Quiz not found',
            });
        }

        res.status(200).json({
            success: true,
            message: 'Quiz deleted successfully',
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
