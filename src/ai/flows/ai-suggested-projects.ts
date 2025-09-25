// This is a server-side file.
'use server';

/**
 * @fileOverview An AI agent that suggests projects to users based on their skills and interests.
 *
 * - suggestProjects - A function that suggests projects to users.
 * - SuggestProjectsInput - The input type for the suggestProjects function.
 * - SuggestProjectsOutput - The return type for the suggestProjects function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestProjectsInputSchema = z.object({
  userSkills: z
    .array(z.string())
    .describe('A list of the user skills e.g. React, Firebase, Typescript.'),
  userInterests: z
    .array(z.string())
    .describe('A list of the user interests e.g. AI, Machine Learning, Web Development.'),
  projectDescriptions: z
    .array(z.string())
    .describe('A list of project descriptions.'),
});
export type SuggestProjectsInput = z.infer<typeof SuggestProjectsInputSchema>;

const SuggestProjectsOutputSchema = z.object({
  suggestedProjects: z
    .array(z.string())
    .describe('A list of suggested projects based on user skills and interests.'),
});
export type SuggestProjectsOutput = z.infer<typeof SuggestProjectsOutputSchema>;

export async function suggestProjects(input: SuggestProjectsInput): Promise<SuggestProjectsOutput> {
  return suggestProjectsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestProjectsPrompt',
  input: {schema: SuggestProjectsInputSchema},
  output: {schema: SuggestProjectsOutputSchema},
  prompt: `You are an AI assistant that suggests projects to users based on their skills and interests.

  Given the following user skills: {{userSkills}}
  Given the following user interests: {{userInterests}}
  Given the following project descriptions: {{projectDescriptions}}

  Suggest projects that match the user's skills and interests.
  Return a list of suggested projects.`,
});

const suggestProjectsFlow = ai.defineFlow(
  {
    name: 'suggestProjectsFlow',
    inputSchema: SuggestProjectsInputSchema,
    outputSchema: SuggestProjectsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
