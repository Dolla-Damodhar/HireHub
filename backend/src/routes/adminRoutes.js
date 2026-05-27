import { Router } from 'express';
import {
  getAssignedWorkers,
  getUnverifiedUsers,
  rejectUser,
  verifyUser
} from '../controllers/adminController.js';

const router = Router();

router.get('/admin/unverified', getUnverifiedUsers);
router.post('/admin/verify', verifyUser);
router.post('/admin/reject', rejectUser);
router.get('/admin/assigned-workers', getAssignedWorkers);

export default router;
