// Implemented AI-powered image-based diagnosis flow for farmers to identify crop issues.
'use server';
/**
 * @fileOverview AI-powered image-based diagnosis for crop issues.
 *
 * - aiCropDiagnosis - A function that handles the image-based crop diagnosis process.
 * - AICropDiagnosisInput - The input type for the aiCropDiagnosis function.
 * - AICropDiagnosisOutput - The return type for the aiCropDiagnosis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AICropDiagnosisInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a crop, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AICropDiagnosisInput = z.infer<typeof AICropDiagnosisInputSchema>;

const AICropDiagnosisOutputSchema = z.object({
  diagnosis: z.string().describe('The AI-powered preliminary diagnosis of the crop issue.'),
});
export type AICropDiagnosisOutput = z.infer<typeof AICropDiagnosisOutputSchema>;

export async function aiCropDiagnosis(input: AICropDiagnosisInput): Promise<AICropDiagnosisOutput> {
  return aiCropDiagnosisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiCropDiagnosisPrompt',
  input: {schema: AICropDiagnosisInputSchema},
  output: {schema: AICropDiagnosisOutputSchema},
  prompt: `You are an expert agricultural specialist. A farmer has provided a photo of a crop. Provide a preliminary diagnosis of any potential issues, diseases, or pests that may be affecting the crop.\n\nCrop Photo: {{media url=photoDataUri}}`,
});

const aiCropDiagnosisFlow = ai.defineFlow(
  {
    name: 'aiCropDiagnosisFlow',
    inputSchema: AICropDiagnosisInputSchema,
    outputSchema: AICropDiagnosisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
