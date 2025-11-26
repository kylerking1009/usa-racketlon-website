import { Mail, MapPin, Users } from "lucide-react";
import { SiFacebook, SiInstagram } from "react-icons/si";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function Contact() {
  return (
    <main className="min-h-screen bg-background">
      <section className="bg-gradient-to-b from-primary/10 to-background py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <h1 
              className="text-4xl md:text-5xl font-bold mb-4"
              style={{ fontFamily: 'var(--font-display)' }}
              data-testid="text-contact-page-title"
            >
              Contact Us
            </h1>
            <p className="text-lg text-muted-foreground">
              Have questions about racketlon or want to get involved? 
              We'd love to hear from you!
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 
                className="text-2xl font-bold mb-6"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Get in Touch
              </h2>
              <p className="text-muted-foreground mb-8">
                Whether you're interested in playing your first tournament, hosting an event, 
                or just learning more about racketlon in the USA, we're here to help.
              </p>

              <div className="space-y-6">
                <Card className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <Mail className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1" style={{ fontFamily: 'var(--font-display)' }}>Email</h3>
                      <a 
                        href="mailto:usaracketlon@gmail.com"
                        className="text-primary hover:underline"
                        data-testid="link-contact-email"
                      >
                        usaracketlon@gmail.com
                      </a>
                      <p className="text-sm text-muted-foreground mt-1">
                        Best way to reach us for general inquiries
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <Users className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1" style={{ fontFamily: 'var(--font-display)' }}>Leadership</h3>
                      <p className="text-foreground">Patrick Moran, President</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        USA Racketlon Federation
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1" style={{ fontFamily: 'var(--font-display)' }}>Active Regions</h3>
                      <p className="text-muted-foreground">
                        Massachusetts, New York, Pennsylvania, Oregon, and growing!
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            <div>
              <h2 
                className="text-2xl font-bold mb-6"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Follow Us
              </h2>
              <p className="text-muted-foreground mb-8">
                Stay connected with USA Racketlon on social media for the latest updates, 
                event announcements, and community highlights.
              </p>

              <div className="grid gap-4">
                <a 
                  href="https://facebook.com/usaracketlon" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block"
                  data-testid="link-contact-facebook"
                >
                  <Card className="p-6 hover-elevate">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center">
                        <SiFacebook className="h-6 w-6 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold" style={{ fontFamily: 'var(--font-display)' }}>Facebook</h3>
                        <p className="text-sm text-muted-foreground">@usaracketlon</p>
                      </div>
                      <Button variant="outline" size="sm">Follow</Button>
                    </div>
                  </Card>
                </a>

                <a 
                  href="https://instagram.com/usaracketlon" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block"
                  data-testid="link-contact-instagram"
                >
                  <Card className="p-6 hover-elevate">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-pink-500/10 flex items-center justify-center">
                        <SiInstagram className="h-6 w-6 text-pink-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold" style={{ fontFamily: 'var(--font-display)' }}>Instagram</h3>
                        <p className="text-sm text-muted-foreground">@usaracketlon</p>
                      </div>
                      <Button variant="outline" size="sm">Follow</Button>
                    </div>
                  </Card>
                </a>
              </div>

              <Separator className="my-8" />

              <Card className="p-6 bg-muted/50">
                <h3 
                  className="font-semibold mb-3"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  International Connections
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  USA Racketlon is a member of the Federation of International Racketlon (FIR) 
                  since 2006. Learn more about the global racketlon community.
                </p>
                <a 
                  href="https://www.racketlon.net" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  data-testid="link-fir-website"
                >
                  <Button variant="outline" size="sm">
                    Visit Racketlon.net
                  </Button>
                </a>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8">
              <h2 
                className="text-xl font-bold mb-4"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Want to Host a Tournament?
              </h2>
              <p className="text-muted-foreground mb-4">
                If you have access to a facility with table tennis, badminton, squash, and tennis 
                courts, we'd love to discuss hosting a racketlon event. We can help with:
              </p>
              <ul className="space-y-2 text-muted-foreground mb-6">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Tournament organization and scheduling
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Player outreach and registration
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Official rules and scoring
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  World Tour sanctioning (if applicable)
                </li>
              </ul>
              <a href="mailto:usaracketlon@gmail.com?subject=Hosting%20a%20Tournament">
                <Button data-testid="button-host-inquiry">
                  Inquire About Hosting
                </Button>
              </a>
            </Card>

            <Card className="p-8">
              <h2 
                className="text-xl font-bold mb-4"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                First Time Playing?
              </h2>
              <p className="text-muted-foreground mb-4">
                New to racketlon? Don't worry! Our events welcome players of all skill levels. 
                Here's what you can expect:
              </p>
              <ul className="space-y-2 text-muted-foreground mb-6">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Friendly, welcoming atmosphere
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Players grouped by skill level
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Equipment often available to borrow
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Fun day events for beginners
                </li>
              </ul>
              <a href="mailto:usaracketlon@gmail.com?subject=Getting%20Started%20with%20Racketlon">
                <Button variant="outline" data-testid="button-beginner-inquiry">
                  Ask Us How to Start
                </Button>
              </a>
            </Card>
          </div>
        </div>
      </section>
    </main>
  );
}
