import Link from 'next/link';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ListChecks } from 'lucide-react';

export default function InstructionsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 bg-background/50">
        <div className="mx-auto flex min-h-[calc(100vh-8rem)] max-w-2xl flex-col items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
          <Card className="w-full">
            <CardHeader className="items-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                <ListChecks className="h-8 w-8" />
              </div>
              <CardTitle className="mt-4 text-2xl font-bold">Test Instructions</CardTitle>
              <CardDescription>
                Please read the following instructions carefully.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-center">
              <p className="text-foreground/80">
                The test consists of a series of statements. For each statement, please indicate how much you agree or disagree.
              </p>
              <p className="text-foreground/80">
                Answer honestly based on your true feelings and experiences. There are no right or wrong answers.
              </p>
              <p className="text-foreground/80">
                Your responses are completely anonymous and will be used to generate your personalized relationship insights.
              </p>
              <div className="pt-4">
                <Link href="/questionnaire">
                  <Button size="lg" className="w-full sm:w-auto">Start Questionnaire</Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
