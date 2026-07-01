import { Router } from 'express';
import * as reportController from '../controllers/reportController.js';
import { authenticate } from '../middlewares/authenticate.js';
import { upload } from '../middlewares/upload.js';
import { validate } from '../middlewares/validate.js';
import { changeStatusSchema, createReportSchema, reportIdSchema } from '../validators/reportValidators.js';

const router = Router();

router.post(
  '/',
  authenticate,
  upload.single('photo'),
  validate(createReportSchema),
  reportController.create,
);

router.get('/', reportController.list);
router.get('/:id', validate(reportIdSchema), reportController.getById);
router.patch(
  '/:id/status',
  authenticate,
  validate(changeStatusSchema),
  reportController.changeStatus,
);

export default router;
