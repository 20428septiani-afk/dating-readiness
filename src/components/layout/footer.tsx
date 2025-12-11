import Link from 'next/link';
import { Logo } from '@/components/logo';

export function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-12 sm:px-6 md:flex-row lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <Logo className="h-6 w-6" iconClassName="h-3 w-3" />
          <span className="text-sm font-bold">Dating Readiness Test</span>
        </Link>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          <Link href="#" className="text-sm font-medium text-muted-foreground hover:text-primary">
            Privacy Policy
          </Link>
          <Link href="#" className="text-sm font-medium text-muted-foreground hover:text-primary">
            Terms of Service
          </Link>
          <Link href="#" className="text-sm font-medium text-muted-foreground hover:text-primary">
            Support
          </Link>
        </div>
        <p className="text-sm text-muted-foreground/80">
          © {new Date().getFullYear()} All rights reserved.
        </p>
      </div>
    </footer>
  );
}
