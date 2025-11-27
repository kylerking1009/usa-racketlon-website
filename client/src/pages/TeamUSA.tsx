import { Trophy, Award } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function TeamUSA() {
  return (
    <main className="min-h-screen bg-background">
      <section className="bg-gradient-to-b from-primary/10 to-background py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <h1 
              className="text-4xl md:text-5xl font-bold mb-4"
              style={{ fontFamily: 'var(--font-display)' }}
              data-testid="text-team-usa-page-title"
            >
              Team USA
            </h1>
            <p className="text-lg text-muted-foreground">
              Representing the United States on the international racketlon stage.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
          {/* 2025 Team */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Trophy className="h-8 w-8 text-primary" />
              <h2 
                className="text-3xl font-bold"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                2025 USA Team - World Championships
              </h2>
            </div>
            <Card className="p-8">
              <CardContent className="space-y-4">
                <p className="text-muted-foreground font-semibold text-primary">
                  Team USA Debuts in the World Cup!
                </p>
                <p className="text-muted-foreground">
                  We sent our largest contingent to Rotterdam and everyone had a blast! 
                  One of our teams pulled off a miraculous win over Switzerland, winning by a single point, 143-142 - 
                  every point truly counts! Thanks to the heroics of our youngest player, Kyler!
                  <a 
                    href="https://www.racketlon.net/2025/07/29/usa-debuts-in-the-world-cup/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-primary hover:underline ml-1"
                  >
                    Read more
                  </a>
                </p>
              </CardContent>
            </Card>
          </div>

          {/* 2024 Team */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Trophy className="h-8 w-8 text-primary" />
              <h2 
                className="text-3xl font-bold"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                2024 USA Team
              </h2>
            </div>
            <Card className="p-8">
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Team USA came back to Rotterdam and secured their best ever finish in the Nations Cup! 
                  Securing silver after a tightly contested final vs. Germany! 
                  <a 
                    href="https://www.racketlon.net/2024/08/10/nations-cup-round-up-germany-2-triumph-after-epic-final/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-primary hover:underline ml-1"
                  >
                    Read more
                  </a>
                </p>
                <p className="text-muted-foreground">
                  We also sent a 2nd team (for the first time ever!) to compete in the Challenge Cup. 
                  They beat teams from Hong Kong and Germany in the consolation after a narrow defeat to Norway.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* 2023 Team */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Award className="h-8 w-8 text-primary" />
              <h2 
                className="text-3xl font-bold"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                2023 USA Team
              </h2>
            </div>
            <Card className="p-8">
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  After a successful gold in the Challenge Cup last year, we were promoted to the Nations Cup 
                  at the Team World Championships in 2023. This year they were hosted at the beautiful Victoria Club in Rotterdam. 
                  We played some powerhouse countries, narrowly beating Germany and France in the group stage, before losing a nail 
                  biter to the runner up, Great Britain.
                </p>
                <p className="text-muted-foreground">
                  We battled against the France 2nd team for bronze and emerged victorious during an electric night match 
                  coming down to the final frame of tennis. This was our best ever showing on the world stage. 
                  Excited to come back even stronger next year!
                </p>
              </CardContent>
            </Card>
          </div>

          {/* 2022 Team */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Trophy className="h-8 w-8 text-primary" />
              <h2 
                className="text-3xl font-bold"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                2022 USA Team - Gold Medal Winners!
              </h2>
            </div>
            <Card className="p-8">
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <p className="text-muted-foreground font-semibold">
                    The first USA team to secure a medal and it's golden!
                  </p>
                  <p className="text-muted-foreground">
                    The team took out Romania, Great Britain, and Hong Kong in an epic Challenge Cup final in Graz, Austria. 
                    We are so proud! Check out this brief 
                    <a 
                      href="https://www.youtube.com/watch?v=LvBV1xlGnDY" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-primary hover:underline ml-1"
                    >
                      interview
                    </a>
                    , conducted by the European Union, to see highlights of the World Cup and some words from our USA team captain, Patrick Moran.
                  </p>
                </div>
                <div className="border-t pt-6">
                  <h3 className="font-semibold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
                    Team Members (6 NYC-based players):
                  </h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• <strong>Stephanie Chung</strong></li>
                    <li>• <strong>Patrick Moran</strong> (Captain)</li>
                    <li>• <strong>Joanne Schickerling</strong></li>
                    <li>• <strong>Alex Porush</strong> - Debut on the Racketlon World Tour</li>
                    <li>• <strong>Noel Mathew</strong> - Debut on Team USA</li>
                    <li>• <strong>Shree Dhond</strong> - 2nd Team USA appearance</li>
                  </ul>
                </div>
                <p className="text-sm text-muted-foreground italic">
                  For Alex and Joanne, this was their debut on the Racketlon World Tour. Noel and Steph looked to build upon 
                  their international success by representing the national team for the first time. Shree returned to represent 
                  the stars and stripes for a 2nd time after being part of the team that finished 4th in the Challenge Cup back 
                  in 2019. Pat returns for his 3rd Team World Team Event.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* 2019 Team */}
          <div className="space-y-6">
            <h2 
              className="text-3xl font-bold"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              2019 USA Team
            </h2>
            <Card className="p-8">
              <CardContent className="space-y-6">
                <p className="text-muted-foreground">
                  The Racketlon World Championships were held in Leipzig, Germany, from November 19th-24th. 
                  Team USA was represented by five fierce competitors. The US finished 4th in the Challenger Cup.
                </p>
                <div className="grid md:grid-cols-2 gap-6">
                  <Card className="p-4 bg-muted">
                    <h4 className="font-bold" style={{ fontFamily: 'var(--font-display)' }}>Patrick Moran – Captain</h4>
                    <p className="text-sm text-muted-foreground mt-2">2nd World Championship Appearance</p>
                    <p className="text-sm text-muted-foreground">Hometown: Detroit, MI</p>
                    <p className="text-sm text-muted-foreground">Sport(s): Any and all racket sports</p>
                  </Card>
                  <Card className="p-4 bg-muted">
                    <h4 className="font-bold" style={{ fontFamily: 'var(--font-display)' }}>Katrin Maldre</h4>
                    <p className="text-sm text-muted-foreground mt-2">3rd World Championship Appearance</p>
                    <p className="text-sm text-muted-foreground">Hometown: Chicago, IL</p>
                    <p className="text-sm text-muted-foreground">Sport(s): Table Tennis & Tennis</p>
                  </Card>
                  <Card className="p-4 bg-muted">
                    <h4 className="font-bold" style={{ fontFamily: 'var(--font-display)' }}>Emil Patel</h4>
                    <p className="text-sm text-muted-foreground mt-2">2nd World Championship Appearance</p>
                    <p className="text-sm text-muted-foreground">Hometown: East Hanover, NJ</p>
                    <p className="text-sm text-muted-foreground">Sport: Squash</p>
                  </Card>
                  <Card className="p-4 bg-muted">
                    <h4 className="font-bold" style={{ fontFamily: 'var(--font-display)' }}>Steve de Luca</h4>
                    <p className="text-sm text-muted-foreground mt-2">1st World Championship Appearance</p>
                    <p className="text-sm text-muted-foreground">Hometown: Chicago, IL</p>
                    <p className="text-sm text-muted-foreground">Sport(s): Badminton, Squash & Tennis</p>
                  </Card>
                  <Card className="p-4 bg-muted">
                    <h4 className="font-bold" style={{ fontFamily: 'var(--font-display)' }}>Shree Dhond</h4>
                    <p className="text-sm text-muted-foreground mt-2">1st World Championship Appearance</p>
                    <p className="text-sm text-muted-foreground">Hometown: Easton, CT</p>
                    <p className="text-sm text-muted-foreground">Sport: Table Tennis</p>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 2018 Team */}
          <div className="space-y-6">
            <h2 
              className="text-3xl font-bold"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              2018 USA Team
            </h2>
            <Card className="p-8">
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  In 2018, the US sent their 2nd ever team to the World Team Championships in Zurich, Switzerland. 
                  We beat teams from France and Switzerland. Sadly, we were defeated by the eventual winners of our 
                  Division (the Netherlands). However, we were proud of the results and look forward to being even stronger 
                  in the years to come!
                </p>
                <p className="text-muted-foreground font-semibold text-primary">
                  Notable Achievement: Katrin Maldre won the title for O-55 Women's World Champion!
                </p>
                <p className="text-sm text-muted-foreground italic">
                  Team members included: Tatum LeClair, Shona Kerr, Patrick Moran, Emil Patel, Katrin Maldre, and Vabuk Pahari.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* 2012 Team */}
          <div className="space-y-6">
            <h2 
              className="text-3xl font-bold"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              2012 USA Team - Historic First
            </h2>
            <Card className="p-8">
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  This was the first ever US National Team and they came 11th overall at the Championships in Sofia, Bulgaria. 
                  <a 
                    href="http://newsletter.blogs.wesleyan.edu/2013/03/11/racketlonworld/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-primary hover:underline ml-1"
                  >
                    Read more
                  </a>
                </p>
                <p className="text-sm text-muted-foreground italic">
                  Team members included: Shona Kerr, Tim Schade, Robert Troyer, Max Bevilacqua, Ethan Moritz, and Katrin Maldre.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Card className="p-8 md:p-12">
            <div className="text-center">
              <h2 
                className="text-2xl md:text-3xl font-bold mb-4"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Interested in Representing Team USA?
              </h2>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Racketlon is growing in the United States, and we're always looking for talented players to represent 
                the nation on the world stage. Contact us to learn more about Team USA opportunities!
              </p>
              <Link href="/contact">
                <Button size="lg" data-testid="button-team-usa-contact">
                  Get in Touch
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>
    </main>
  );
}
