'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTestStore } from '@/hooks/use-test-store';
import { getPersonalizedInsights } from '@/app/actions';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Sparkles, Terminal } from 'lucide-react';

export default function ResultsPage() {
  const router = useRouter();
  const { demographics, answers, resetTest } = useTestStore();
  const [insights, setInsights] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!demographics || !answers || Object.keys(answers).length === 0) {
      router.replace('/demographics');
      return;
    }

    const fetchInsights = async () => {
      setIsLoading(true);
      setError(null);
      const result = await getPersonalizedInsights(demographics, answers);
      if (result.success) {
        setInsights(result.insights || '');
      } else {
        setError(result.error || 'An unknown error occurred.');
      }
      setIsLoading(false);
    };

    fetchInsights();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleRetakeTest = () => {
    resetTest();
    router.push('/demographics');
  };
  
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 bg-background/50">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-3xl font-black">
                <Sparkles className="h-8 w-8 text-primary" />
                Your Dating Readiness Analysis
              </CardTitle>
              <CardDescription>
                Here are your personalized insights based on your test answers.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Skeleton className="h-6 w-1/3" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                  </div>
                  <div className="space-y-2">
                    <Skeleton className="h-6 w-1/2" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-4/5" />
                  </div>
                  <div className="space-y-2">
                    <Skeleton className="h-6 w-1/4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-2/3" />
                  </div>
                </div>
              )}
              {error && (
                <Alert variant="destructive">
                  <Terminal className="h-4 w-4" />
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              {insights && (
                <div>
                  <p className="whitespace-pre-wrap font-sans leading-relaxed text-foreground">
                    {insights}
                  </p>
                </div>
              )}
              
              <div className="mt-8 border-t pt-6">
                <Button onClick={handleRetakeTest} className="w-full sm:w-auto">
                  Take the Test Again
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
