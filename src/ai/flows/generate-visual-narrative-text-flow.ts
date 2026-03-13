'use server';
/**
 * @fileOverview An AI agent for generating evocative and cinematic text descriptions and narrative snippets for visual pieces.
 *
 * - generateVisualNarrativeText - A function that handles the text generation process.
 * - GenerateVisualNarrativeTextInput - The input type for the generateVisualNarrativeText function.
 * - GenerateVisualNarrativeTextOutput - The return type for the generateVisualNarrativeText function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateVisualNarrativeTextInputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      "An image, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  themeOrKeywords: z
    .string()
    .optional()
    .describe(
      'Optional theme or keywords to guide the text generation, influencing the mood, style, or specific elements to focus on.'
    ),
});
export type GenerateVisualNarrativeTextInput = z.infer<
  typeof GenerateVisualNarrativeTextInputSchema
>;

const GenerateVisualNarrativeTextOutputSchema = z.object({
  description: z
    .string()
    .describe(
      'An evocative and cinematically-toned main text description for the visual piece.'
    ),
  narrativeSnippets: z
    .array(z.string())
    .describe(
      'An array of short, compelling narrative snippets that enhance the storytelling for the visual piece.'
    ),
});
export type GenerateVisualNarrativeTextOutput = z.infer<
  typeof GenerateVisualNarrativeTextOutputSchema
>;

export async function generateVisualNarrativeText(
  input: GenerateVisualNarrativeTextInput
): Promise<GenerateVisualNarrativeTextOutput> {
  return generateVisualNarrativeTextFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateVisualNarrativeTextPrompt',
  input: { schema: GenerateVisualNarrativeTextInputSchema },
  output: { schema: GenerateVisualNarrativeTextOutputSchema },
  prompt: `You are a highly skilled creative writer, specializing in crafting evocative, cinematic, and compelling text descriptions and narrative snippets for high-end visual portfolios. Your goal is to enhance the visual piece with a consistent, elegant, and dramatic tone.

Analyze the provided image and generate:
1. A main description (a few sentences to a paragraph) that captures the essence, mood, and cinematic quality of the visual.
2. Several short, impactful narrative snippets (1-2 sentences each) that could be used as captions, subheadings, or accompanying text, driving a deeper story.

Focus on elegance, impact, and a sophisticated, minimal style that complements a premium aesthetic.

{{#if themeOrKeywords}}
Consider the following theme or keywords to guide your writing: "{{{themeOrKeywords}}}"
{{/if}}

Image: {{media url=imageDataUri}}
`,
});

const generateVisualNarrativeTextFlow = ai.defineFlow(
  {
    name: 'generateVisualNarrativeTextFlow',
    inputSchema: GenerateVisualNarrativeTextInputSchema,
    outputSchema: GenerateVisualNarrativeTextOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
