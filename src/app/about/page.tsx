"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { about } from "@/constants/data";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Download } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-24 min-h-screen">
       <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
         <motion.div 
           initial={{ opacity: 0, x: -50 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.5 }}
           className="space-y-8"
         >
           <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
             Hi, I'm <span className="text-primary">Admin</span>. <br/>
             I build digital products that drive business growth.
           </h1>
           <p className="text-lg text-muted-foreground leading-relaxed">
             {about.story}
           </p>
           <p className="text-lg text-muted-foreground leading-relaxed">
             Unlike traditional developers who just write code, I focus on the entire product lifecycle. 
             I understand that a website is a business tool, and its primary goal is to generate leads, 
             sales, and trust.
           </p>
           
           <div className="flex gap-4 pt-4">
             <Button size="lg" asChild>
               <Link href="/contact">Let's Work Together</Link>
             </Button>
             <Button variant="outline" size="lg" className="gap-2">
               <Download size={18} /> Download CV
             </Button>
           </div>
         </motion.div>

         <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative"
         >
            <div className="aspect-square relative rounded-2xl overflow-hidden bg-muted">
               {/* Placeholder for profile image */}
               <div className="absolute inset-0 bg-linear-to-tr from-primary/20 to-transparent z-10" />
               <Image 
                 src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2574&auto=format&fit=crop" 
                 alt="Portrait"
                 fill
                 className="object-cover"
               />
            </div>
            
            {/* Stats Card Overlay */}
            <div className="absolute -bottom-8 -left-8 bg-card p-6 rounded-xl shadow-xl border border-border hidden md:block z-20">
               <div className="flex gap-8 text-center">
                 {about.metrics.map((metric) => (
                    <div key={metric.label}>
                      <div className="text-3xl font-bold text-primary">{metric.value}</div>
                      <div className="text-xs text-muted-foreground uppercase tracking-wide">{metric.label}</div>
                    </div>
                 ))}
               </div>
            </div>
         </motion.div>
       </div>

       {/* Skills Section */}
       <section className="py-16 border-t border-border/50">
          <h2 className="text-3xl font-bold mb-12 text-center">Technical Expertise</h2>
          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
             {about.skills.map((skill, index) => (
               <motion.div 
                 key={skill}
                 initial={{ opacity: 0, y: 10 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: index * 0.05 }}
                 className="px-6 py-3 bg-secondary rounded-lg font-medium text-secondary-foreground"
               >
                 {skill}
               </motion.div>
             ))}
          </div>
       </section>
    </div>
  );
}
