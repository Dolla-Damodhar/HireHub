import { Router } from 'express';
import {
  getActiveJob,
  getWorkerHistory,
  getWorkerNotifications,
  markWorkerNotificationRead,
  rejectWorkerNotification
} from '../controllers/workerController.js';

const router = Router();

router.get('/worker/notifications/:workerId', getWorkerNotifications);
router.post('/worker/notifications/read', markWorkerNotificationRead);
router.post('/worker/notifications/reject', rejectWorkerNotification);
router.get('/worker/active-job/:workerId', getActiveJob);
router.get('/worker/history/:workerId', getWorkerHistory);

export default router;
