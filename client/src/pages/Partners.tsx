import { useQuery } from "@tanstack/react-query";
import { Users, Mail } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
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
              Our Partners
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
            data-testid="text-partners-sponsors"
          >
            Sponsorship Opportunities
          </h2>
          <p className="text-muted-foreground mb-6">
            USA Racketlon is looking for sponsors to help expand the North American Tour and grow racketlon across the United States. We offer a multitude of sponsorship opportunities that benefit both USA Racketlon and our partners.
          </p>
          <p className="text-muted-foreground mb-8">
            If you or someone you know is interested in sponsoring a USA Racketlon event or series of events, please{' '}
            <a href="mailto:usaracketlon@gmail.com" className="text-primary hover:underline">contact us</a> for a full list of available opportunities.
          </p>
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 
            className="text-2xl md:text-3xl font-bold mb-12"
            style={{ fontFamily: 'var(--font-display)' }}
            data-testid="text-partners-current"
          >
            Current Partners
          </h2>

          {isLoading ? (
            <div className="grid md:grid-cols-2 gap-8">
              {[1, 2, 3, 4].map((i) => (
                <Card key={i} className="p-8">
                  <Skeleton className="h-8 w-48 mb-4" />
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-3/4" />
                </Card>
              ))}
            </div>
          ) : partners && partners.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-8">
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
                    className="text-xl font-semibold mb-3"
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
                  <p className="text-muted-foreground text-sm">{partner.description}</p>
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
                Interested in Becoming a Partner?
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
