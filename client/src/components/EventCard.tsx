import { Calendar, MapPin, ExternalLink } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import type { Event } from "@shared/schema";
import { cn } from "@/lib/utils";

interface EventCardProps {
  event: Event;
  compact?: boolean;
}

const statusConfig = {
  upcoming: { label: "Upcoming", variant: "secondary" as const },
  registration_open: { label: "Registration Open", variant: "default" as const },
  past: { label: "Completed", variant: "outline" as const },
};

export function EventCard({ event, compact = false }: EventCardProps) {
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
    <Card
      className={cn("overflow-hidden hover-elevate", compact && "flex flex-row")}
      data-testid={`card-event-${event.id}`}
    >
      {event.imageUrl && !compact && (
        <div className="w-full overflow-hidden bg-muted flex items-center justify-center">
          <img
            src={event.imageUrl}
            alt={event.title}
            className="w-full h-auto object-contain"
          />
        </div>
      )}
      
      <div className={cn("flex flex-col flex-1", compact && "py-2")}>
        <CardHeader className={cn("pb-2", compact && "py-2")}>
          <div className="flex items-start justify-between gap-2">
            <div className="space-y-1">
              <h3 className={cn(
                "font-semibold",
                compact ? "text-base" : "text-lg"
              )} style={{ fontFamily: 'var(--font-display)' }}>
                {event.title}
              </h3>
            </div>
            <Badge variant={status.variant} className="shrink-0">
              {status.label}
            </Badge>
          </div>
        </CardHeader>

        <CardContent className={cn("space-y-2 pb-2", compact && "py-0")}>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4 shrink-0" />
            <span>
              {formattedDate}
              {formattedEndDate && ` - ${formattedEndDate}`}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 shrink-0" />
            <span>{event.location}</span>
          </div>
          {!compact && event.description && (
            <p className="text-sm text-muted-foreground">
              {event.description}
            </p>
          )}
          {!compact && event.categories.length > 0 && (
            <div className="flex flex-wrap gap-1 pt-1">
              {event.categories.slice(0, 3).map((category) => (
                <Badge key={category} variant="outline" className="text-xs">
                  {category}
                </Badge>
              ))}
              {event.categories.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{event.categories.length - 3} more
                </Badge>
              )}
            </div>
          )}
        </CardContent>

        {!compact && (
          <CardFooter className="pt-2">
            {event.status === "registration_open" && event.registrationUrl ? (
              <a
                href={event.registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full"
              >
                <Button className="w-full" data-testid={`button-register-${event.id}`}>
                  Register Now
                  <ExternalLink className="h-4 w-4 ml-2" />
                </Button>
              </a>
            ) : event.status === "past" ? (
              <Link href={`/results?event=${event.id}`} className="w-full">
                <Button variant="outline" className="w-full" data-testid={`button-results-${event.id}`}>
                  View Results
                </Button>
              </Link>
            ) : (
              <Link href={`/events/${event.id}`} className="w-full">
                <Button variant="secondary" className="w-full" data-testid={`button-details-${event.id}`}>
                  View Details
                </Button>
              </Link>
            )}
          </CardFooter>
        )}
      </div>
    </Card>
  );
}
