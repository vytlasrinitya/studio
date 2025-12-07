'use server';

import { aiExpertQASynthesis } from '@/ai/flows/ai-expert-qa-synthesis';

type FormState = {
  answer: string;
  error: string | null;
};

export async function getAIAnswer(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const question = formData.get('question') as string;

  if (!question || question.trim().length < 10) {
    return { answer: '', error: 'Please enter a meaningful question (at least 10 characters).' };
  }

  try {
    const answer = await aiExpertQASynthesis(question);
    return { answer, error: null };
  } catch (e) {
    console.error(e);
    return {
      answer: '',
      error: 'Failed to get an answer from the AI. Please try again later.',
    };
  }
}
