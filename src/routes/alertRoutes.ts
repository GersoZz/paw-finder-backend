import { Router } from 'express';
import * as alertController from '../controllers/alertController.js';
import { authenticate } from '../middlewares/authenticate.js';
import { validate } from '../middlewares/validate.js';
import { markViewedSchema } from '../validators/alertValidators.js';

const router = Router();

router.get('/', authenticate, alertController.list);
router.post('/:reportId/view', authenticate, validate(markViewedSchema), alertController.markViewed);

export default router;
