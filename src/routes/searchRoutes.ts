import { Router } from 'express';
import * as searchController from '../controllers/searchController.js';
import { validate } from '../middlewares/validate.js';
import { searchSchema } from '../validators/searchValidators.js';

const router = Router();

router.post('/', validate(searchSchema), searchController.search);

export default router;
