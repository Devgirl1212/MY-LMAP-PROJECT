'use server';
/**
 * @fileOverview This file implements a Genkit flow for AI-driven form content generation.
 * It suggests relevant form themes and placeholder text based on a given visual aesthetic.
 *
 * - aiFormContentGeneration - A function that handles the AI form content generation process.
 * - AiFormContentGenerationInput - The input type for the aiFormContentGeneration function.
 * - AiFormContentGenerationOutput - The return type for the aiFormContentGeneration function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiFormContentGenerationInputSchema = z.object({
  visualAesthetic: z
    .string()
    .describe(
      'A description of the current visual aesthetic of the application (e.g., color scheme, typography, overall mood).' 
    ),
});
export type AiFormContentGenerationInput = z.infer<
  typeof AiFormContentGenerationInputSchema
>;

const AiFormContentGenerationOutputSchema = z.object({
  formTheme: z.string().describe('A suggested theme or title for the form.'),
  placeholderText: z
    .string()
    .describe('Suggested placeholder text for a primary input field in the form.'),
});
export type AiFormContentGenerationOutput = z.infer<
  typeof AiFormContentGenerationOutputSchema
>;

export async function aiFormContentGeneration(
  input: AiFormContentGenerationInput
): Promise<AiFormContentGenerationOutput> {
  return aiFormContentGenerationFlow(input);
}

const aiFormContentGenerationPrompt = ai.definePrompt({
  name: 'aiFormContentGenerationPrompt',
  input: {schema: AiFormContentGenerationInputSchema},
  output: {schema: AiFormContentGenerationOutputSchema},
  prompt: `You are an AI assistant specialized in generating creative and contextually appropriate form content.
Your task is to suggest a relevant form theme (title) and corresponding placeholder text for a primary input field, based on a given visual aesthetic.

Visual Aesthetic: {{{visualAesthetic}}}

Consider the aesthetic carefully to provide suggestions that perfectly match the described style and mood.`, 
});

const aiFormContentGenerationFlow = ai.defineFlow(
  {
    name: 'aiFormContentGenerationFlow',
    inputSchema: AiFormContentGenerationInputSchema,
    outputSchema: AiFormContentGenerationOutputSchema,
  },
  async (input) => {
    const {output} = await aiFormContentGenerationPrompt(input);
    return output!;
  }
);
