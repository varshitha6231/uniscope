'use server';
/**
 * @fileOverview This file implements a Genkit flow for predicting college eligibility.
 *
 * - predictCollegeEligibility - A function that predicts a student's likelihood of acceptance to various colleges.
 * - PredictCollegeEligibilityInput - The input type for the predictCollegeEligibility function.
 * - PredictCollegeEligibilityOutput - The return type for the predictCollegeEligibility function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictCollegeEligibilityInputSchema = z.object({
  gpa: z.number().describe('The student\'s Grade Point Average (GPA) on a 4.0 scale.'),
  testScores: z
    .string()
    .describe('Standardized test scores (e.g., "SAT 1400", "ACT 30").'),
  extracurriculars: z
    .string()
    .describe('A description of the student\'s extracurricular activities and achievements.'),
  targetColleges: z
    .array(z.string())
    .describe('A list of colleges the student is interested in applying to.'),
});
export type PredictCollegeEligibilityInput = z.infer<typeof PredictCollegeEligibilityInputSchema>;

const PredictCollegeEligibilityOutputSchema = z.object({
  collegePredictions: z.array(
    z.object({
      collegeName: z.string().describe('The name of the college.'),
      likelihood: z.enum(['High', 'Medium', 'Low', 'Very Low']).describe('The predicted likelihood of acceptance.'),
      reasoning: z.string().describe('A brief explanation for the predicted likelihood.'),
    })
  ).describe('A list of predicted acceptance likelihoods for each target college.'),
  overallSummary: z.string().describe('An overall summary of the student\'s profile and general eligibility trends.'),
});
export type PredictCollegeEligibilityOutput = z.infer<typeof PredictCollegeEligibilityOutputSchema>;

export async function predictCollegeEligibility(
  input: PredictCollegeEligibilityInput
): Promise<PredictCollegeEligibilityOutput> {
  return predictCollegeEligibilityFlow(input);
}

const predictCollegeEligibilityPrompt = ai.definePrompt({
  name: 'predictCollegeEligibilityPrompt',
  input: {schema: PredictCollegeEligibilityInputSchema},
  output: {schema: PredictCollegeEligibilityOutputSchema},
  prompt: `You are an expert college admissions predictor AI. Your task is to evaluate a student's academic profile and predict their likelihood of acceptance to specified target colleges based on historical admission trends.

Student Academic Profile:
GPA: {{{gpa}}}
Test Scores: {{{testScores}}}
Extracurriculars: {{{extracurriculars}}}

Target Colleges:
{{#each targetColleges}}- {{{this}}}
{{/each}}

Analyze the provided academic profile against general admission trends for the listed colleges. For each college, provide a predicted likelihood of acceptance (High, Medium, Low, Very Low) and a brief reasoning for your prediction.

Finally, provide an overall summary of the student's profile and general eligibility trends across these types of institutions.

Ensure your output strictly adheres to the JSON schema provided.
`,
});

const predictCollegeEligibilityFlow = ai.defineFlow(
  {
    name: 'predictCollegeEligibilityFlow',
    inputSchema: PredictCollegeEligibilityInputSchema,
    outputSchema: PredictCollegeEligibilityOutputSchema,
  },
  async (input) => {
    const {output} = await predictCollegeEligibilityPrompt(input);
    return output!;
  }
);
