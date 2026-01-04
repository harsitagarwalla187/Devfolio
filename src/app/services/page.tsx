"use client";

import { motion } from "framer-motion";
import { Check, Code, Layout, Monitor, Wrench } from "lucide-react";
import { services } from "@/constants/data";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const iconMap: Record<string, React.ReactNode> = {
  Layout: <Layout className="h-10 w-10 mb-4 text-primary" />,
  Code: <Code className="h-10 w-10 mb-4 text-primary" />,
  Monitor: <Monitor className="h-10 w-10 mb-4 text-primary" />,
  Wrench: <Wrench className="h-10 w-10 mb-4 text-primary" />,
};

export default function ServicesPage() {
  return (
    <div className="container mx-auto px-4 py-24 min-h-screen">
      <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Services</h1>
        <p className="text-xl text-muted-foreground">
          Comprehensive web development solutions tailored to your business needs. 
          From simple landing pages to complex web applications.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-20">
        {services.map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            className="p-8 rounded-2xl border border-border bg-card hover:shadow-lg transition-shadow duration-300"
          >
            {iconMap[service.icon as keyof typeof iconMap] || <Code className="h-10 w-10 mb-4 text-primary" />}
            <h2 className="text-2xl font-bold mb-3">{service.title}</h2>
            <p className="text-muted-foreground mb-6">{service.description}</p>
            <ul className="space-y-3 mb-8">
               {/* Dummy sub-features based on service title logic could go here, sticking to generic for reliability */}
               <li className="flex items-start gap-3 text-sm text-foreground/80">
                 <Check className="h-5 w-5 text-primary shrink-0" />
                 <span>Custom Design & Development</span>
               </li>
               <li className="flex items-start gap-3 text-sm text-foreground/80">
                 <Check className="h-5 w-5 text-primary shrink-0" />
                 <span>Responsive & Mobile First</span>
               </li>
               <li className="flex items-start gap-3 text-sm text-foreground/80">
                 <Check className="h-5 w-5 text-primary shrink-0" />
                 <span>SEO & Performance Optimization</span>
               </li>
            </ul>
            <Button variant="outline" className="w-full" asChild>
              <Link href="/contact">Get a Quote</Link>
            </Button>
          </motion.div>
        ))}
      </div>

      <section className="bg-muted/30 rounded-3xl p-8 md:p-16 text-center space-y-8">
         <h2 className="text-3xl font-bold">Not sure what you need?</h2>
         <p className="text-muted-foreground max-w-xl mx-auto">
           Schedule a free consultation call. We'll discuss your project requirements and find the best solution for your budget.
         </p>
         <Button size="lg" asChild>
           <Link href="/contact">Contact Me</Link>
         </Button>
      </section>
    </div>
  );
}
