'use server';
/**
 * @fileOverview An AI agent that suggests colleges categorized as 'dream', 'moderate', and 'safe' based on student's exam rank, category, and state quota, leveraging historical cutoff data.
 *
 * - suggestCollegesByRank - A function that handles the college suggestion process.
 * - SuggestCollegesByRankInput - The input type for the suggestCollegesByRank function.
 * - SuggestCollegesByRankOutput - The return type for the suggestCollegesByRank function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CollegeRecommendationSchema = z.object({
  name: z.string().describe('The name of the college.'),
  reasoning:
    z.string().describe(
      "A brief explanation of why this college is recommended, based on the student's profile and historical data."
    ),
});

const SuggestCollegesByRankInputSchema = z.object({
  examRank: z.number().describe("The student's exam rank."),
  category:
    z.string().describe(
      "The student's admission category (e.g., 'General', 'OBC', 'SC', 'ST')."
    ),
  stateQuota:
    z.string().describe(
      "The student's state quota (e.g., 'Andhra Pradesh', 'Tamil Nadu', or 'None' if not applicable)."
    ),
});
export type SuggestCollegesByRankInput = z.infer<
  typeof SuggestCollegesByRankInputSchema
>;

const SuggestCollegesByRankOutputSchema = z.object({
  dreamColleges:
    z.array(CollegeRecommendationSchema).describe(
      "A list of 'dream' colleges where admission is highly competitive but aspirational, based on the student's rank, category, and state quota."
    ),
  moderateColleges:
    z.array(CollegeRecommendationSchema).describe(
      "A list of 'moderate' colleges where admission is reasonably likely, based on the student's rank, category, and state quota."
    ),
  safeColleges:
    z.array(CollegeRecommendationSchema).describe(
      "A list of 'safe' colleges where admission is highly probable, based on the student's rank, category, and state quota."
    ),
});
export type SuggestCollegesByRankOutput = z.infer<
  typeof SuggestCollegesByRankOutputSchema
>;

export async function suggestCollegesByRank(
  input: SuggestCollegesByRankInput
): Promise<SuggestCollegesByRankOutput> {
  return suggestCollegesByRankFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestCollegesByRankPrompt',
  input: {schema: SuggestCollegesByRankInputSchema},
  output: {schema: SuggestCollegesByRankOutputSchema},
  prompt: `You are an expert college admissions counselor specializing in strategic application planning. Your task is to analyze a student's academic profile and suggest colleges categorized into 'dream', 'moderate', and 'safe' based on their exam rank, admission category, and state quota.\n\nUse historical admission cutoff data to inform your recommendations. For each college, provide its name and a concise reasoning for its categorization.\n\nDefinition of categories:\n- Dream Colleges: Institutions where the student's rank is significantly higher (less competitive) than previous years' cutoff for their category/quota, making admission highly competitive but an aspirational target.\n- Moderate Colleges: Institutions where the student's rank is close to the previous years' cutoff for their category/quota, indicating a reasonable chance of admission.\n- Safe Colleges: Institutions where the student's rank is significantly lower (more competitive) than previous years' cutoff for their category/quota, making admission highly probable.\n\nStudent Profile:\nExam Rank: {{{examRank}}}\nAdmission Category: {{{category}}}\nState Quota: {{{stateQuota}}}\n\nProvide your recommendations in a structured JSON format as described by the output schema.`,
});

const suggestCollegesByRankFlow = ai.defineFlow(
  {
    name: 'suggestCollegesByRankFlow',
    inputSchema: SuggestCollegesByRankInputSchema,
    outputSchema: SuggestCollegesByRankOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
