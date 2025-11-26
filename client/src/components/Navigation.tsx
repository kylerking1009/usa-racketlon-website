import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";
import { SiFacebook, SiInstagram } from "react-icons/si";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/events", label: "Events" },
  { href: "/results", label: "Results" },
  { href: "/gallery", label: "Gallery" },
  { href: "/news", label: "News" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navigation() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2" data-testid="link-home-logo">
            <div className="flex items-center gap-1">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">USA</span>
              </div>
              <span className="font-bold text-lg hidden sm:inline" style={{ fontFamily: 'var(--font-display)' }}>
                Racketlon
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                data-testid={`link-nav-${link.label.toLowerCase()}`}
              >
                <Button
                  variant="ghost"
                  size="sm"
                  className={cn(
                    "text-muted-foreground",
                    location === link.href && "text-foreground bg-muted"
                  )}
                >
                  {link.label}
                </Button>
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden lg:flex items-center gap-2">
              <span className="text-sm font-medium">Follow Us</span>
              <a
                href="https://facebook.com/usaracketlon"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-nav-facebook"
              >
                <Button variant="ghost" size="icon" className="hover:text-primary">
                  <SiFacebook className="h-6 w-6" />
                </Button>
              </a>
              <a
                href="https://instagram.com/usaracketlon"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-nav-instagram"
              >
                <Button variant="ghost" size="icon" className="hover:text-primary">
                  <SiInstagram className="h-6 w-6" />
                </Button>
              </a>
              <a href="mailto:usaracketlon@gmail.com" data-testid="link-nav-email">
                <Button variant="ghost" size="icon" className="hover:text-primary">
                  <Mail className="h-6 w-6" />
                </Button>
              </a>
            </div>
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-border/40 bg-background">
          <nav className="flex flex-col p-4 gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                data-testid={`link-mobile-${link.label.toLowerCase()}`}
              >
                <Button
                  variant="ghost"
                  className={cn(
                    "w-full justify-start text-muted-foreground",
                    location === link.href && "text-foreground bg-muted"
                  )}
                >
                  {link.label}
                </Button>
              </Link>
            ))}
            <div className="border-t border-border/40 mt-4 pt-4">
              <div className="text-sm font-medium mb-3">Follow Us</div>
              <div className="flex gap-2">
                <a
                  href="https://facebook.com/usaracketlon"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="link-mobile-facebook"
                >
                  <Button variant="ghost" size="icon" className="hover:text-primary">
                    <SiFacebook className="h-6 w-6" />
                  </Button>
                </a>
                <a
                  href="https://instagram.com/usaracketlon"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="link-mobile-instagram"
                >
                  <Button variant="ghost" size="icon" className="hover:text-primary">
                    <SiInstagram className="h-6 w-6" />
                  </Button>
                </a>
                <a href="mailto:usaracketlon@gmail.com" data-testid="link-mobile-email">
                  <Button variant="ghost" size="icon" className="hover:text-primary">
                    <Mail className="h-6 w-6" />
                  </Button>
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
