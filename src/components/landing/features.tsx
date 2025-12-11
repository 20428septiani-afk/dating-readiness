import { Clock, Brain, Lock } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const features = [
  {
    icon: <Clock className="h-6 w-6" />,
    title: 'Quick & Insightful',
    description: 'Takes less than 5 minutes to complete while providing comprehensive analysis.',
  },
  {
    icon: <Brain className="h-6 w-6" />,
    title: 'Psychology-backed',
    description: 'Based on modern attachment theory and extensive relationship science research.',
  },
  {
    icon: <Lock className="h-6 w-6" />,
    title: '100% Private',
    description: 'Your results are completely anonymous, secure, and for your eyes only.',
  },
];

export function Features() {
  return (
    <section className="bg-background/50 py-16 border-y">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
            Why take this test?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Gain deep insights into your relationship patterns with a test built on scientific research.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Card key={index} className="group relative transition-all hover:border-primary/50 hover:shadow-lg dark:bg-card">
              <CardHeader>
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  {feature.icon}
                </div>
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
