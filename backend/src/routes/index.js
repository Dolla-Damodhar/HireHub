import { Router } from 'express';
import adminRoutes from './adminRoutes.js';
import authRoutes from './authRoutes.js';
import healthRoutes from './healthRoutes.js';
import jobRoutes from './jobRoutes.js';
import ownerRoutes from './ownerRoutes.js';
import workerRoutes from './workerRoutes.js';

const router = Router();

router.use(healthRoutes);
router.use(authRoutes);
router.use(adminRoutes);
router.use(jobRoutes);
router.use(ownerRoutes);
router.use(workerRoutes);

export default router;
