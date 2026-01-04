import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Github, Globe } from "lucide-react";
import { projects } from "@/constants/data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export async function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }));
}

export default async function ProjectDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-24 min-h-screen">
      <Button variant="ghost" className="mb-8" asChild>
        <Link href="/work">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Work
        </Link>
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        <div className="space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{project.title}</h1>
          <p className="text-xl text-muted-foreground">{project.description}</p>
          
          <div className="flex flex-wrap gap-2 pt-4">
             {project.techStack.map((tech) => (
               <Badge key={tech} variant="secondary" className="px-3 py-1 text-sm">
                 {tech}
               </Badge>
             ))}
          </div>

          <div className="flex gap-4 pt-6">
            <Button size="lg" asChild>
              <a href={project.liveDemo} target="_blank" rel="noopener noreferrer">
                <Globe className="mr-2 h-4 w-4" /> Live Demo
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href={project.github} target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-4 w-4" /> View Code
              </a>
            </Button>
          </div>
        </div>

        <div className="relative aspect-video rounded-xl overflow-hidden border border-border shadow-2xl">
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
        <div className="md:col-span-2 space-y-8">
          <section>
            <h2 className="text-2xl font-bold mb-4">Overview</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              {project.fullDescription}
            </p>
          </section>
          
          <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-muted/30 p-6 rounded-lg">
              <h3 className="font-semibold mb-2">The Problem</h3>
              <p className="text-muted-foreground">{project.problem}</p>
            </div>
            <div className="bg-muted/30 p-6 rounded-lg">
              <h3 className="font-semibold mb-2">The Solution</h3>
              <p className="text-muted-foreground">{project.solution}</p>
            </div>
          </section>
        </div>

        <div className="space-y-8">
          <div className="border border-border p-6 rounded-xl">
            <h3 className="font-semibold mb-4">Technologies</h3>
            <ul className="space-y-2">
              {project.techStack.map(tech => (
                <li key={tech} className="flex items-center text-muted-foreground">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3" />
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
