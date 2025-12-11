'use client';

import { useState, useMemo, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { questions, answerOptions } from '@/lib/questions';
import { useTestStore } from '@/hooks/use-test-store';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { Check, ChevronLeft } from 'lucide-react';

export function QuestionnaireClient() {
  const router = useRouter();
  const { demographics, answers: storedAnswers, saveAnswers } = useTestStore();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>(storedAnswers || {});
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    if (!demographics) {
      router.replace('/demographics');
    }
  }, [demographics, router]);

  const progress = useMemo(() => {
    const answeredCount = Object.keys(answers).length;
    return (answeredCount / questions.length) * 100;
  }, [answers]);

  const currentQuestion = questions[currentQuestionIndex];
  const currentAnswer = answers[currentQuestion.id];

  const handleNext = () => {
    if (currentAnswer !== undefined) {
      if (currentQuestionIndex < questions.length - 1) {
        setDirection(1);
        setCurrentQuestionIndex(prev => prev + 1);
      }
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setDirection(-1);
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };
  
  const handleAnswer = (value: number) => {
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: value }));
  };
  
  const handleSubmit = () => {
    saveAnswers(answers);
    router.push('/results');
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? '100%' : '-100%',
      opacity: 0,
    }),
  };

  if (!demographics) {
    return null; // or a loading spinner
  }

  return (
    <Card className="w-full overflow-hidden">
      <CardHeader>
        <Progress value={progress} className="mb-4" />
        <CardTitle>Questionnaire</CardTitle>
        <CardDescription>
          Question {currentQuestionIndex + 1} of {questions.length}
        </CardDescription>
      </CardHeader>
      <CardContent className="relative h-48">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentQuestionIndex}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="absolute w-full px-6"
          >
            <p className="text-center text-xl font-semibold">{currentQuestion.text}</p>
          </motion.div>
        </AnimatePresence>
      </CardContent>
      <CardFooter className="flex-col gap-6">
        <RadioGroup
          value={currentAnswer?.toString()}
          onValueChange={(val) => handleAnswer(parseInt(val, 10))}
          className="grid w-full grid-cols-1 gap-2 sm:grid-cols-5"
        >
          {answerOptions.map(option => (
            <Label
              key={option.value}
              htmlFor={`option-${option.value}`}
              className={cn(
                "flex cursor-pointer flex-col items-center justify-center rounded-md border-2 p-4 text-center transition-colors hover:bg-accent hover:text-accent-foreground",
                currentAnswer === option.value ? "border-primary bg-primary/5" : "border-muted bg-popover"
              )}
            >
              <RadioGroupItem value={option.value.toString()} id={`option-${option.value}`} className="sr-only" />
              <span>{option.label}</span>
            </Label>
          ))}
        </RadioGroup>
        <div className="flex w-full items-center justify-between">
          <Button variant="ghost" onClick={handlePrev} disabled={currentQuestionIndex === 0}>
            <ChevronLeft className="mr-2 h-4 w-4" />
            Previous
          </Button>
          {currentQuestionIndex < questions.length - 1 ? (
            <Button onClick={handleNext} disabled={currentAnswer === undefined}>
              Next
            </Button>
          ) : (
            <Button onClick={handleSubmit} disabled={Object.keys(answers).length !== questions.length} className="bg-green-600 hover:bg-green-700">
              <Check className="mr-2 h-4 w-4" />
              See My Results
            </Button>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}
