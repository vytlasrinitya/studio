// use server'

/**
 * @fileOverview This file defines a Genkit flow for synthesizing answers to farming questions using AI.
 *
 * - aiExpertQASynthesis - A function that takes a question as input and returns a synthesized answer.
 * - AIExpertQASynthesisInput - The input type for the aiExpertQASynthesis function.
 * - AIExpertQASynthesisOutput - The return type for the aiExpertQASynthesis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIExpertQASynthesisInputSchema = z.string().describe('The question to be answered.');
export type AIExpertQASynthesisInput = z.infer<typeof AIExpertQASynthesisInputSchema>;

const AIExpertQASynthesisOutputSchema = z.string().describe('The synthesized answer to the question.');
export type AIExpertQASynthesisOutput = z.infer<typeof AIExpertQASynthesisOutputSchema>;

export async function aiExpertQASynthesis(question: AIExpertQASynthesisInput): Promise<AIExpertQASynthesisOutput> {
  return aiExpertQASynthesisFlow(question);
}

const aiExpertQASynthesisPrompt = ai.definePrompt({
  name: 'aiExpertQASynthesisPrompt',
  input: {schema: AIExpertQASynthesisInputSchema},
  output: {schema: AIExpertQASynthesisOutputSchema},
  prompt: `You are an AI assistant that provides expert advice to farmers.
  Please answer the following question to the best of your ability, synthesizing information from your knowledge base.
  Question: {{{input}}}
  `,
});

const aiExpertQASynthesisFlow = ai.defineFlow(
  {
    name: 'aiExpertQASynthesisFlow',
    inputSchema: AIExpertQASynthesisInputSchema,
    outputSchema: AIExpertQASynthesisOutputSchema,
  },
  async question => {
    const {text} = await aiExpertQASynthesisPrompt(question);
    return text!;
  }
);
