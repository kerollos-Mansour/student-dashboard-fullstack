import React from 'react';
import { Box, Container, Typography, Button, Paper } from '@mui/material';
import { School as SchoolIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAppDispatch } from '../store/hooks';
import { login } from '../store/slices/authSlice';

const Home: React.FC = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const dispatch = useAppDispatch();

    const handleLogin = () => {
        dispatch(login());
        navigate('/dashboard/announcements');
    };

    return (
        <Box
            sx={{
                minHeight: '100vh',
                background: 'linear-gradient(135deg, #2C5F6F 0%, #3FBFBF 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                p: 2,
            }}
        >
            <Container maxWidth="md">
                <Paper
                    elevation={10}
                    sx={{
                        p: { xs: 4, md: 6 },
                        borderRadius: 4,
                        textAlign: 'center',
                        background: 'rgba(255, 255, 255, 0.95)',
                        backdropFilter: 'blur(10px)',
                    }}
                >
                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent: 'center',
                            mb: 3,
                        }}
                    >
                        <SchoolIcon
                            sx={{
                                fontSize: 80,
                                color: 'primary.main',
                            }}
                        />
                    </Box>

                    <Typography
                        variant="h2"
                        component="h1"
                        gutterBottom
                        sx={{
                            fontWeight: 'bold',
                            background: 'linear-gradient(135deg, #2C5F6F 0%, #3FBFBF 100%)',
                            backgroundClip: 'text',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            mb: 2,
                        }}
                    >
                        {t('home.title')}
                    </Typography>

                    <Typography
                        variant="h5"
                        color="text.secondary"
                        gutterBottom
                        sx={{ mb: 3 }}
                    >
                        {t('home.subtitle')}
                    </Typography>

                    <Typography
                        variant="body1"
                        color="text.secondary"
                        paragraph
                        sx={{ mb: 4, maxWidth: 600, mx: 'auto' }}
                    >
                        {t('home.description')}
                    </Typography>

                    <Button
                        variant="contained"
                        size="large"
                        onClick={handleLogin}
                        sx={{
                            px: 6,
                            py: 2,
                            fontSize: '1.1rem',
                            borderRadius: 3,
                            textTransform: 'none',
                            background: 'linear-gradient(135deg, #2C5F6F 0%, #3FBFBF 100%)',
                            '&:hover': {
                                background: 'linear-gradient(135deg, #3FBFBF 0%, #2C5F6F 100%)',
                                transform: 'translateY(-2px)',
                                boxShadow: 6,
                            },
                            transition: 'all 0.3s ease',
                        }}
                    >
                        {t('home.login')}
                    </Button>
                </Paper>
            </Container>
        </Box>
    );
};

export default Home;
