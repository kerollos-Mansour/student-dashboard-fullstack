import React, { useEffect } from 'react';
import {
    Box,
    Card,
    CardContent,
    Typography,
    Chip,
    CircularProgress,
    Alert,
    Button,
} from '@mui/material';
import { Quiz as QuizIcon, Timer as TimerIcon } from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchQuizzes } from '../../store/slices/quizSlice';

const QuizList: React.FC = () => {
    const { t } = useTranslation();
    const dispatch = useAppDispatch();
    const { quizzes, loading, error } = useAppSelector((state) => state.quizzes);

    useEffect(() => {
        dispatch(fetchQuizzes('Spring 2026'));
    }, [dispatch]);

    const getStatusColor = (
        status: string
    ): 'default' | 'success' | 'warning' => {
        switch (status) {
            case 'active':
                return 'success';
            case 'upcoming':
                return 'warning';
            case 'completed':
                return 'default';
            default:
                return 'default';
        }
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        });
    };

    const formatTime = (dateString: string) => {
        return new Date(dateString).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
                <CircularProgress />
            </Box>
        );
    }

    if (error) {
        return (
            <Alert severity="error" sx={{ mt: 2 }}>
                {error}
            </Alert>
        );
    }

    return (
        <Box>
            <Box display="flex" alignItems="center" mb={3}>
                <QuizIcon sx={{ fontSize: 40, mr: 2, color: 'primary.main' }} />
                <Typography variant="h4" component="h1" fontWeight="bold">
                    {t('quizzes.title')}
                </Typography>
            </Box>

            {/* What's Due Section */}
            <Typography variant="h6" fontWeight="600" mb={2} color="text.secondary">
                What's due
            </Typography>

            {quizzes.length === 0 ? (
                <Alert severity="info">{t('quizzes.noData')}</Alert>
            ) : (
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
                        gap: 3,
                    }}
                >
                    {quizzes.map((quiz) => (
                        <Card
                            key={quiz._id}
                            sx={{
                                height: '100%',
                                transition: 'transform 0.2s, box-shadow 0.2s',
                                border: '1px solid',
                                borderColor: 'divider',
                                '&:hover': {
                                    transform: 'translateY(-4px)',
                                    boxShadow: 4,
                                    borderColor: 'secondary.main',
                                },
                            }}
                        >
                            <CardContent>
                                {/* Header with icon and status */}
                                <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
                                    <Box
                                        sx={{
                                            bgcolor: 'secondary.light',
                                            p: 1.5,
                                            borderRadius: 2,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                        }}
                                    >
                                        <TimerIcon sx={{ color: 'secondary.main', fontSize: 28 }} />
                                    </Box>
                                    <Chip
                                        label={t(`quizzes.${quiz.status}`)}
                                        color={getStatusColor(quiz.status)}
                                        size="small"
                                    />
                                </Box>

                                {/* Quiz Title */}
                                <Typography variant="h6" fontWeight="600" gutterBottom>
                                    {quiz.title}
                                </Typography>

                                {/* Course and Topic */}
                                <Typography variant="body2" color="text.secondary" gutterBottom>
                                    <strong>Course:</strong> {quiz.subject}
                                </Typography>
                                <Typography variant="body2" color="text.secondary" gutterBottom>
                                    <strong>Topic:</strong> {quiz.description.substring(0, 50)}...
                                </Typography>

                                {/* Due Date */}
                                <Box
                                    sx={{
                                        mt: 2,
                                        pt: 2,
                                        borderTop: '1px solid',
                                        borderColor: 'divider',
                                    }}
                                >
                                    <Typography variant="caption" color="text.secondary">
                                        Due to
                                    </Typography>
                                    <Typography variant="body2" fontWeight="600" color="primary">
                                        {formatDate(quiz.dueDate)} - {formatTime(quiz.dueDate)}
                                    </Typography>
                                </Box>

                                {/* Action Button */}
                                <Button
                                    fullWidth
                                    variant="outlined"
                                    sx={{
                                        mt: 2,
                                        borderRadius: 2,
                                        textTransform: 'none',
                                        borderColor: 'secondary.main',
                                        color: 'secondary.main',
                                        '&:hover': {
                                            borderColor: 'secondary.dark',
                                            bgcolor: 'secondary.light',
                                        },
                                    }}
                                >
                                    {quiz.status === 'active' ? 'Start Quiz' : 'View Details'}
                                </Button>

                                {/* Additional Info */}
                                <Box display="flex" justifyContent="space-between" mt={2}>
                                    <Typography variant="caption" color="text.secondary">
                                        {quiz.totalMarks} marks
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                        {quiz.duration} minutes
                                    </Typography>
                                </Box>
                            </CardContent>
                        </Card>
                    ))}
                </Box>
            )}
        </Box>
    );
};

export default QuizList;
