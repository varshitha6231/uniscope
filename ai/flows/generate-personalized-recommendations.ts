'use server';
/**
 * @fileOverview A personalized recommendation AI agent.
 *
 * - generatePersonalizedRecommendations - A function that handles the personalized university and course recommendation process.
 * - GeneratePersonalizedRecommendationsInput - The input type for the generatePersonalizedRecommendations function.
 * - GeneratePersonalizedRecommendationsOutput - The return type for the generatePersonalizedRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedRecommendationsInputSchema = z.object({
  careerAspirations: z
    .string()
    .describe(
      'A detailed description of the student\u0027s career aspirations and long-term professional goals.'
    ),
  financialPreferences: z
    .string()
    .describe(
      'A detailed description of the student\u0027s financial preferences, including budget, scholarship needs, and preferred tuition range.'
    ),
});
export type GeneratePersonalizedRecommendationsInput = z.infer<
  typeof GeneratePersonalizedRecommendationsInputSchema
>;

const GeneratePersonalizedRecommendationsOutputSchema = z.object({
  universityRecommendations: z
    .array(z.string())
    .describe('A list of recommended universities that align with the student\u0027s goals.'),
  courseRecommendations: z
    .array(z.string())
    .describe('A list of recommended courses or programs within the recommended universities.'),
});
export type GeneratePersonalizedRecommendationsOutput = z.infer<
  typeof GeneratePersonalizedRecommendationsOutputSchema
>;

export async function generatePersonalizedRecommendations(
  input: GeneratePersonalizedRecommendationsInput
): Promise<GeneratePersonalizedRecommendationsOutput> {
  return generatePersonalizedRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedRecommendationsPrompt',
  input: {schema: GeneratePersonalizedRecommendationsInputSchema},
  output: {schema: GeneratePersonalizedRecommendationsOutputSchema},
  prompt: `You are an AI assistant specialized in providing personalized university and course recommendations.

Based on the student's career aspirations and financial preferences, recommend suitable universities and courses.
Provide a list of university recommendations and a list of course recommendations.

Career Aspirations: {{{careerAspirations}}}
Financial Preferences: {{{financialPreferences}}}`,
});

const generatePersonalizedRecommendationsFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedRecommendationsFlow',
    inputSchema: GeneratePersonalizedRecommendationsInputSchema,
    outputSchema: GeneratePersonalizedRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
