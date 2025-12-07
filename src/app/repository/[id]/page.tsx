import { knowledgeArticles, articleContent } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function ArticlePage({ params }: { params: { id: string } }) {
  const article = knowledgeArticles.find((a) => a.id === params.id);
  const content = articleContent[params.id as keyof typeof articleContent] || 'Article content not found.';

  if (!article) {
    return <div className="p-8">Article not found.</div>;
  }

  return (
    <div className="container mx-auto max-w-4xl p-4 pt-6 md:p-8">
      <div className="mb-6">
        <Link href="/repository" className="flex items-center text-sm text-muted-foreground hover:text-primary transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Repository
        </Link>
      </div>
      
      <article>
        <header className="mb-8">
          <Badge variant="outline" className="mb-2">{article.category}</Badge>
          <h1 className="font-headline text-4xl md:text-5xl font-bold leading-tight tracking-tight mb-4">{article.title}</h1>
          <p className="text-muted-foreground">By {article.author}</p>
        </header>

        <Card className="overflow-hidden mb-8">
            <div className="relative aspect-video w-full">
                <Image 
                    src={article.image} 
                    alt={article.title} 
                    layout="fill" 
                    objectFit="cover"
                    data-ai-hint="farm harvest"
                />
            </div>
        </Card>

        <Card>
            <CardContent className="pt-6">
                <div className="prose prose-lg max-w-none text-foreground">
                    <p className="lead text-xl text-muted-foreground">{article.summary}</p>
                    <p>{content}</p>
                </div>
            </CardContent>
        </Card>
      </article>
    </div>
  );
}
