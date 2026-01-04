"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Mail, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input"; // Need to create Input
import { Textarea } from "@/components/ui/textarea"; // Need to create Textarea
import { Card, CardContent } from "@/components/ui/card";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate sending
    alert("Thanks for reaching out! This is a demo form.");
  };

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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
        {/* Contact Info */}
        <div className="space-y-8 lg:col-span-1">
          <Card className="bg-primary text-primary-foreground border-none">
            <CardContent className="p-8 space-y-8">
               <div>
                 <h3 className="text-lg font-semibold mb-2">Contact Information</h3>
                 <p className="text-primary-foreground/80">Fill up the form and I will get back to you within 24 hours.</p>
               </div>
               
               <div className="space-y-6">
                 <div className="flex items-start gap-4">
                   <Mail className="h-6 w-6 mt-1" />
                   <div>
                     <p className="font-medium">Email</p>
                     <a href="mailto:hello@example.com" className="text-sm opacity-80 hover:underline">hello@example.com</a>
                   </div>
                 </div>
                 <div className="flex items-start gap-4">
                   <MapPin className="h-6 w-6 mt-1" />
                   <div>
                     <p className="font-medium">Location</p>
                     <p className="text-sm opacity-80">Remote / Available Worldwide</p>
                   </div>
                 </div>
               </div>

               <div className="pt-8 mt-auto">
                 <p className="text-sm opacity-60 mb-4">Socials</p>
                 <div className="flex gap-4">
                   {/* Social Icons Placeholder */}
                   <div className="h-8 w-8 bg-white/20 rounded-full flex items-center justify-center cursor-pointer hover:bg-white/30 transition-colors">
                     <span className="sr-only">LinkedIn</span>
                     IN
                   </div>
                   <div className="h-8 w-8 bg-white/20 rounded-full flex items-center justify-center cursor-pointer hover:bg-white/30 transition-colors">
                     <span className="sr-only">Twitter</span>
                     X
                   </div>
                 </div>
               </div>
            </CardContent>
          </Card>
        </div>

        {/* Form */}
        <div className="lg:col-span-2">
          <Card className="h-full">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                      Name
                    </label>
                    <Input 
                      id="name" 
                      placeholder="John Doe" 
                      value={formData.name}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({...formData, name: e.target.value})}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                      Email
                    </label>
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({...formData, email: e.target.value})}
                      required
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    Subject
                  </label>
                  <Input 
                    id="subject" 
                    placeholder="Project Inquiry" 
                    value={formData.subject}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({...formData, subject: e.target.value})} 
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    Message
                  </label>
                  <Textarea 
                    id="message" 
                    placeholder="Tell me about your project..." 
                    className="min-h-37.5"
                    value={formData.message}
                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setFormData({...formData, message: e.target.value})}
                    required
                  />
                </div>

                <Button type="submit" size="lg" className="w-full sm:w-auto">
                  <Send className="mr-2 h-4 w-4" /> Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
