'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating personalized relationship insights and recommendations based on user's test results.
 *
 * - generateInsights - A function that generates personalized insights based on user test results.
 * - InsightsInput - The input type for the generateInsights function.
 * - InsightsOutput - The return type for the generateInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InsightsInputSchema = z.object({
  testResults: z.record(z.string(), z.number()).describe('The test results provided by the user.'),
  demographics: z.record(z.string(), z.string()).optional().describe('Optional demographic information about the user.'),
});
export type InsightsInput = z.infer<typeof InsightsInputSchema>;

const InsightsOutputSchema = z.object({
  insights: z.string().describe('Personalized relationship insights and recommendations.'),
});
export type InsightsOutput = z.infer<typeof InsightsOutputSchema>;

export async function generateInsights(input: InsightsInput): Promise<InsightsOutput> {
  return personalizedRelationshipInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedRelationshipInsightsPrompt',
  input: {schema: InsightsInputSchema},
  output: {schema: InsightsOutputSchema},
  prompt: `You are an AI relationship coach. You are provided with the results of a dating readiness test, and optionally, some demographic information about the user.

  Based on this information, provide personalized insights and recommendations to help the user understand their relationship patterns and improve their dating readiness.

  The test results are as follows:
  {{#each testResults}}
  {{@key}}: {{@value}}
  {{/each}}

  {{#if demographics}}
  The user demographics are as follows:
  {{#each demographics}}
  {{@key}}: {{{this}}}
  {{/each}}
  {{/if}}

  Provide your insights and recommendations in a concise and actionable manner.
  `,
});

const personalizedRelationshipInsightsFlow = ai.defineFlow(
  {
    name: 'personalizedRelationshipInsightsFlow',
    inputSchema: InsightsInputSchema,
    outputSchema: InsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
