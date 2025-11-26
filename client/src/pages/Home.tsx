import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Calendar, Trophy, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { SportIconsRow } from "@/components/SportIcons";
import { EventCard } from "@/components/EventCard";
import { NewsCard } from "@/components/NewsCard";
import heroImage from "@assets/generated_images/racketlon_player_action_shot.png";
import worldTourImage from "@assets/IMG_7460_1764199204682.jpeg";
import type { Event, NewsArticle, GalleryImage } from "@shared/schema";

function HeroSection() {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Racketlon action"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/70" />
      </div>
      
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center text-white py-20">
        <h1 
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
          style={{ fontFamily: 'var(--font-display)' }}
          data-testid="text-hero-title"
        >
          One Sport to{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-red-400">
            Rule Them All
          </span>
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
          Racketlon combines table tennis, badminton, squash, and tennis into one thrilling competition.
          Join the fastest-growing racket sport in the USA!
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link href="/events">
            <Button size="lg" className="text-base" data-testid="button-hero-events">
              Upcoming Events
              <Calendar className="h-5 w-5 ml-2" />
            </Button>
          </Link>
          <Link href="/about">
            <Button size="lg" variant="outline" className="text-base bg-white/10 backdrop-blur-sm border-white/30 hover:bg-white/20" data-testid="button-hero-about">
              Learn More
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </Link>
        </div>

        <SportIconsRow className="pt-8" />
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 
              className="text-3xl md:text-4xl font-bold mb-6"
              style={{ fontFamily: 'var(--font-display)' }}
              data-testid="text-about-title"
            >
              What is Racketlon?
            </h2>
            <p className="text-lg text-muted-foreground mb-4">
              Racketlon is an exciting sport that combines <strong>four racket sports</strong> into a single match: 
              table tennis, badminton, squash, and tennis. Players compete in all four sports 
              against the same opponent, with the winner being whoever scores the most total points.
            </p>
            <p className="text-lg text-muted-foreground mb-6">
              Each sport is played to 21 points. The sports are always played in the same order, 
              starting with table tennis and ending with tennis. It's the ultimate test of all-around 
              racket skills!
            </p>
            <Link href="/about">
              <Button variant="default" data-testid="button-learn-more">
                Learn More About Racketlon
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <Card className="p-6 text-center hover-elevate">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-2xl font-bold text-primary">1</span>
              </div>
              <h3 className="font-semibold mb-2" style={{ fontFamily: 'var(--font-display)' }}>Table Tennis</h3>
              <p className="text-sm text-muted-foreground">Fast reflexes and spin control</p>
            </Card>
            <Card className="p-6 text-center hover-elevate">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-2xl font-bold text-primary">2</span>
              </div>
              <h3 className="font-semibold mb-2" style={{ fontFamily: 'var(--font-display)' }}>Badminton</h3>
              <p className="text-sm text-muted-foreground">Agility and quick court coverage</p>
            </Card>
            <Card className="p-6 text-center hover-elevate">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-2xl font-bold text-primary">3</span>
              </div>
              <h3 className="font-semibold mb-2" style={{ fontFamily: 'var(--font-display)' }}>Squash</h3>
              <p className="text-sm text-muted-foreground">Endurance and strategy</p>
            </Card>
            <Card className="p-6 text-center hover-elevate">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-2xl font-bold text-primary">4</span>
              </div>
              <h3 className="font-semibold mb-2" style={{ fontFamily: 'var(--font-display)' }}>Tennis</h3>
              <p className="text-sm text-muted-foreground">Power and consistency</p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

function UpcomingEventsSection() {
  const { data: events, isLoading } = useQuery<Event[]>({
    queryKey: ["/api/events"],
  });

  const upcomingEvents = events?.filter(e => e.status !== "past").slice(0, 3);

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
          <div>
            <h2 
              className="text-3xl md:text-4xl font-bold mb-2"
              style={{ fontFamily: 'var(--font-display)' }}
              data-testid="text-events-title"
            >
              Upcoming Events
            </h2>
            <p className="text-muted-foreground">
              Join us at our next tournament and experience the excitement of racketlon!
            </p>
          </div>
          <Link href="/events">
            <Button variant="outline" data-testid="button-all-events">
              View All Events
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </div>

        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="overflow-hidden">
                <Skeleton className="h-48 w-full" />
                <div className="p-4 space-y-3">
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-4 w-2/3" />
                </div>
              </Card>
            ))}
          </div>
        ) : upcomingEvents && upcomingEvents.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <Card className="p-12 text-center">
            <Calendar className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No Upcoming Events</h3>
            <p className="text-muted-foreground mb-4">
              Check back soon for new tournaments and events!
            </p>
            <Link href="/contact">
              <Button variant="outline">Host a Tournament</Button>
            </Link>
          </Card>
        )}
      </div>
    </section>
  );
}

function WorldTourSection() {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <h2 
            className="text-3xl md:text-4xl font-bold mb-2"
            style={{ fontFamily: 'var(--font-display)' }}
            data-testid="text-worldtour-title"
          >
            FIR Racketlon World Tour 2026
          </h2>
          <p className="text-muted-foreground">
            International tournaments and championships across the globe
          </p>
        </div>

        <Card className="overflow-hidden hover-elevate">
          <img 
            src={worldTourImage} 
            alt="FIR Racketlon World Tour 2026 Schedule"
            className="w-full h-auto"
            data-testid="img-worldtour-schedule"
          />
        </Card>
      </div>
    </section>
  );
}

function LatestNewsSection() {
  const { data: news, isLoading } = useQuery<NewsArticle[]>({
    queryKey: ["/api/news"],
  });

  const latestNews = news?.slice(0, 3);

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
          <div>
            <h2 
              className="text-3xl md:text-4xl font-bold mb-2"
              style={{ fontFamily: 'var(--font-display)' }}
              data-testid="text-news-title"
            >
              Latest News
            </h2>
            <p className="text-muted-foreground">
              Stay updated with the latest from USA Racketlon
            </p>
          </div>
          <Link href="/news">
            <Button variant="outline" data-testid="button-all-news">
              All News
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </div>

        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="overflow-hidden">
                <Skeleton className="h-48 w-full" />
                <div className="p-4 space-y-3">
                  <Skeleton className="h-4 w-1/3" />
                  <Skeleton className="h-6 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                </div>
              </Card>
            ))}
          </div>
        ) : latestNews && latestNews.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestNews.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <Card className="p-12 text-center">
            <ImageIcon className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No News Yet</h3>
            <p className="text-muted-foreground">
              Check back soon for updates and announcements!
            </p>
          </Card>
        )}
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-16 md:py-24 bg-primary text-primary-foreground">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <Trophy className="h-16 w-16 mx-auto mb-6 opacity-90" />
        <h2 
          className="text-3xl md:text-4xl font-bold mb-4"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Ready to Join the Racketlon Community?
        </h2>
        <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
          Whether you're a seasoned racket sport athlete or just getting started, 
          there's a place for you in USA Racketlon. Connect with us to find events, 
          training, and fellow enthusiasts!
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/events">
            <Button 
              size="lg" 
              variant="secondary" 
              className="text-base"
              data-testid="button-cta-events"
            >
              Find an Event
            </Button>
          </Link>
          <Link href="/contact">
            <Button 
              size="lg" 
              variant="outline" 
              className="text-base border-primary-foreground/30 hover:bg-primary-foreground/10"
              data-testid="button-cta-contact"
            >
              Contact Us
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <UpcomingEventsSection />
      <WorldTourSection />
      <LatestNewsSection />
      <CTASection />
    </main>
  );
}
