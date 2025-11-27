import { Link } from "wouter";
import { Mail } from "lucide-react";
import { SiFacebook, SiInstagram } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold">USA</span>
              </div>
              <span className="font-bold text-xl" style={{ fontFamily: 'var(--font-display)' }}>
                Racketlon
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              USA Racketlon is the national federation for Racketlon in the United States. 
              Our mission is to grow and promote the sport across America.
            </p>
            <div className="flex gap-2">
              <a
                href="https://facebook.com/usaracketlon"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-facebook"
              >
                <Button variant="ghost" size="icon">
                  <SiFacebook className="h-5 w-5" />
                </Button>
              </a>
              <a
                href="https://instagram.com/usaracketlon"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-instagram"
              >
                <Button variant="ghost" size="icon">
                  <SiInstagram className="h-5 w-5" />
                </Button>
              </a>
              <a href="mailto:usaracketlon@gmail.com" data-testid="link-email">
                <Button variant="ghost" size="icon">
                  <Mail className="h-5 w-5" />
                </Button>
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold" style={{ fontFamily: 'var(--font-display)' }}>Quick Links</h3>
            <nav className="flex flex-col gap-2">
              <Link href="/events" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-events">
                Upcoming Events
              </Link>
              <Link href="/team-usa" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-team-usa">
                Team USA
              </Link>
              <Link href="/gallery" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-gallery">
                Photo Gallery
              </Link>
              <Link href="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-about">
                About Racketlon
              </Link>
            </nav>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold" style={{ fontFamily: 'var(--font-display)' }}>Resources</h3>
            <nav className="flex flex-col gap-2">
              <a
                href="https://www.racketlon.net"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-fir"
              >
                Federation of International Racketlon
              </a>
              <a
                href="https://www.racketlon.net/tournaments/world-tour-2025/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-world-tour"
              >
                World Tour 2025
              </a>
              <Link href="/contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-contact">
                Contact Us
              </Link>
            </nav>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold" style={{ fontFamily: 'var(--font-display)' }}>Support USA Racketlon</h3>
            <p className="text-sm text-muted-foreground">
              Help us grow racketlon in America! Your donation supports tournaments, player development, and community initiatives.
            </p>
            <a
              href="https://www.zeffy.com/en-US/donation-form/support-usa-racketlon"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="default" size="sm" data-testid="button-donate">
                Donate Now
              </Button>
            </a>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} USA Racketlon. All rights reserved.</p>
          <p>Member of the Federation of International Racketlon since 2006</p>
        </div>
      </div>
    </footer>
  );
}
