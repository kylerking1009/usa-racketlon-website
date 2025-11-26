import { useQuery } from "@tanstack/react-query";
import { Newspaper } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { NewsCard } from "@/components/NewsCard";
import type { NewsArticle } from "@shared/schema";

export default function News() {
  const { data: articles, isLoading } = useQuery<NewsArticle[]>({
    queryKey: ["/api/news"],
  });

  const featuredArticle = articles?.[0];
  const otherArticles = articles?.slice(1) || [];

  return (
    <main className="min-h-screen bg-background">
      <section className="bg-gradient-to-b from-primary/10 to-background py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <h1 
              className="text-4xl md:text-5xl font-bold mb-4"
              style={{ fontFamily: 'var(--font-display)' }}
              data-testid="text-news-page-title"
            >
              News & Updates
            </h1>
            <p className="text-lg text-muted-foreground">
              Stay up to date with the latest news, tournament recaps, player achievements, 
              and announcements from USA Racketlon.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {isLoading ? (
            <div className="space-y-8">
              <Card className="overflow-hidden">
                <div className="grid md:grid-cols-2">
                  <Skeleton className="h-64 md:h-full" />
                  <div className="p-6 space-y-4">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-8 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-10 w-32" />
                  </div>
                </div>
              </Card>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                  <Card key={i} className="overflow-hidden">
                    <Skeleton className="h-48 w-full" />
                    <div className="p-4 space-y-3">
                      <Skeleton className="h-4 w-24" />
                      <Skeleton className="h-6 w-full" />
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-2/3" />
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          ) : articles && articles.length > 0 ? (
            <div className="space-y-12">
              {featuredArticle && (
                <div>
                  <h2 className="text-lg font-semibold mb-4 text-muted-foreground uppercase tracking-wider">
                    Featured
                  </h2>
                  <NewsCard article={featuredArticle} featured />
                </div>
              )}

              {otherArticles.length > 0 && (
                <div>
                  <h2 className="text-lg font-semibold mb-6 text-muted-foreground uppercase tracking-wider">
                    More News
                  </h2>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {otherArticles.map((article) => (
                      <NewsCard key={article.id} article={article} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Card className="p-12 text-center">
              <Newspaper className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'var(--font-display)' }}>
                No News Articles Yet
              </h3>
              <p className="text-muted-foreground">
                Check back soon for the latest updates and announcements from USA Racketlon!
              </p>
            </Card>
          )}
        </div>
      </section>

      <section className="py-12 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Card className="p-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 
                  className="text-2xl font-bold mb-4"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Stay Connected
                </h2>
                <p className="text-muted-foreground mb-4">
                  Follow us on social media for the latest updates, behind-the-scenes content, 
                  and community highlights. Join the conversation!
                </p>
                <div className="flex gap-4">
                  <a
                    href="https://facebook.com/usaracketlon"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                    data-testid="link-news-facebook"
                  >
                    Facebook
                  </a>
                  <a
                    href="https://instagram.com/usaracketlon"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                    data-testid="link-news-instagram"
                  >
                    Instagram
                  </a>
                </div>
              </div>
              <div className="hidden md:block">
                <div className="aspect-video rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                  <Newspaper className="h-24 w-24 text-primary/40" />
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </main>
  );
}
