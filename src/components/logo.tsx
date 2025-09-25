import Link from 'next/link';
import { Layers3 } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        'flex items-center gap-2 text-foreground transition-colors hover:text-primary',
        className
      )}
    >
      <div className="bg-primary text-primary-foreground rounded-md p-1.5">
        <Layers3 className="h-5 w-5" />
      </div>
      <span className="font-headline text-xl font-bold tracking-tight">
        CollabHub
      </span>
    </Link>
  );
}
