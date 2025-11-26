import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { Calendar, MapPin, ArrowLeft, ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import type { Event } from "@shared/schema";

export default function EventDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: events, isLoading } = useQuery<Event[]>({
    queryKey: ["/api/events"],
  });

  const event = events?.find((e) => e.id === id);

  if (isLoading) {
    return (
      <main className="min-h-screen bg-background">
        <section className="py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <Skeleton className="h-8 w-32 mb-6" />
            <Skeleton className="h-96 w-full mb-6" />
            <Skeleton className="h-6 w-3/4 mb-4" />
            <Skeleton className="h-4 w-full mb-2" />
            <Skeleton className="h-4 w-full mb-2" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </section>
      </main>
    );
  }

  if (!event) {
    return (
      <main className="min-h-screen bg-background">
        <section className="py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <Link href="/events" className="mb-6 inline-flex">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Events
              </Button>
            </Link>
            <Card className="p-12 text-center">
              <h2 className="text-2xl font-bold mb-4">Event Not Found</h2>
              <p className="text-muted-foreground mb-6">
                The event you're looking for doesn't exist.
              </p>
              <Link href="/events">
                <Button>Return to Events</Button>
              </Link>
            </Card>
          </div>
        </section>
      </main>
    );
  }

  const statusConfig = {
    upcoming: { label: "Upcoming", variant: "secondary" as const },
    registration_open: { label: "Registration Open", variant: "default" as const },
    past: { label: "Completed", variant: "outline" as const },
  };

  const status = statusConfig[event.status];
  const formattedDate = new Date(event.date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const formattedEndDate = event.endDate
    ? new Date(event.endDate).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : null;

  return (
    <main className="min-h-screen bg-background">
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Link href="/events" className="mb-6 inline-flex">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Events
            </Button>
          </Link>

          <Card className="overflow-hidden">
            {event.imageUrl && (
              <div className="w-full overflow-hidden bg-muted flex items-center justify-center max-h-96">
                <img
                  src={event.imageUrl}
                  alt={event.title}
                  className="w-full h-auto object-contain"
                />
              </div>
            )}

            <div className="p-8">
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <h1
                    className="text-4xl font-bold mb-2"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {event.title}
                  </h1>
                  <Badge variant={status.variant} className="text-base px-3 py-1">
                    {status.label}
                  </Badge>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3 text-lg">
                  <Calendar className="h-5 w-5 text-primary shrink-0" />
                  <div>
                    <span className="font-semibold">{formattedDate}</span>
                    {formattedEndDate && (
                      <span className="text-muted-foreground"> - {formattedEndDate}</span>
                    )}
                  </div>
                </div>
                <div className="flex items-start gap-3 text-lg">
                  <MapPin className="h-5 w-5 text-primary shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold">{event.location}</div>
                    {event.venue && (
                      <div className="text-muted-foreground">{event.venue}</div>
                    )}
                  </div>
                </div>
              </div>

              {event.description && (
                <div className="mb-8">
                  <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
                    About This Event
                  </h2>
                  <p className="text-base leading-relaxed text-foreground whitespace-pre-wrap">
                    {event.description}
                  </p>
                </div>
              )}

              {event.categories.length > 0 && (
                <div className="mb-8">
                  <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
                    Categories
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {event.categories.map((category) => (
                      <Badge key={category} variant="outline" className="text-base px-3 py-2">
                        {category}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              <div className="border-t pt-8 flex gap-4">
                {event.status === "registration_open" && event.registrationUrl ? (
                  <a
                    href={event.registrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button size="lg" className="gap-2">
                      Register Now
                      <ExternalLink className="h-5 w-5" />
                    </Button>
                  </a>
                ) : event.status === "past" ? (
                  <Link href={`/results?event=${event.id}`}>
                    <Button size="lg" variant="outline">
                      View Results
                    </Button>
                  </Link>
                ) : null}
              </div>
            </div>
          </Card>
        </div>
      </section>
    </main>
  );
}
