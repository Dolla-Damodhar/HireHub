import { Router } from 'express';
import {
  getOwnerJobs,
  getOwnerNotifications,
  markOwnerNotificationRead
} from '../controllers/ownerController.js';

const router = Router();

router.get('/owner/jobs/:ownerId', getOwnerJobs);
router.get('/owner/notifications/:ownerId', getOwnerNotifications);
router.post('/owner/notifications/read', markOwnerNotificationRead);

export default router;
