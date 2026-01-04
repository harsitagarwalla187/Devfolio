"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/constants/data";
import { Button } from "@/components/ui/button";

const allTags = ["All", ...Array.from(new Set(projects.flatMap((p) => p.techStack)))];

export default function WorkPage() {
  const [filter, setFilter] = useState("All");

  // Filter projects based on selected tag
  const filteredProjects = projects.filter((project) => 
    filter === "All" || project.techStack.includes(filter)
  );

  return (
    <div className="container mx-auto px-4 py-24 min-h-screen">
      <div className="flex flex-col items-center mb-16 space-y-4 text-center">
        <h1 className="text-4xl font-bold tracking-tight">Selected Work ({projects.length})</h1>
        {/* Debug: {projects[0]?.id} */}
        <p className="text-muted-foreground max-w-2xl">
          A collection of projects exploring web development, design systems, and user experience.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {allTags.map((tag) => (
          <Button
            key={tag}
            variant={filter === tag ? "default" : "outline"}
            onClick={() => setFilter(tag)}
            className="rounded-full"
            size="sm"
          >
            {tag}
          </Button>
        ))}
      </div>

      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence>
          {filteredProjects.map((project) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              key={project.id}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
