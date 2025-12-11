import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { DemographicsForm } from '@/components/test/demographics-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function DemographicsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 bg-background/50">
        <div className="mx-auto flex min-h-[calc(100vh-8rem)] max-w-2xl flex-col items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
          <Card className="w-full">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-bold">A Little About You</CardTitle>
              <CardDescription>
                This anonymous information helps us personalize your insights.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <DemographicsForm />
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
