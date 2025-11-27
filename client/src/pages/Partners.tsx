import { useQuery } from "@tanstack/react-query";
import { Users, Mail } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import sponsorshipImage from "@assets/IMG_7479_1764203877844.jpeg";
import type { Partner } from "@shared/schema";

export default function Partners() {
  const { data: partners, isLoading } = useQuery<Partner[]>({
    queryKey: ["/api/partners"],
  });

  return (
    <main className="min-h-screen bg-background">
      <section className="bg-gradient-to-b from-primary/10 to-background py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <h1 
              className="text-4xl md:text-5xl font-bold mb-4"
              style={{ fontFamily: 'var(--font-display)' }}
              data-testid="text-partners-page-title"
            >
              Partners & Sponsorship
            </h1>
            <p className="text-lg text-muted-foreground">
              USA Racketlon works with amazing organizations and individuals who share our passion for racket sports.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 
            className="text-2xl md:text-3xl font-bold mb-8"
            style={{ fontFamily: 'var(--font-display)' }}
            data-testid="text-sponsors-heading"
          >
            Calling All Sponsors!
          </h2>
          <div className="space-y-6 text-muted-foreground max-w-3xl">
            <p>
              Hello everyone! USA Racketlon has been looking at ways in which we can continue to expand and improve the North American Tour, as well as Racketlon in the US in general.
            </p>
            <p>
              As with all new projects, funding contributes largely to the tournaments and opportunities we can provide. This is where you may be able to help us!
            </p>
            <p>
              We are excited to announce a multitude of new sponsorship opportunities that will benefit both us and our chosen partners. This means we get to keep making USA Racketlon bigger and better whilst helping to promote our partner companies along the way.
            </p>
          </div>

          <div className="mt-8 mb-8">
            <Card className="overflow-hidden">
              <img 
                src={sponsorshipImage} 
                alt="Example of how we could help promote your business"
                className="w-full h-auto"
                data-testid="img-sponsorship-example"
              />
            </Card>
          </div>

          <div className="space-y-6 text-muted-foreground max-w-3xl">
            <h3 
              className="text-xl font-semibold text-foreground"
              style={{ fontFamily: 'var(--font-display)' }}
              data-testid="text-sponsorship-interest"
            >
              Interested in learning more about sponsorship opportunities?
            </h3>
            <p>
              If you are interested or know someone who would be interested in sponsoring a USA Racketlon event, or series of events, contact us at{' '}
              <a href="mailto:usaracketlon@gmail.com" className="text-primary hover:underline font-medium" data-testid="link-sponsor-email">
                usaracketlon@gmail.com
              </a>{' '}
              for a full list of available opportunities.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 
            className="text-2xl md:text-3xl font-bold mb-12"
            style={{ fontFamily: 'var(--font-display)' }}
            data-testid="text-our-partners"
          >
            Our Partners
          </h2>

          {isLoading ? (
            <div className="grid md:grid-cols-2 gap-8">
              {[1, 2].map((i) => (
                <Card key={i} className="p-8">
                  <Skeleton className="h-8 w-48 mb-4" />
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-3/4" />
                </Card>
              ))}
            </div>
          ) : partners && partners.length > 0 ? (
            <div className="space-y-8">
              {partners.map((partner) => (
                <Card key={partner.id} className="p-8 hover-elevate" data-testid={`card-partner-${partner.id}`}>
                  {partner.logoUrl && (
                    <img 
                      src={partner.logoUrl} 
                      alt={partner.name}
                      className="h-12 mb-4"
                      data-testid={`img-partner-logo-${partner.id}`}
                    />
                  )}
                  <h3 
                    className="text-xl font-semibold mb-3 text-foreground"
                    style={{ fontFamily: 'var(--font-display)' }}
                    data-testid={`text-partner-name-${partner.id}`}
                  >
                    {partner.link ? (
                      <a href={partner.link} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                        {partner.name}
                      </a>
                    ) : (
                      partner.name
                    )}
                  </h3>
                  <p className="text-muted-foreground whitespace-pre-line">{partner.description}</p>
                  {partner.link && (
                    <a href={partner.link} target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" size="sm" className="mt-4" data-testid={`button-partner-link-${partner.id}`}>
                        Learn More
                      </Button>
                    </a>
                  )}
                </Card>
              ))}
            </div>
          ) : (
            <Card className="p-12 text-center">
              <Users className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'var(--font-display)' }}>
                No Partners Yet
              </h3>
              <p className="text-muted-foreground">
                More partners coming soon! Contact us to become a USA Racketlon partner.
              </p>
            </Card>
          )}
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Card className="p-12 bg-gradient-to-br from-primary/5 to-primary/10">
            <div className="text-center max-w-2xl mx-auto">
              <h2 
                className="text-2xl font-bold mb-4"
                style={{ fontFamily: 'var(--font-display)' }}
                data-testid="text-partners-cta-title"
              >
                Ready to Partner With Us?
              </h2>
              <p className="text-muted-foreground mb-6">
                We'd love to work with organizations and individuals who share our passion for racketlon and racket sports.
              </p>
              <a href="mailto:usaracketlon@gmail.com">
                <Button size="lg" data-testid="button-partners-contact">
                  <Mail className="mr-2 h-5 w-5" />
                  Contact Us
                </Button>
              </a>
            </div>
          </Card>
        </div>
      </section>
    </main>
  );
}
