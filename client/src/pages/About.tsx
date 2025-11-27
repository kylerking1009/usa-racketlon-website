import { Link } from "wouter";
import { ArrowRight, Users, Trophy, Globe, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { TableTennisIcon, BadmintonIcon, SquashIcon, TennisIcon } from "@/components/SportIcons";

export default function About() {
  return (
    <main className="min-h-screen bg-background">
      <section className="bg-gradient-to-b from-primary/10 to-background py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <h1 
              className="text-4xl md:text-5xl font-bold mb-4"
              style={{ fontFamily: 'var(--font-display)' }}
              data-testid="text-about-page-title"
            >
              About Racketlon
            </h1>
            <p className="text-lg text-muted-foreground">
              Discover the ultimate test of racket sport skills - combining four sports 
              into one thrilling competition.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-6">
              <div>
                <h2 
                  className="text-3xl font-bold mb-6"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  What is Racketlon?
                </h2>
                <div className="prose prose-lg text-muted-foreground space-y-4">
                  <p>
                    Racketlon is a unique combination sport where players compete in 
                    <strong> table tennis, badminton, squash, and tennis</strong> against 
                    the same opponent in a single match. It's the ultimate test of all-around 
                    racket sport ability!
                  </p>
                  <p>
                    The concept is simple: play each sport to 21 points, then add up your 
                    total score across all four. The player with the most points wins. 
                    This format rewards versatility and creates exciting comebacks.
                  </p>
                  <p>
                    Whether you're a specialist in one sport or a jack-of-all-trades, 
                    racketlon offers a unique competitive experience that will challenge 
                    and delight you.
                  </p>
                </div>
              </div>
              <div className="aspect-video w-full rounded-lg overflow-hidden">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/7ADlmDdT2R4"
                  title="What is Racketlon?"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                  data-testid="embed-youtube-racketlon-video"
                />
              </div>
            </div>

            <Card className="p-6">
              <h3 
                className="text-xl font-bold mb-6 text-center"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                The Four Sports
              </h3>
              <div className="space-y-6">
                <div className="flex items-center gap-4 p-4 rounded-lg bg-muted/50">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <TableTennisIcon className="text-primary" size={28} />
                  </div>
                  <div>
                    <h4 className="font-semibold" style={{ fontFamily: 'var(--font-display)' }}>1. Table Tennis</h4>
                    <p className="text-sm text-muted-foreground">Fast-paced action to start the match</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-lg bg-muted/50">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <BadmintonIcon className="text-primary" size={28} />
                  </div>
                  <div>
                    <h4 className="font-semibold" style={{ fontFamily: 'var(--font-display)' }}>2. Badminton</h4>
                    <p className="text-sm text-muted-foreground">Speed and agility on the court</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-lg bg-muted/50">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <SquashIcon className="text-primary" size={28} />
                  </div>
                  <div>
                    <h4 className="font-semibold" style={{ fontFamily: 'var(--font-display)' }}>3. Squash</h4>
                    <p className="text-sm text-muted-foreground">Strategy and endurance in the box</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-lg bg-muted/50">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <TennisIcon className="text-primary" size={28} />
                  </div>
                  <div>
                    <h4 className="font-semibold" style={{ fontFamily: 'var(--font-display)' }}>4. Tennis</h4>
                    <p className="text-sm text-muted-foreground">Power and precision to finish</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 
              className="text-3xl font-bold mb-4"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              How Scoring Works
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Understanding racketlon scoring is simple once you know the basics.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-2xl font-bold text-primary font-mono">21</span>
              </div>
              <h3 className="font-semibold mb-2" style={{ fontFamily: 'var(--font-display)' }}>
                Points Per Sport
              </h3>
              <p className="text-sm text-muted-foreground">
                Each sport is played to 21 points. If tied at 20-20, play continues until 
                someone leads by 2 points (max 22).
              </p>
            </Card>
            <Card className="p-6 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-2xl font-bold text-primary font-mono">+</span>
              </div>
              <h3 className="font-semibold mb-2" style={{ fontFamily: 'var(--font-display)' }}>
                Total Points
              </h3>
              <p className="text-sm text-muted-foreground">
                Add up all points from all four sports. The player with the highest 
                total wins the match.
              </p>
            </Card>
            <Card className="p-6 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <Trophy className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2" style={{ fontFamily: 'var(--font-display)' }}>
                Gummiarm
              </h3>
              <p className="text-sm text-muted-foreground">
                Final point to determine the winner if the four rounds results in a tie.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 
              className="text-3xl font-bold mb-4"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              About USA Racketlon
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Growing the sport of racketlon across the United States.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6 hover-elevate">
              <Users className="h-10 w-10 text-primary mb-4" />
              <h3 className="font-semibold mb-2" style={{ fontFamily: 'var(--font-display)' }}>
                Community
              </h3>
              <p className="text-sm text-muted-foreground">
                A growing community of players from coast to coast, united by their love of racket sports.
              </p>
            </Card>
            <Card className="p-6 hover-elevate">
              <Trophy className="h-10 w-10 text-primary mb-4" />
              <h3 className="font-semibold mb-2" style={{ fontFamily: 'var(--font-display)' }}>
                Tournaments
              </h3>
              <p className="text-sm text-muted-foreground">
                Regular tournaments across the USA, from casual fun days to World Tour events.
              </p>
            </Card>
            <Card className="p-6 hover-elevate">
              <Globe className="h-10 w-10 text-primary mb-4" />
              <h3 className="font-semibold mb-2" style={{ fontFamily: 'var(--font-display)' }}>
                International
              </h3>
              <p className="text-sm text-muted-foreground">
                Member of the Federation of International Racketlon since 2006, competing globally.
              </p>
            </Card>
            <Card className="p-6 hover-elevate">
              <Target className="h-10 w-10 text-primary mb-4" />
              <h3 className="font-semibold mb-2" style={{ fontFamily: 'var(--font-display)' }}>
                Mission
              </h3>
              <p className="text-sm text-muted-foreground">
                To promote and develop racketlon throughout the United States at all skill levels.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 
            className="text-3xl font-bold mb-4"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Ready to Try Racketlon?
          </h2>
          <p className="text-lg text-primary-foreground/90 mb-8">
            Whether you're a seasoned pro or picking up a racket for the first time, 
            there's a place for you in the racketlon community.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/events">
              <Button 
                size="lg" 
                variant="secondary"
                data-testid="button-about-find-event"
              >
                Find an Event
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button 
                size="lg" 
                variant="outline"
                className="border-primary-foreground/30 hover:bg-primary-foreground/10"
                data-testid="button-about-contact"
              >
                Get in Touch
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
