import 'dotenv/config'; // Loads env vars before any other imports
import express from 'express';
import cors from 'cors';

// Import shared core configurations and middlewares
import connectDB from './shared/config/dbConfig.js';
import { errorHandler, notFound } from './shared/middleware/errorHandler.js';

// Import feature domains
import authRoute from './features/auth/auth.routes.js';
import contactRoute from './features/contacts/contacts.routes.js'; 

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Routes
app.use('/api/auth', authRoute);
app.use('/api/contacts', contactRoute); 

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Error handling middleware
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});