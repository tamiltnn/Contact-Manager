import express from 'express';
import {
  getContacts,
  getContactById,
  createContact,
  updateContact,
  deleteContact,
  searchContacts,
} from './contacts.controller.js';
import authentication from '../../shared/middleware/authMiddleware.js';
import validate from '../../shared/middleware/validationMiddleware.js';
import { contactValidation, updateContactValidation } from './contacts.validator.js';

const router = express.Router();

router.get('/search', authentication, searchContacts);
router.route('/')
  .get(authentication, getContacts)
  .post(authentication, contactValidation, validate, createContact);

router.route('/:id')
  .get(authentication, getContactById)
  .put(authentication, updateContactValidation, validate, updateContact)
  .delete(authentication, deleteContact);

export default router;