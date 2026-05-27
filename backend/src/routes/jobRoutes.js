import { Router } from 'express';
import {
  acceptJob,
  createJob,
  payWorker,
  updateJobStatus
} from '../controllers/jobController.js';

const router = Router();

router.post('/jobs/create', createJob);
router.post('/jobs/pay', payWorker);
router.post('/jobs/accept', acceptJob);
router.post('/jobs/update-status', updateJobStatus);

export default router;
