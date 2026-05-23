import { config } from 'dotenv';
config();

import '@/ai/flows/generate-personalized-recommendations.ts';
import '@/ai/flows/answer-admission-queries.ts';
import '@/ai/flows/predict-college-eligibility.ts';
import '@/ai/flows/suggest-colleges-by-rank.ts';