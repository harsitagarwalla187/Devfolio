"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";

interface ProjectProps {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  techStack: string[];
  liveDemo: string;
  localDemoPath?: string;
  github: string;
}

export function ProjectCard({ project }: { project: ProjectProps }) {
  const isLocalDemo = !!project.localDemoPath;
  const demoLink = isLocalDemo ? `/work/${project.id}` : project.liveDemo;
  const target = isLocalDemo ? "_self" : "_blank";

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <Card className="overflow-hidden border-border/50 bg-card hover:shadow-lg transition-all duration-300 h-full flex flex-col group">
        <div className="relative aspect-video overflow-hidden">
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
            <Button size="sm" variant="secondary" asChild>
              <Link href={demoLink} target={target} rel={isLocalDemo ? undefined : "noopener noreferrer"}>
                Live Demo <ArrowUpRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="sm" variant="outline" className="bg-transparent text-white border-white hover:bg-white/20 hover:text-white" asChild>
              <a href={project.github} target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-4 w-4" /> Code
              </a>
            </Button>
          </div>
        </div>

        <CardHeader>
          <div className="flex justify-between items-start">
            <h3 className="text-xl font-semibold">{project.title}</h3>
          </div>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {project.description}
          </p>
        </CardHeader>

        <CardContent className="mt-auto">
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <Badge key={tech} variant="secondary" className="text-xs font-normal">
                {tech}
              </Badge>
            ))}
          </div>
        </CardContent>
        
        <CardFooter className="pt-0 pb-6">
             <Link href={`/work/${project.id}`} className="text-sm font-medium hover:underline underline-offset-4 text-primary w-full text-right block">
                View Case Study &rarr;
             </Link>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
