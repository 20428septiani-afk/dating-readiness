'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { BrainCircuit, CheckCircle, PlayCircle, AreaChart } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-image');

  return (
    <section className="relative overflow-hidden py-12 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="flex flex-col gap-6 text-left">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              <BrainCircuit className="h-4 w-4" />
              <span>Based on Psychology</span>
            </div>
            <h1 className="text-4xl font-black leading-tight tracking-tighter sm:text-5xl lg:text-6xl">
              Are You Truly Ready for <span className="text-primary">Love?</span>
            </h1>
            <p className="max-w-lg text-lg leading-relaxed text-muted-foreground">
              Discover your dating readiness score with our 5-minute psychological assessment. Understand your emotional availability, attachment style, and relationship goals before you dive back in.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link href="/demographics">
                <Button size="lg" className="w-full sm:w-auto shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-shadow">
                  Start Free Assessment
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                <PlayCircle className="mr-2 h-5 w-5" />
                How it works
              </Button>
            </div>
            <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>Instant results</span>
              </div>
            </div>
          </div>

          <div className="relative w-full lg:h-full">
            <div className="absolute -top-10 -right-10 h-64 w-64 rounded-full bg-primary/20 blur-3xl filter" />
            <div className="absolute bottom-10 -left-10 h-64 w-64 rounded-full bg-accent/20 blur-3xl filter" />
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border bg-card shadow-2xl">
              {heroImage && (
                <Image
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={heroImage.imageHint}
                  priority
                />
              )}
              <div className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-6 rounded-xl border bg-background/80 p-4 backdrop-blur-sm sm:w-64">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-500/20 text-green-400">
                    <AreaChart className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">Analysis Accuracy</p>
                    <p className="text-lg font-bold">98.5%</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
