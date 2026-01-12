import React, { useEffect } from 'react';
import {
    Box,
    Card,
    CardContent,
    Typography,
    Chip,
    CircularProgress,
    Alert,
    Avatar,
    Paper,
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchAnnouncements } from '../../store/slices/announcementSlice';

const AnnouncementList: React.FC = () => {
    const { t } = useTranslation();
    const dispatch = useAppDispatch();
    const { announcements, loading, error } = useAppSelector(
        (state) => state.announcements
    );

    useEffect(() => {
        dispatch(fetchAnnouncements('Spring 2026'));
    }, [dispatch]);

    const getPriorityColor = (
        priority: string
    ): 'error' | 'warning' | 'info' => {
        switch (priority) {
            case 'high':
                return 'error';
            case 'medium':
                return 'warning';
            case 'low':
                return 'info';
            default:
                return 'info';
        }
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    const getInitials = (name: string) => {
        return name
            .split(' ')
            .map((n) => n[0])
            .join('')
            .toUpperCase()
            .substring(0, 2);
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
            {/* Header Section */}
            <Paper
                sx={{
                    p: 4,
                    mb: 3,
                    background: 'linear-gradient(135deg, #3FBFBF 0%, #2C5F6F 100%)',
                    color: 'white',
                    borderRadius: 2,
                    position: 'relative',
                    overflow: 'hidden',
                }}
            >
                <Box sx={{ position: 'relative', zIndex: 1 }}>
                    <Typography variant="h3" fontWeight="bold" gutterBottom>
                        EXAMS TIME
                    </Typography>
                    <Typography variant="body1" sx={{ mb: 2, opacity: 0.9 }}>
                        Here we are, Are you ready to fight? Don't worry, we prepared some tips to
                        be ready for your exams.
                    </Typography>
                    <Typography variant="caption" sx={{ fontStyle: 'italic', opacity: 0.8 }}>
                        "Nothing happens until something moves" - Albert Einstein
                    </Typography>
                </Box>
                {/* Decorative elements */}
                <Box
                    sx={{
                        position: 'absolute',
                        right: -20,
                        top: -20,
                        width: 200,
                        height: 200,
                        borderRadius: '50%',
                        bgcolor: 'rgba(255, 255, 255, 0.1)',
                    }}
                />
            </Paper>

            {/* Announcements Section */}
            <Typography variant="h5" fontWeight="600" mb={2}>
                {t('announcements.title')}
            </Typography>

            {announcements.length === 0 ? (
                <Alert severity="info">{t('announcements.noData')}</Alert>
            ) : (
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {announcements.map((announcement) => (
                        <Card
                            key={announcement._id}
                            sx={{
                                transition: 'transform 0.2s, box-shadow 0.2s',
                                '&:hover': {
                                    transform: 'translateX(4px)',
                                    boxShadow: 3,
                                },
                                borderLeft: `4px solid ${announcement.priority === 'high'
                                    ? '#f44336'
                                    : announcement.priority === 'medium'
                                        ? '#ff9800'
                                        : '#2196f3'
                                    }`,
                            }}
                        >
                            <CardContent>
                                <Box display="flex" gap={2}>
                                    {/* Avatar */}
                                    <Avatar
                                        sx={{
                                            bgcolor: 'secondary.main',
                                            width: 48,
                                            height: 48,
                                        }}
                                    >
                                        {getInitials(announcement.author)}
                                    </Avatar>

                                    {/* Content */}
                                    <Box sx={{ flexGrow: 1 }}>
                                        <Box
                                            display="flex"
                                            justifyContent="space-between"
                                            alignItems="flex-start"
                                            mb={1}
                                        >
                                            <Box>
                                                <Typography variant="h6" fontWeight="600">
                                                    {announcement.author}
                                                </Typography>
                                                <Typography variant="caption" color="text.secondary">
                                                    {announcement.semester}
                                                </Typography>
                                            </Box>
                                            <Chip
                                                label={t(`announcements.${announcement.priority}`)}
                                                color={getPriorityColor(announcement.priority)}
                                                size="small"
                                            />
                                        </Box>

                                        <Typography
                                            variant="subtitle1"
                                            fontWeight="500"
                                            gutterBottom
                                            color="primary"
                                        >
                                            {announcement.title}
                                        </Typography>

                                        <Typography variant="body2" color="text.secondary" paragraph>
                                            {announcement.content}
                                        </Typography>

                                        <Typography variant="caption" color="text.secondary">
                                            {formatDate(announcement.publishedDate)}
                                        </Typography>
                                    </Box>
                                </Box>
                            </CardContent>
                        </Card>
                    ))}
                </Box>
            )}
        </Box>
    );
};

export default AnnouncementList;
