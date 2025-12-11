import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { QuestionnaireClient } from '@/components/test/questionnaire-client';

export default function QuestionnairePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 bg-background/50">
        <div className="mx-auto flex min-h-[calc(100vh-8rem)] max-w-3xl flex-col items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
          <QuestionnaireClient />
        </div>
      </main>
      <Footer />
    </div>
  );
}
