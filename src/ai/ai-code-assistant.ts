// A Genkit flow for assisting players with coding challenges using AI.
'use server';

/**
 * @fileOverview An AI assistant for providing hints and solutions to coding challenges.
 *
 * - getCodeAssistantResponse - A function that handles the AI code assistant process.
 * - CodeAssistantInput - The input type for the getCodeAssistantResponse function.
 * - CodeAssistantOutput - The return type for the getCodeAssistantResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CodeAssistantInputSchema = z.object({
  challengeDescription: z.string().describe('The description of the coding challenge.'),
  playerCode: z.string().describe('The player\u2019s current code attempt.'),
  playerQuestion: z.string().describe('The player\u2019s specific question or issue.'),
});
export type CodeAssistantInput = z.infer<typeof CodeAssistantInputSchema>;

const CodeAssistantOutputSchema = z.object({
  hint: z.string().describe('A helpful hint to guide the player.'),
  possibleSolution: z.string().describe('A possible solution to the coding challenge.'),
  explanation: z.string().describe('An explanation of the solution.'),
});
export type CodeAssistantOutput = z.infer<typeof CodeAssistantOutputSchema>;

export async function getCodeAssistantResponse(input: CodeAssistantInput): Promise<CodeAssistantOutput> {
  return codeAssistantFlow(input);
}

const codeAssistantPrompt = ai.definePrompt({
  name: 'codeAssistantPrompt',
  input: {schema: CodeAssistantInputSchema},
  output: {schema: CodeAssistantOutputSchema},
  prompt: `You are an expert programming tutor assisting a student with a coding challenge.

Challenge Description: {{{challengeDescription}}}

Player's Code: {{{playerCode}}}

Player's Question: {{{playerQuestion}}}

Provide a helpful hint, a possible solution, and an explanation of the solution.`,
});

const codeAssistantFlow = ai.defineFlow(
  {
    name: 'codeAssistantFlow',
    inputSchema: CodeAssistantInputSchema,
    outputSchema: CodeAssistantOutputSchema,
  },
  async input => {
    const {output} = await codeAssistantPrompt(input);
    return output!;
  }
);
