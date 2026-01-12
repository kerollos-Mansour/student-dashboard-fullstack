# Backend README

## Setup Instructions

1. **Install Dependencies**
```bash
npm install
```

2. **Configure Environment Variables**

Create a `.env` file in the backend directory with the following content:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/student-dashboard
NODE_ENV=development
```

**Note:** Make sure MongoDB is running on your system before starting the server.

3. **Seed the Database**

Run the seed script to populate the database with sample data:

```bash
npm run seed
```

4. **Start the Server**

For development:
```bash
npm run dev
```

For production:
```bash
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Health Check
- `GET /api/health` - Check server status

### Announcements
- `GET /api/announcements` - Get all announcements (optional query: `?semester=Spring 2026`)
- `GET /api/announcements/:id` - Get announcement by ID
- `POST /api/announcements` - Create new announcement
- `PUT /api/announcements/:id` - Update announcement
- `DELETE /api/announcements/:id` - Delete announcement

### Quizzes
- `GET /api/quizzes` - Get all quizzes (optional query: `?semester=Spring 2026`)
- `GET /api/quizzes/:id` - Get quiz by ID
- `POST /api/quizzes` - Create new quiz
- `PUT /api/quizzes/:id` - Update quiz
- `DELETE /api/quizzes/:id` - Delete quiz

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.js          # MongoDB connection
│   ├── controllers/
│   │   ├── announcementController.js
│   │   └── quizController.js
│   ├── models/
│   │   ├── Announcement.js      # Mongoose schema
│   │   └── Quiz.js              # Mongoose schema
│   ├── routes/
│   │   ├── announcementRoutes.js
│   │   └── quizRoutes.js
│   ├── middleware/
│   │   └── errorHandler.js      # Error handling middleware
│   └── app.js                   # Express app configuration
├── scripts/
│   └── seed.js                  # Database seed script
├── .env                         # Environment variables
├── .env.example                 # Environment template
├── package.json
└── server.js                    # Server entry point
```

## Testing

The backend follows MVC architecture with:
- **Models**: Mongoose schemas with validation
- **Controllers**: Business logic for CRUD operations
- **Routes**: RESTful API endpoints
- **Middleware**: Error handling and request processing

## Notes

- All responses follow a consistent format with `success`, `data`, and optional `error` fields
- Proper error handling for all edge cases
- MongoDB indexes for optimized queries
- Environment-based configuration
