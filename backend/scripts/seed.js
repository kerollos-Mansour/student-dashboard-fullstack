require('dotenv').config();
const mongoose = require('mongoose');
const Announcement = require('../src/models/Announcement');
const Quiz = require('../src/models/Quiz');

const announcements = [
    {
        title: 'Welcome to Spring 2026 Semester',
        content:
            'Welcome back students! We are excited to start the Spring 2026 semester. Please review your course schedules and ensure all registration is complete.',
        semester: 'Spring 2026',
        priority: 'high',
        author: 'Dean of Students',
        publishedDate: new Date('2026-01-05'),
    },
    {
        title: 'Library Hours Extended',
        content:
            'The university library will now be open until 11 PM on weekdays to support your studies. Weekend hours remain 9 AM to 6 PM.',
        semester: 'Spring 2026',
        priority: 'medium',
        author: 'Library Administration',
        publishedDate: new Date('2026-01-08'),
    },
    {
        title: 'Career Fair - February 15th',
        content:
            'Join us for the Spring Career Fair on February 15th in the Student Center. Over 50 companies will be recruiting for internships and full-time positions.',
        semester: 'Spring 2026',
        priority: 'high',
        author: 'Career Services',
        publishedDate: new Date('2026-01-10'),
    },
    {
        title: 'Midterm Exam Schedule Released',
        content:
            'The midterm examination schedule has been posted. Please check your student portal for specific dates and times. Exams begin March 1st.',
        semester: 'Spring 2026',
        priority: 'high',
        author: 'Registrar Office',
        publishedDate: new Date('2026-01-12'),
    },
    {
        title: 'Campus Maintenance Notice',
        content:
            'Building A will undergo routine maintenance this weekend. Classes will not be affected, but access may be limited on Saturday.',
        semester: 'Spring 2026',
        priority: 'low',
        author: 'Facilities Management',
        publishedDate: new Date('2026-01-11'),
    },
];

const quizzes = [
    {
        title: 'Introduction to Programming - Quiz 1',
        description:
            'This quiz covers basic programming concepts including variables, data types, and control structures.',
        subject: 'Computer Science',
        semester: 'Spring 2026',
        totalMarks: 20,
        duration: 30,
        dueDate: new Date('2026-01-20'),
        status: 'active',
    },
    {
        title: 'Calculus I - Derivatives Quiz',
        description:
            'Test your understanding of derivatives, limits, and basic differentiation rules.',
        subject: 'Mathematics',
        semester: 'Spring 2026',
        totalMarks: 25,
        duration: 45,
        dueDate: new Date('2026-01-22'),
        status: 'active',
    },
    {
        title: 'World History - Chapter 3 Quiz',
        description:
            'Quiz covering the Industrial Revolution and its impact on modern society.',
        subject: 'History',
        semester: 'Spring 2026',
        totalMarks: 15,
        duration: 20,
        dueDate: new Date('2026-01-25'),
        status: 'upcoming',
    },
    {
        title: 'Chemistry - Periodic Table Quiz',
        description:
            'Assessment on periodic table trends, element properties, and chemical bonding.',
        subject: 'Chemistry',
        semester: 'Spring 2026',
        totalMarks: 30,
        duration: 40,
        dueDate: new Date('2026-01-28'),
        status: 'upcoming',
    },
    {
        title: 'English Literature - Poetry Analysis',
        description:
            'Analyze and interpret selected poems from the Romantic period.',
        subject: 'English',
        semester: 'Spring 2026',
        totalMarks: 20,
        duration: 35,
        dueDate: new Date('2026-02-01'),
        status: 'upcoming',
    },
    {
        title: 'Data Structures - Arrays and Lists',
        description:
            'Quiz on array operations, linked lists, and time complexity analysis.',
        subject: 'Computer Science',
        semester: 'Spring 2026',
        totalMarks: 25,
        duration: 40,
        dueDate: new Date('2026-02-05'),
        status: 'upcoming',
    },
];

const seedDatabase = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });

        console.log('MongoDB Connected...');

        // Clear existing data
        await Announcement.deleteMany();
        await Quiz.deleteMany();
        console.log('Existing data cleared...');

        // Insert sample data
        await Announcement.insertMany(announcements);
        console.log(`${announcements.length} announcements inserted...`);

        await Quiz.insertMany(quizzes);
        console.log(`${quizzes.length} quizzes inserted...`);

        console.log('Database seeded successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();
