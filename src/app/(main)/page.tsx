import ProjectFeed from '@/components/projects/project-feed';

export default function HomePage() {
  return (
    <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <section className="text-center my-8 md:my-16">
        <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tight text-primary">
          Collaborate. Innovate. Create.
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-foreground/80">
          Welcome to CollabHub, the nexus for groundbreaking projects and community-driven innovation.
        </p>
      </section>
      
      <ProjectFeed />
    </div>
  );
}
