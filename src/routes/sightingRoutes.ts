import { Router } from 'express';
import * as sightingController from '../controllers/sightingController.js';
import { upload } from '../middlewares/upload.js';
import { validate } from '../middlewares/validate.js';
import { createSightingSchema } from '../validators/sightingValidators.js';

const router = Router();

router.post('/', upload.single('photo'), validate(createSightingSchema), sightingController.create);

export default router;
