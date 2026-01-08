import Link from "next/link";
import { Github, Linkedin, Twitter } from "lucide-react";
import { footerData, contactInfo } from "@/constants/data";

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link href="/" className="text-xl font-bold tracking-tight">
              {footerData.brand}
            </Link>
            <p className="mt-4 text-sm text-muted-foreground max-w-sm">
              {footerData.tagline}
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Navigation</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {footerData.links.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="hover:text-foreground transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Connect</h3>
            <div className="flex space-x-4">
              {contactInfo.socials.map((social) => {
                const Icon = social.platform === "GitHub" ? Github : social.platform === "LinkedIn" ? Linkedin : Twitter;
                return (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Icon size={20} />
                    <span className="sr-only">{social.label}</span>
                  </a>
                );
              })}
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              {contactInfo.email}
            </p>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-border/40 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} DevPortfolio. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
             {footerData.legal.map((item) => (
               <Link key={item.name} href={item.href} className="hover:text-foreground">
                 {item.name}
               </Link>
             ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
