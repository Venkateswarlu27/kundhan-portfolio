import Link from "next/link";
import Image from "next/image";
import { Workflow } from "lucide-react";

const links = [
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const social = [
  { href: "https://linkedin.com/in/kundhan-tanneru", label: "LinkedIn", logo: "/social/linkedin.png", rounded: "rounded-md" },
  { href: "https://github.com/Kundhan-Tanneru", label: "GitHub", logo: "/social/github.png", rounded: "rounded-full" },
  { href: "mailto:kundhankumar.t@gmail.com", label: "Email", logo: "/social/gmail.png", rounded: "rounded-sm" },
];

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-md bg-primary/10 border border-primary/20 flex items-center justify-center">
                <Workflow className="w-3.5 h-3.5 text-primary" />
              </div>
              <span className="font-mono font-semibold text-sm">
                <span className="text-primary">|&gt;</span> kundhan
              </span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
              Senior Data Engineer building large-scale data platforms and production GenAI systems on GCP.
            </p>
          </div>

          {/* Nav */}
          <div className="space-y-3">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Navigation</p>
            <ul className="grid grid-cols-2 gap-1.5">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="space-y-3">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Connect</p>
            <ul className="space-y-2.5">
              {social.map(({ href, label, logo, rounded }) => (
                <li key={href}>
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Image src={logo} alt={label} width={20} height={20} className={`object-contain ${rounded}`} />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Kundhan Tanneru. Built with Next.js 15 & Tailwind CSS.
          </p>
          <p className="text-xs text-muted-foreground">
            Bengaluru, India · Open to senior DE / AI roles
          </p>
        </div>
      </div>
    </footer>
  );
}
