import { Heart } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className, iconClassName }: { className?: string; iconClassName?: string }) {
  return (
    <div className={cn("flex items-center justify-center rounded-lg bg-primary/10 text-primary", className)}>
      <Heart className={cn("h-5 w-5", iconClassName)} />
    </div>
  );
}
