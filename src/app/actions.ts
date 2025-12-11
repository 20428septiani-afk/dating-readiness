'use server';

import { generateInsights } from '@/ai/flows/personalized-relationship-insights';

type Demographics = Record<string, string>;
type TestResults = Record<string, number>;

export async function getPersonalizedInsights(demographics: Demographics, testResults: TestResults) {
  try {
    const result = await generateInsights({ demographics, testResults });
    return { success: true, insights: result.insights };
  } catch (error) {
    console.error("Error generating insights:", error);
    return { success: false, error: "Failed to generate insights. Please try again." };
  }
}
