import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Image as ImageIcon, Filter } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { GalleryGrid } from "@/components/GalleryGrid";
import type { GalleryImage } from "@shared/schema";

export default function Gallery() {
  const [selectedEvent, setSelectedEvent] = useState<string>("all");

  const { data: images, isLoading } = useQuery<GalleryImage[]>({
    queryKey: ["/api/gallery"],
  });

  const events = images 
    ? [...new Set(images.filter(i => i.eventName).map(i => i.eventName!))]
    : [];

  const filteredImages = images?.filter(
    i => selectedEvent === "all" || i.eventName === selectedEvent
  ) || [];

  return (
    <main className="min-h-screen bg-background">
      <section className="bg-gradient-to-b from-primary/10 to-background py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <h1 
              className="text-4xl md:text-5xl font-bold mb-4"
              style={{ fontFamily: 'var(--font-display)' }}
              data-testid="text-gallery-page-title"
            >
              Photo Gallery
            </h1>
            <p className="text-lg text-muted-foreground">
              Browse photos from USA Racketlon tournaments and events. 
              Relive the excitement and see our community in action!
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <h2 className="text-xl font-semibold" style={{ fontFamily: 'var(--font-display)' }}>
              All Photos
              {filteredImages.length > 0 && (
                <span className="text-muted-foreground font-normal ml-2">
                  ({filteredImages.length})
                </span>
              )}
            </h2>
            <div className="flex items-center gap-4">
              <Select value={selectedEvent} onValueChange={setSelectedEvent}>
                <SelectTrigger className="w-56" data-testid="select-event">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Filter by event" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Events</SelectItem>
                  {events.map((event) => (
                    <SelectItem key={event} value={event}>
                      {event}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <Skeleton key={i} className="aspect-square rounded-lg" />
              ))}
            </div>
          ) : filteredImages.length > 0 ? (
            <GalleryGrid images={filteredImages} columns={4} />
          ) : (
            <Card className="p-12 text-center">
              <ImageIcon className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'var(--font-display)' }}>
                No Photos Found
              </h3>
              <p className="text-muted-foreground">
                {selectedEvent === "all" 
                  ? "Photos from upcoming tournaments will be added here."
                  : "No photos found for the selected event."}
              </p>
            </Card>
          )}
        </div>
      </section>

      <section className="py-12 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Card className="p-8 text-center">
            <h2 
              className="text-2xl font-bold mb-4"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Have Photos to Share?
            </h2>
            <p className="text-muted-foreground mb-4 max-w-xl mx-auto">
              If you have photos from a USA Racketlon event that you'd like to share, 
              we'd love to feature them in our gallery! Send them to us via email.
            </p>
            <a href="mailto:usaracketlon@gmail.com?subject=Photo%20Submission">
              <span className="text-primary hover:underline">usaracketlon@gmail.com</span>
            </a>
          </Card>
        </div>
      </section>
    </main>
  );
}
