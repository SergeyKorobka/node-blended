import { Router } from 'express';
import {
  loginUserValidation,
  registerUserValidation,
} from '../validations/authValidations.js';
import {
  loginUser,
  logoutUser,
  refreshUserSession,
  registerUser,
} from '../controllers/authController.js';

const router = Router();

router.post('/auth/register', registerUserValidation, registerUser);
router.post('/auth/login', loginUserValidation, loginUser);
router.post('/auth/logout', logoutUser);
router.post('/auth/refresh', refreshUserSession);

export default router;
