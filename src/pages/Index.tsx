import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useArticles } from '@/hooks/useArticles';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import TVPlayer from '@/components/TVPlayer';
import ArticleCard from '@/components/ArticleCard';
import ArticleDetailDialog from '@/components/ArticleDetailDialog';
import LoginForm from '@/components/LoginForm';
import AdminDashboard from '@/components/AdminDashboard';
import Courses from '@/components/Courses';
import Gallery from '@/components/Gallery';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tv2, Newspaper, Users, Award } from 'lucide-react';
import { Article } from '@/types/article';

const Index = () => {
  const [showAdmin, setShowAdmin] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [isArticleDialogOpen, setIsArticleDialogOpen] = useState(false);
  const { user, loading: authLoading } = useAuth();
  const { articles, loading: articlesLoading } = useArticles();

  const handleAdminClick = () => setShowAdmin(true);
  const handleBackToSite = () => setShowAdmin(false);

  if (showAdmin) {
    if (authLoading) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-milestone-blue mx-auto mb-4"></div>
            <p>Loading…</p>
          </div>
        </div>
      );
    }
    if (!user) return <LoginForm onSuccess={() => {}} />;
    return <AdminDashboard onBackToSite={handleBackToSite} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar onAdminClick={handleAdminClick} />

      {/* ── Hero / TV Player ── */}
      <section id="home" className="hero-section py-16 md:py-24 relative overflow-hidden">
        {/* Decorative background blobs */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-milestone-blue/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-milestone-cyan/20 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10">
          <TVPlayer />
        </div>
      </section>

      {/* ── Features ── */}
      <section id="about" className="py-20 bg-background relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <span className="inline-block text-xs font-bold tracking-widest text-milestone-blue uppercase mb-3 px-4 py-1 bg-milestone-blue/10 rounded-full">
              Why Milestone TV?
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-milestone-navy mb-4">
              More Than Just Television
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Your premier destination for educational content, inspiring stories, and community connection — now on live TV.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <Tv2 className="h-10 w-10 text-milestone-blue" />,
                title: 'Live TV',
                desc: '24/7 live educational TV programming with quality visual content for our community.',
                accent: 'border-t-milestone-blue',
              },
              {
                icon: <Newspaper className="h-10 w-10 text-milestone-cyan" />,
                title: 'Latest Articles',
                desc: 'Stay informed with our latest news, educational content, and inspiring stories.',
                accent: 'border-t-milestone-cyan',
              },
              {
                icon: <Users className="h-10 w-10 text-milestone-red" />,
                title: 'Community Focus',
                desc: 'Connecting our community through shared learning experiences and growth.',
                accent: 'border-t-milestone-red',
              },
              {
                icon: <Award className="h-10 w-10 text-milestone-orange" />,
                title: 'Quality Education',
                desc: 'Learn, grow, and thrive with our educational programming and resources.',
                accent: 'border-t-milestone-orange',
              },
            ].map((f) => (
              <Card
                key={f.title}
                className={`text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-t-4 ${f.accent} group`}
              >
                <CardHeader>
                  <div className="mx-auto mb-3 w-16 h-16 rounded-2xl bg-muted/60 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    {f.icon}
                  </div>
                  <CardTitle className="text-milestone-navy">{f.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{f.desc}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── Courses ── */}
      <Courses />

      {/* ── Articles ── */}
      <section id="articles" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <span className="inline-block text-xs font-bold tracking-widest text-milestone-blue uppercase mb-3 px-4 py-1 bg-milestone-blue/10 rounded-full">
              Stay Informed
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-milestone-navy mb-4">
              Latest News &amp; Articles
            </h2>
            <p className="text-lg text-muted-foreground">
              The latest stories and educational content from Milestone TV.
            </p>
          </div>

          {articlesLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-milestone-blue mx-auto mb-4"></div>
              <p>Loading articles…</p>
            </div>
          ) : articles.length === 0 ? (
            <div className="text-center py-12">
              <Newspaper className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-milestone-navy mb-2">No Articles Yet</h3>
              <p className="text-muted-foreground">Check back soon for the latest news and educational content!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles.slice(0, 6).map((article) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  onReadMore={() => {
                    setSelectedArticle(article);
                    setIsArticleDialogOpen(true);
                  }}
                />
              ))}
            </div>
          )}

          {articles.length > 6 && (
            <div className="text-center mt-10">
              <Button variant="outline" className="border-milestone-blue text-milestone-blue hover:bg-milestone-blue hover:text-white px-8 py-5 text-base font-semibold rounded-full">
                View All Articles
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* ── Gallery ── */}
      <Gallery />

      <Footer onAdminClick={handleAdminClick} />

      <ArticleDetailDialog
        article={selectedArticle}
        open={isArticleDialogOpen}
        onOpenChange={setIsArticleDialogOpen}
      />
    </div>
  );
};

export default Index;
