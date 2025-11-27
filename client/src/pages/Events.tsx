import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Calendar, Filter } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EventCard } from "@/components/EventCard";
import type { Event } from "@shared/schema";

export default function Events() {
  const { data: events, isLoading } = useQuery<Event[]>({
    queryKey: ["/api/events"],
  });

  const upcomingEvents = events?.filter(e => e.status !== "past") || [];
  const pastEvents = events?.filter(e => e.status === "past") || [];

  return (
    <main className="min-h-screen bg-background">
      <section className="bg-gradient-to-b from-primary/10 to-background py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <h1 
              className="text-4xl md:text-5xl font-bold mb-4"
              style={{ fontFamily: 'var(--font-display)' }}
              data-testid="text-events-page-title"
            >
              Events
            </h1>
            <p className="text-lg text-muted-foreground">
              Find upcoming racketlon tournaments across the United States and beyond. 
              Whether you're looking to compete or spectate, there's always something exciting happening!
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Tabs defaultValue="upcoming" className="w-full">
            <TabsList className="mb-8">
              <TabsTrigger value="upcoming" data-testid="tab-upcoming">
                <Calendar className="h-4 w-4 mr-2" />
                Upcoming ({upcomingEvents.length})
              </TabsTrigger>
              <TabsTrigger value="past" data-testid="tab-past">
                Past Events ({pastEvents.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="upcoming">
              {isLoading ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <Card key={i} className="overflow-hidden">
                      <Skeleton className="h-48 w-full" />
                      <div className="p-4 space-y-3">
                        <Skeleton className="h-6 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                        <Skeleton className="h-4 w-2/3" />
                        <Skeleton className="h-10 w-full mt-4" />
                      </div>
                    </Card>
                  ))}
                </div>
              ) : upcomingEvents.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {upcomingEvents.map((event) => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </div>
              ) : (
                <Card className="p-12 text-center">
                  <Calendar className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'var(--font-display)' }}>
                    No Upcoming Events
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Check back soon for new tournaments and events!
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Interested in hosting a tournament? <a href="/contact" className="text-primary hover:underline">Contact us</a>
                  </p>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="past">
              {isLoading ? (
                <div className="space-y-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Skeleton key={i} className="h-6 w-full" />
                  ))}
                </div>
              ) : pastEvents.length > 0 ? (
                <Card className="p-8">
                  <h3 
                    className="text-xl font-semibold mb-6 text-foreground"
                    style={{ fontFamily: 'var(--font-display)' }}
                    data-testid="text-past-events-heading"
                  >
                    Past Events
                  </h3>
                  <div className="space-y-3 text-muted-foreground">
                    {pastEvents
                      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                      .map((event) => {
                        const month = new Date(event.date).toLocaleDateString('en-US', { month: 'numeric', year: '2-digit' });
                        const worldTour = event.categories.includes('World Tour') ? ' (PART OF THE WORLD TOUR)' : '';
                        return (
                          <div key={event.id} data-testid={`text-past-event-${event.id}`}>
                            {month} – {event.title} – {event.location}{worldTour}
                          </div>
                        );
                      })}
                  </div>
                </Card>
              ) : (
                <Card className="p-12 text-center">
                  <Calendar className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'var(--font-display)' }}>
                    No Past Events
                  </h3>
                  <p className="text-muted-foreground">
                    Past tournament information will appear here.
                  </p>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <section className="py-12 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Card className="p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 
                  className="text-2xl md:text-3xl font-bold mb-4"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Want to Host a Tournament?
                </h2>
                <p className="text-muted-foreground mb-6">
                  We're always looking for venues and organizers to help grow racketlon in the USA. 
                  If you have access to facilities with table tennis, badminton, squash, and tennis courts, 
                  we'd love to hear from you!
                </p>
                <Button data-testid="button-host-tournament">
                  Contact Us About Hosting
                </Button>
              </div>
              <div className="hidden md:block">
                <div className="aspect-video rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                  <Calendar className="h-24 w-24 text-primary/40" />
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </main>
  );
}
