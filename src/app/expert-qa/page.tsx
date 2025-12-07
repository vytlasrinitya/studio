'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { getAIAnswer } from './actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { BrainCircuit, Loader, Terminal } from 'lucide-react';

const initialState = {
  answer: '',
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending}>
      {pending && <Loader className="mr-2 h-4 w-4 animate-spin" />}
      Get AI Answer
    </Button>
  );
}

export default function ExpertQAPage() {
  const [state, formAction] = useActionState(getAIAnswer, initialState);

  return (
    <div className="container mx-auto max-w-3xl p-4 pt-6 md:p-8">
      <div className="flex flex-col items-center text-center">
        <BrainCircuit className="size-12 text-primary" />
        <h1 className="font-headline mt-4 text-4xl font-bold">Expert Q&A</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Have a question about farming? Ask our AI expert, powered by Google's Gemini model. Get synthesized answers based on a vast knowledge base.
        </p>
      </div>

      <Card className="mt-8">
        <form action={formAction}>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Ask a question</CardTitle>
            <CardDescription>
              For example: "What are the best cover crops for improving soil nitrogen levels in a temperate climate?"
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              name="question"
              placeholder="Type your question here..."
              required
              rows={5}
            />
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>

      {state.error && (
        <Alert variant="destructive" className="mt-6">
          <Terminal className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{state.error}</AlertDescription>
        </Alert>
      )}

      {state.answer && (
         <Card className="mt-6">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">AI Generated Answer</CardTitle>
          </CardHeader>
          <CardContent className="prose prose-sm max-w-none">
            <p className="text-base text-foreground/90 whitespace-pre-wrap">{state.answer}</p>
          </CardContent>
         </Card>
      )}
    </div>
  );
}
