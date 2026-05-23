'use server';
/**
 * @fileOverview An AI chatbot assistant for answering college admission queries.
 *
 * - answerAdmissionQueries - A function that handles student admission queries.
 * - AnswerAdmissionQueriesInput - The input type for the answerAdmissionQueries function.
 * - AnswerAdmissionQueriesOutput - The return type for the answerAdmissionQueries function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerAdmissionQueriesInputSchema = z.object({
  question: z.string().describe('The student\'s question about college admissions or application processes.'),
});
export type AnswerAdmissionQueriesInput = z.infer<typeof AnswerAdmissionQueriesInputSchema>;

const AnswerAdmissionQueriesOutputSchema = z.object({
  answer: z.string().describe('The AI\'s real-time, accurate answer to the student\'s question.'),
});
export type AnswerAdmissionQueriesOutput = z.infer<typeof AnswerAdmissionQueriesOutputSchema>;

export async function answerAdmissionQueries(input: AnswerAdmissionQueriesInput): Promise<AnswerAdmissionQueriesOutput> {
  return answerAdmissionQueriesFlow(input);
}

const answerAdmissionQueriesPrompt = ai.definePrompt({
  name: 'answerAdmissionQueriesPrompt',
  input: {schema: AnswerAdmissionQueriesInputSchema},
  output: {schema: AnswerAdmissionQueriesOutputSchema},
  prompt: `You are an AI Chatbot Assistant for UniScope, a college discovery platform. Your goal is to provide real-time, accurate guidance and answers to specific admission queries from students.

Simulate reasoning through an extensive institutional database to answer the student's question. Provide concise and helpful information.

Student's Question: {{{question}}}`,
});

const answerAdmissionQueriesFlow = ai.defineFlow(
  {
    name: 'answerAdmissionQueriesFlow',
    inputSchema: AnswerAdmissionQueriesInputSchema,
    outputSchema: AnswerAdmissionQueriesOutputSchema,
  },
  async input => {
    const {output} = await answerAdmissionQueriesPrompt(input);
    return output!;
  }
);
