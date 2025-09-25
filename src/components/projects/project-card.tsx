import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { Project } from '@/lib/types';

type ProjectCardProps = {
  project: Project;
};

const statusColors = {
  ongoing: 'bg-blue-500 hover:bg-blue-500',
  planning: 'bg-yellow-500 hover:bg-yellow-500',
  completed: 'bg-green-500 hover:bg-green-500',
  'on-hold': 'bg-gray-500 hover:bg-gray-500',
};


export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card className="flex flex-col h-full overflow-hidden transition-transform transform hover:-translate-y-1 hover:shadow-xl duration-300">
      <CardHeader className="p-0">
        <div className="relative h-48 w-full">
          <Image
            src={project.imageURL}
            alt={project.title}
            fill
            className="object-cover"
            data-ai-hint={project.imageHint}
          />
        </div>
      </CardHeader>
      <CardContent className="p-6 flex-1 flex flex-col">
        <div className="flex-1">
          <Badge 
            className={cn(
                "capitalize mb-2 text-white", 
                statusColors[project.status]
            )}
            >
            {project.status.replace('-', ' ')}
          </Badge>
          <CardTitle className="font-headline text-xl mb-2">{project.title}</CardTitle>
          <CardDescription className="text-foreground/75 leading-relaxed">
            {project.description}
          </CardDescription>
        </div>
        <div className="mt-4 text-xs text-muted-foreground">
          {project.location}
        </div>
      </CardContent>
    </Card>
  );
}
