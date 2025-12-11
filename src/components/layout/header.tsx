import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';

export function Header() {
  return (
    <header className="w-full border-b border-border bg-background/50 backdrop-blur-md sticky top-0 z-50">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <Logo className="h-8 w-8" iconClassName="h-4 w-4" />
          <span className="text-lg font-bold tracking-tight">Dating Readiness</span>
        </Link>
        <div className="flex items-center gap-4">
          <Button variant="ghost" className="hidden sm:inline-flex">
            Sign In
          </Button>
          <Link href="/demographics">
            <Button>
              Start Test
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
