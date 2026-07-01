import { Router } from 'express';
import authRoutes from './authRoutes.js';
import reportRoutes from './reportRoutes.js';
import sightingRoutes from './sightingRoutes.js';
import alertRoutes from './alertRoutes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/reports', reportRoutes);
router.use('/sightings', sightingRoutes);
router.use('/alerts', alertRoutes);

export default router;
