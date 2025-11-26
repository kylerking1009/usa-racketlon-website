import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Trophy } from "lucide-react";
import type { TournamentResult, MatchResult } from "@shared/schema";
import { cn } from "@/lib/utils";

interface ResultsTableProps {
  result: TournamentResult;
}

function MatchCard({ match, index }: { match: MatchResult; index: number }) {
  const isPlayer1Winner = match.winner === "player1";
  
  return (
    <AccordionItem value={`match-${index}`} className="border-none">
      <AccordionTrigger className="hover:no-underline py-3 px-4 rounded-lg hover:bg-muted/50">
        <div className="flex items-center justify-between w-full pr-4">
          <div className="flex items-center gap-3">
            <span className="text-xs text-muted-foreground font-mono w-6">#{index + 1}</span>
            <div className="flex items-center gap-2">
              <span className={cn(
                "font-medium",
                isPlayer1Winner && "text-primary"
              )}>
                {match.player1}
              </span>
              {isPlayer1Winner && <Trophy className="h-4 w-4 text-primary" />}
            </div>
            <span className="text-muted-foreground">vs</span>
            <div className="flex items-center gap-2">
              <span className={cn(
                "font-medium",
                !isPlayer1Winner && "text-primary"
              )}>
                {match.player2}
              </span>
              {!isPlayer1Winner && <Trophy className="h-4 w-4 text-primary" />}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className={cn(
              "font-mono text-lg font-bold",
              isPlayer1Winner ? "text-primary" : "text-muted-foreground"
            )}>
              {match.total.player1}
            </span>
            <span className="text-muted-foreground">-</span>
            <span className={cn(
              "font-mono text-lg font-bold",
              !isPlayer1Winner ? "text-primary" : "text-muted-foreground"
            )}>
              {match.total.player2}
            </span>
          </div>
        </div>
      </AccordionTrigger>
      <AccordionContent>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 px-10 py-2">
          <div className="bg-muted/30 rounded-lg p-3 text-center">
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Table Tennis</p>
            <p className="font-mono font-semibold">
              <span className={cn(match.scores.tableTennis.player1 > match.scores.tableTennis.player2 && "text-primary")}>
                {match.scores.tableTennis.player1}
              </span>
              <span className="text-muted-foreground mx-1">-</span>
              <span className={cn(match.scores.tableTennis.player2 > match.scores.tableTennis.player1 && "text-primary")}>
                {match.scores.tableTennis.player2}
              </span>
            </p>
          </div>
          <div className="bg-muted/30 rounded-lg p-3 text-center">
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Badminton</p>
            <p className="font-mono font-semibold">
              <span className={cn(match.scores.badminton.player1 > match.scores.badminton.player2 && "text-primary")}>
                {match.scores.badminton.player1}
              </span>
              <span className="text-muted-foreground mx-1">-</span>
              <span className={cn(match.scores.badminton.player2 > match.scores.badminton.player1 && "text-primary")}>
                {match.scores.badminton.player2}
              </span>
            </p>
          </div>
          <div className="bg-muted/30 rounded-lg p-3 text-center">
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Squash</p>
            <p className="font-mono font-semibold">
              <span className={cn(match.scores.squash.player1 > match.scores.squash.player2 && "text-primary")}>
                {match.scores.squash.player1}
              </span>
              <span className="text-muted-foreground mx-1">-</span>
              <span className={cn(match.scores.squash.player2 > match.scores.squash.player1 && "text-primary")}>
                {match.scores.squash.player2}
              </span>
            </p>
          </div>
          <div className="bg-muted/30 rounded-lg p-3 text-center">
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Tennis</p>
            <p className="font-mono font-semibold">
              <span className={cn(match.scores.tennis.player1 > match.scores.tennis.player2 && "text-primary")}>
                {match.scores.tennis.player1}
              </span>
              <span className="text-muted-foreground mx-1">-</span>
              <span className={cn(match.scores.tennis.player2 > match.scores.tennis.player1 && "text-primary")}>
                {match.scores.tennis.player2}
              </span>
            </p>
          </div>
        </div>
      </AccordionContent>
    </AccordionItem>
  );
}

export function ResultsTable({ result }: ResultsTableProps) {
  const formattedDate = new Date(result.date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <Card data-testid={`results-${result.id}`}>
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <CardTitle className="text-xl" style={{ fontFamily: 'var(--font-display)' }}>
            {result.eventTitle}
          </CardTitle>
          <Badge variant="outline">{result.category}</Badge>
        </div>
        <p className="text-sm text-muted-foreground">
          {formattedDate} &bull; {result.location}
        </p>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="space-y-1">
          {result.matches.map((match, index) => (
            <MatchCard key={index} match={match} index={index} />
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}
