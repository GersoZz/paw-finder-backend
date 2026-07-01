import { Router } from 'express';
import authRoutes from './authRoutes.js';
import reportRoutes from './reportRoutes.js';
import sightingRoutes from './sightingRoutes.js';
import alertRoutes from './alertRoutes.js';
import searchRoutes from './searchRoutes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/reports', reportRoutes);
router.use('/sightings', sightingRoutes);
router.use('/alerts', alertRoutes);
router.use('/search', searchRoutes);

export default router;
