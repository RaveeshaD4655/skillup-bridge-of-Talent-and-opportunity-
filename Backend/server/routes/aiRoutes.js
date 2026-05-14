import express from 'express';
import { analyzeCareer, analyzeWellbeing, analyzeSkillGap, chatAssistant } from '../controllers/aiController.js';

const router = express.Router();

router.post('/career-prediction', analyzeCareer);
router.post('/wellbeing-sentiment', analyzeWellbeing);
router.post('/skill-gap', analyzeSkillGap);
router.post('/chat', chatAssistant);

export default router;
