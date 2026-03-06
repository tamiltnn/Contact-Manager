import express from 'express';
import { registerUser, loginUser, getMe } from './auth.controller.js';
import authentication from '../../shared/middleware/authMiddleware.js';
import validate from '../../shared/middleware/validationMiddleware.js';
import { registerValidation, loginValidation } from './auth.validator.js';

const router = express.Router();

router.post('/register', registerValidation, validate, registerUser);
router.post('/login', loginValidation, validate, loginUser);
router.get('/me', authentication, getMe);

export default router;