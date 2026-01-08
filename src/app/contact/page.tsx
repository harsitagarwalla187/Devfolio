"use client";

import { motion } from "framer-motion";
import { Copy, Mail, MapPin, Github, Linkedin, Twitter, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { contactInfo } from "@/constants/data";

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-24 min-h-screen">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-2xl mx-auto mb-16 space-y-4"
      >
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Get in Touch</h1>
        <p className="text-xl text-muted-foreground">
          Have a project in mind? Let's discuss how we can help your business grow.
        </p>
      </motion.div>

      <div className="max-w-xl mx-auto">
        {/* Contact Info */}
        <div className="space-y-8">
          <Card className="bg-primary text-primary-foreground border-none">
            <CardContent className="p-8 space-y-8">
               <div>
                 <h3 className="text-lg font-semibold mb-2">Contact Information</h3>
                 <p className="text-primary-foreground/80">{contactInfo.description}</p>
               </div>
               
               <div className="space-y-6">
                 {contactInfo.email && (
                  <div className="flex items-start gap-4">
                   <Mail className="h-6 w-6 mt-1" />
                   <div>
                     <p className="font-medium">Email</p>
                     <a href={`mailto:${contactInfo.email}`} className="text-sm opacity-80 hover:underline">{contactInfo.email}</a>
                   </div>
                 </div>
                 )}
                 <div className="flex items-start gap-4">
                   <MapPin className="h-6 w-6 mt-1" />
                   <div>
                     <p className="font-medium">Location</p>
                     <p className="text-sm opacity-80">{contactInfo.location}</p>
                   </div>
                 </div>
               </div>

               <div className="pt-8 mt-auto">
                 <p className="text-sm opacity-60 mb-4">Connect</p>
                 <div className="flex gap-4">
                   {contactInfo.socials.map((social) => {
                      let Icon = Briefcase;
                      if (social.platform === 'GitHub') Icon = Github;
                      else if (social.platform === 'LinkedIn') Icon = Linkedin;
                      else if (social.platform === 'Twitter') Icon = Twitter;
                      else if (social.platform === 'Upwork') Icon = Briefcase;

                      return (
                        <a 
                          key={social.platform}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="h-10 w-10 bg-white/20 rounded-full flex items-center justify-center cursor-pointer hover:bg-white/30 transition-colors"
                          title={social.label}
                        >
                          <Icon className="h-5 w-5" />
                          <span className="sr-only">{social.label}</span>
                        </a>
                      );
                   })}
                 </div>
               </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
