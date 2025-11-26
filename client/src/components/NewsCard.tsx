import { Link } from "wouter";
import { Calendar, ArrowRight } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { NewsArticle } from "@shared/schema";

interface NewsCardProps {
  article: NewsArticle;
  featured?: boolean;
}

export function NewsCard({ article, featured = false }: NewsCardProps) {
  const formattedDate = new Date(article.date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  if (featured) {
    return (
      <Card className="overflow-hidden hover-elevate" data-testid={`card-news-featured-${article.id}`}>
        <div className="grid md:grid-cols-2">
          {article.imageUrl && (
            <div className="aspect-video md:aspect-auto md:h-full overflow-hidden">
              <img
                src={article.imageUrl}
                alt={article.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}
          <div className="flex flex-col">
            <CardHeader>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                <Calendar className="h-4 w-4" />
                <span>{formattedDate}</span>
              </div>
              <h2 className="text-2xl font-bold leading-tight" style={{ fontFamily: 'var(--font-display)' }}>
                {article.title}
              </h2>
            </CardHeader>
            <CardContent className="flex-1">
              <p className="text-muted-foreground">{article.excerpt}</p>
              {article.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-4">
                  {article.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              )}
            </CardContent>
            <CardFooter>
              <Link href={`/news/${article.id}`}>
                <Button variant="default" data-testid={`button-read-more-${article.id}`}>
                  Read More
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </CardFooter>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden hover-elevate flex flex-col h-full" data-testid={`card-news-${article.id}`}>
      {article.imageUrl && (
        <div className="aspect-video overflow-hidden">
          <img
            src={article.imageUrl}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <CardHeader className="pb-2">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
          <Calendar className="h-4 w-4" />
          <span>{formattedDate}</span>
        </div>
        <h3 className="text-lg font-semibold leading-tight line-clamp-2" style={{ fontFamily: 'var(--font-display)' }}>
          {article.title}
        </h3>
      </CardHeader>
      <CardContent className="flex-1 pb-2">
        <p className="text-sm text-muted-foreground line-clamp-3">{article.excerpt}</p>
      </CardContent>
      <CardFooter>
        <Link href={`/news/${article.id}`} className="w-full">
          <Button variant="ghost" className="w-full justify-between" data-testid={`button-read-${article.id}`}>
            Read More
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
