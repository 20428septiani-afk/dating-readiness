'use server';

/**
 * @fileOverview AI-enhanced scoring for the Dating Readiness Test.
 *
 * This file defines a Genkit flow that scores the Dating Readiness Test, using AI to weigh critical responses more heavily for a more accurate assessment.
 *
 * - aiEnhancedScoring - A function that scores the test based on user answers.
 * - AiEnhancedScoringInput - The input type for the aiEnhancedScoring function.
 * - AiEnhancedScoringOutput - The return type for the aiEnhancedScoring function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiEnhancedScoringInputSchema = z.object({
  answers: z.record(z.string(), z.string()).describe('A record of question IDs to user answers.'),
});
export type AiEnhancedScoringInput = z.infer<typeof AiEnhancedScoringInputSchema>;

const AiEnhancedScoringOutputSchema = z.object({
  score: z.number().describe('The overall dating readiness score.'),
  insights: z.string().describe('Personalized insights based on the test results.'),
});
export type AiEnhancedScoringOutput = z.infer<typeof AiEnhancedScoringOutputSchema>;

export async function aiEnhancedScoring(input: AiEnhancedScoringInput): Promise<AiEnhancedScoringOutput> {
  return aiEnhancedScoringFlow(input);
}

const questionImportanceTool = ai.defineTool({
  name: 'getQuestionImportance',
  description: 'Determines the importance of a question in assessing dating readiness.',
  inputSchema: z.object({
    question: z.string().describe('The text of the question.'),
    answer: z.string().describe('The user provided answer to the question')
  }),
  outputSchema: z.number().describe('A numerical value representing the importance of the question, from 1 (not important) to 10 (very important).'),
},
async (input) => {
    // Dummy implementation for demonstration purposes.
    //In real life use an LLM to determine question importance based on the content of the question.
    console.log('questionImportanceTool called with', input.question, input.answer);
    return 5; 
  }
);

const scoringPrompt = ai.definePrompt({
  name: 'scoringPrompt',
  input: {schema: AiEnhancedScoringInputSchema},
  output: {schema: AiEnhancedScoringOutputSchema},
  tools: [questionImportanceTool],
  prompt: `You are an expert in relationship psychology and are scoring a dating readiness test.

Weigh each answer based on the question's importance and the user's response.
Use the getQuestionImportance tool to determine question importance, and factor that into the scoring.

Here are the user's answers:
{{#each (keys answers)}}
Question: {{this}}
Answer: {{lookup ../answers this}}
{{/each}}

Provide an overall score and personalized insights.

Output in JSON format:
Score: (The overall dating readiness score, on a scale of 0 to 100.)
Insights: (Personalized recommendations and insights based on the test results.)`,
});

const aiEnhancedScoringFlow = ai.defineFlow(
  {
    name: 'aiEnhancedScoringFlow',
    inputSchema: AiEnhancedScoringInputSchema,
    outputSchema: AiEnhancedScoringOutputSchema,
  },
  async input => {
    const {output} = await scoringPrompt(input);
    return output!;
  }
);
