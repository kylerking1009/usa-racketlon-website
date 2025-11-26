import { useQuery } from "@tanstack/react-query";
import { Trophy, Search } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ResultsTable } from "@/components/ResultsTable";
import type { TournamentResult } from "@shared/schema";
import { useState } from "react";
import { useLocation } from "wouter";

export default function Results() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [, params] = useLocation();
  
  // Get event ID from URL params if present
  const searchParams = new URLSearchParams(window.location.search);
  const eventId = searchParams.get("event");

  const { data: results, isLoading } = useQuery<TournamentResult[]>({
    queryKey: ["/api/results"],
  });

  // Filter by event ID first (if provided), then by category
  const eventFilteredResults = eventId 
    ? results?.filter(r => r.eventId === eventId) || []
    : results || [];

  const categories = eventFilteredResults
    ? [...new Set(eventFilteredResults.map(r => r.category))]
    : [];

  const filteredResults = eventFilteredResults?.filter(
    r => selectedCategory === "all" || r.category === selectedCategory
  ) || [];

  return (
    <main className="min-h-screen bg-background">
      <section className="bg-gradient-to-b from-primary/10 to-background py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <h1 
              className="text-4xl md:text-5xl font-bold mb-4"
              style={{ fontFamily: 'var(--font-display)' }}
              data-testid="text-results-page-title"
            >
              Tournament Results
            </h1>
            <p className="text-lg text-muted-foreground">
              View detailed match results from USA Racketlon tournaments. 
              See sport-by-sport scores and total points for every match.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <h2 className="text-xl font-semibold" style={{ fontFamily: 'var(--font-display)' }}>
              All Results
            </h2>
            <div className="flex items-center gap-4">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-48" data-testid="select-category">
                  <SelectValue placeholder="Filter by category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {isLoading ? (
            <div className="space-y-6">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="p-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <div className="space-y-2">
                        <Skeleton className="h-6 w-64" />
                        <Skeleton className="h-4 w-48" />
                      </div>
                      <Skeleton className="h-6 w-24" />
                    </div>
                    <div className="space-y-2">
                      <Skeleton className="h-12 w-full" />
                      <Skeleton className="h-12 w-full" />
                      <Skeleton className="h-12 w-full" />
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          ) : filteredResults.length > 0 ? (
            <div className="space-y-6">
              {filteredResults.map((result) => (
                <ResultsTable key={result.id} result={result} />
              ))}
            </div>
          ) : (
            <Card className="p-12 text-center">
              <Trophy className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'var(--font-display)' }}>
                No Results Found
              </h3>
              <p className="text-muted-foreground">
                {selectedCategory === "all" 
                  ? "Tournament results will appear here after events are completed."
                  : "No results found for the selected category."}
              </p>
            </Card>
          )}
        </div>
      </section>

      <section className="py-12 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Card className="p-8">
            <div className="text-center max-w-2xl mx-auto">
              <h2 
                className="text-2xl font-bold mb-4"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Understanding Racketlon Scoring
              </h2>
              <div className="text-muted-foreground space-y-4 text-left">
                <p>
                  In racketlon, each sport is played to <strong>21 points</strong> (win by 2 if tied at 20-20, 
                  up to a maximum of 22 points). The four sports are always played in this order:
                </p>
                <ol className="list-decimal list-inside space-y-1">
                  <li>Table Tennis</li>
                  <li>Badminton</li>
                  <li>Squash</li>
                  <li>Tennis</li>
                </ol>
                <p>
                  The winner is the player with the <strong>most total points</strong> across all four sports. 
                  If a player is mathematically unable to catch up, the match ends early (called a "Gummiarm point").
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </main>
  );
}
