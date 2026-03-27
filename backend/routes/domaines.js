import express from 'express';
import { addDomaine, getAllDomaines } from '../controllers/domaineController.js';

const router = express.Router();

// Routes
router.post('/', addDomaine);
router.get('/', getAllDomaines);

export default router;