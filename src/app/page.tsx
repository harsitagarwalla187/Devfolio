"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/ProjectCard";
import { projects, services, upworkId } from "@/constants/data";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  // Show only first 3 projects
  const featuredProjects = projects.slice(0, 3);
  // Show only first 3 services or brief list
  const featuredServices = services;

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="container px-4 md:px-6 mx-auto">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="flex flex-col items-center text-center space-y-8 max-w-3xl mx-auto"
          >
            <motion.div variants={fadeIn} className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tighter leading-tight bg-clip-text text-transparent bg-linear-to-r from-foreground to-foreground/70">
                I Build High-Quality Websites for Businesses.
              </h1>
              <p className="text-xl text-muted-foreground md:w-10/12 mx-auto">
                Turn your visitors into customers with a modern, high-performance website tailored to your brand.
              </p>
            </motion.div>
            
            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto" asChild>
                <Link href="/work">View My Work</Link>
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto" asChild>
                <Link href={upworkId} target="_blank" rel="noopener noreferrer">Hire Me</Link>
              </Button>
            </motion.div>

            <motion.div variants={fadeIn} className="pt-8 flex flex-wrap justify-center gap-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" /> 
                <span>Fast Delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" /> 
                <span>SEO Optimized</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" /> 
                <span>Premium Design</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tight">Featured Projects</h2>
              <p className="text-muted-foreground">A selection of recent work for clients.</p>
            </div>
            <Button variant="ghost" asChild className="group">
              <Link href="/work">
                View All Projects <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {featuredProjects.map((project) => (
              <motion.div key={project.id} variants={fadeIn}>
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-16 md:py-24">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl font-bold tracking-tight">How I Can Help</h2>
            <p className="text-muted-foreground">
              Specialized services designed to grow your business online.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredServices.map((service) => (
              <div key={service.id} className="p-6 rounded-lg border border-border bg-card hover:bg-muted/50 transition-colors">
                 {/* Icons could be dynamic based on service.icon string, but for now simplistic */}
                 <h3 className="font-semibold text-lg mb-2">{service.title}</h3>
                 <p className="text-sm text-muted-foreground">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container px-4 md:px-6 mx-auto text-center space-y-8">
          <h2 className="text-3xl md:text-4xl font-bold">Ready to start your project?</h2>
          <p className="text-primary-foreground/80 max-w-xl mx-auto text-lg">
            Let's discuss your requirements and how we can work together to achieve your goals.
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link href={upworkId} target="_blank" rel="noopener noreferrer">Get in Touch</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
