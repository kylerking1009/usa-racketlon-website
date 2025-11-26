import { useQuery } from "@tanstack/react-query";
import { useParams } from "wouter";
import { Newspaper, ArrowLeft } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { NewsCard } from "@/components/NewsCard";
import { Link } from "wouter";
import type { NewsArticle } from "@shared/schema";

export default function News() {
  const { id } = useParams<{ id?: string }>();
  const { data: articles, isLoading } = useQuery<NewsArticle[]>({
    queryKey: ["/api/news"],
  });

  const currentArticle = id ? articles?.find(a => a.id === id) : null;
  const featuredArticle = articles?.[0];
  const otherArticles = articles?.slice(1) || [];

  if (id && currentArticle) {
    const formattedDate = new Date(currentArticle.date).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });

    return (
      <main className="min-h-screen bg-background">
        <section className="py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <Link href="/news" className="mb-6 inline-flex">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to News
              </Button>
            </Link>

            <Card className="overflow-hidden">
              {currentArticle.imageUrl && (
                <div className="w-full overflow-hidden bg-muted flex items-center justify-center max-h-96">
                  <img
                    src={currentArticle.imageUrl}
                    alt={currentArticle.title}
                    className="w-full h-auto object-contain"
                  />
                </div>
              )}

              <div className="p-8">
                <div className="mb-6">
                  <h1
                    className="text-4xl font-bold mb-4"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {currentArticle.title}
                  </h1>
                  <div className="flex items-center gap-4 text-muted-foreground">
                    <span>{currentArticle.author}</span>
                    <span>•</span>
                    <span>{formattedDate}</span>
                  </div>
                </div>

                <div className="prose prose-sm max-w-none mb-8">
                  <p className="text-base leading-relaxed text-foreground whitespace-pre-wrap">
                    {currentArticle.content}
                  </p>
                </div>

                {currentArticle.tags.length > 0 && (
                  <div className="border-t pt-6 flex flex-wrap gap-2">
                    {currentArticle.tags.map((tag) => (
                      <span key={tag} className="text-xs px-3 py-1 bg-muted rounded-full text-muted-foreground">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </Card>
          </div>
        </section>
      </main>
    );
  }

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
