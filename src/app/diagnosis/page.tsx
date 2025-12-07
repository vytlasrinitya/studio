'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import Image from 'next/image';
import { Upload, Loader, ScanLine, Leaf, AlertCircle } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

type DiagnosisState = 'idle' | 'uploading' | 'analyzing' | 'done';
type DiagnosisResult = {
  condition: string;
  confidence: number;
  suggestions: string[];
};

const mockResult: DiagnosisResult = {
  condition: 'Early Blight (Alternaria solani)',
  confidence: 92,
  suggestions: [
    'Remove and destroy infected leaves immediately.',
    'Ensure proper air circulation around plants.',
    'Apply a copper-based fungicide as a preventive measure.',
    'Practice crop rotation and avoid planting tomatoes or potatoes in the same spot for at least two years.',
  ],
};

export default function DiagnosisPage() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [state, setState] = useState<DiagnosisState>('idle');
  const [result, setResult] = useState<DiagnosisResult | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setState('idle');
      setResult(null);
    }
  };

  const handleDiagnose = () => {
    if (!file) return;
    setState('uploading');
    // Simulate upload and analysis
    setTimeout(() => {
      setState('analyzing');
      setTimeout(() => {
        setResult(mockResult);
        setState('done');
      }, 2000);
    }, 1500);
  };

  return (
    <div className="container mx-auto max-w-4xl p-4 pt-6 md:p-8">
       <div className="flex flex-col items-center text-center">
        <ScanLine className="size-12 text-primary" />
        <h1 className="font-headline mt-4 text-4xl font-bold">Image Diagnosis</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Upload an image of a plant leaf or affected area. Our AI will provide a preliminary diagnosis and suggest next steps.
        </p>
      </div>

      <Card className="mt-8">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Upload Crop Image</CardTitle>
          <CardDescription>For best results, use a clear, well-lit photo of the affected area.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input type="file" accept="image/*" onChange={handleFileChange} />
          {preview && (
            <div className="relative aspect-video w-full overflow-hidden rounded-md border">
              <Image src={preview} alt="Crop preview" layout="fill" objectFit="contain" />
            </div>
          )}
          <Button onClick={handleDiagnose} disabled={!file || state !== 'idle'}>
            <Leaf className="mr-2 h-4 w-4" />
            Diagnose
          </Button>
        </CardContent>
      </Card>

      {(state === 'uploading' || state === 'analyzing') && (
        <Card className="mt-6">
          <CardContent className="pt-6 flex items-center justify-center flex-col gap-4">
            <Loader className="h-8 w-8 animate-spin text-primary" />
            <p className="font-semibold">{state === 'uploading' ? 'Uploading Image...' : 'Analyzing...'}</p>
            <Progress value={state === 'uploading' ? 33 : 66} className="w-full" />
          </CardContent>
        </Card>
      )}

      {state === 'done' && result && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Diagnosis Result</CardTitle>
            <Alert className="mt-2">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Disclaimer</AlertTitle>
                <AlertDescription>This is a preliminary diagnosis. Always consult with a qualified agronomist for confirmation.</AlertDescription>
            </Alert>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold">Suspected Condition:</h3>
              <p className="text-lg text-destructive">{result.condition}</p>
            </div>
            <div>
              <h3 className="font-semibold">Confidence Level:</h3>
              <div className="flex items-center gap-2">
                <Progress value={result.confidence} className="w-1/2" />
                <span>{result.confidence}%</span>
              </div>
            </div>
            <div>
              <h3 className="font-semibold">Suggested Actions:</h3>
              <ul className="list-disc space-y-1 pl-5">
                {result.suggestions.map((suggestion, i) => (
                  <li key={i}>{suggestion}</li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
