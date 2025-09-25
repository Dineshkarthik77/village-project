'use client';

import { useAuth } from '@/hooks/use-auth';
import { Skeleton } from '@/components/ui/skeleton';

export default function DashboardPage() {
  const { userProfile, loading } = useAuth();

  return (
    <div className="container max-w-7xl mx-auto py-10">
      <section className="mb-12">
        {loading ? (
            <Skeleton className='h-12 w-1/2' />
        ) : (
            <h1 className="font-headline text-4xl font-bold text-primary">
                Welcome back, {userProfile?.name}!
            </h1>
        )}
        <p className="mt-2 text-lg text-muted-foreground">
          Here&apos;s your personal hub for collaboration and discovery.
        </p>
      </section>

      {/* AI Project Suggester will go here */}
      <section>
        <h2 className="font-headline text-2xl font-semibold border-b pb-2 mb-4">
            AI-Suggested Projects
        </h2>
        <div className="p-8 rounded-lg bg-card border text-center">
            <p className="text-muted-foreground">AI project suggestion feature coming soon!</p>
        </div>
      </section>
    </div>
  );
}
