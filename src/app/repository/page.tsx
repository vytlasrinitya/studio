import { knowledgeArticles } from '@/lib/mock-data';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import Image from 'next/image';
import { BookOpen, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function RepositoryPage() {
  return (
    <div className="container mx-auto p-4 pt-6 md:p-8">
      <div className="flex items-center gap-4 mb-6">
        <BookOpen className="size-8 text-primary" />
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Knowledge Repository
        </h1>
      </div>
      <p className="text-muted-foreground mb-6 max-w-2xl">
        A library of articles and guides on modern techniques, pest management, soil health, and organic farming.
      </p>

      <div className="flex w-full max-w-lg items-center space-x-2 mb-8">
        <Input type="text" placeholder="Search articles..." />
        <Button type="submit" variant="secondary">
          <Search className="h-4 w-4 mr-2"/>
          Search
        </Button>
      </div>

      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {knowledgeArticles.map((article) => (
          <Link href={`/repository/${article.id}`} key={article.id} className="group">
            <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 ease-in-out group-hover:shadow-xl">
              <div className="relative aspect-video w-full">
                <Image 
                  src={article.image} 
                  alt={article.title} 
                  layout="fill" 
                  objectFit="cover" 
                  className="transition-transform duration-300 group-hover:scale-105"
                  data-ai-hint="farm harvest"
                />
              </div>
              <CardHeader>
                <CardTitle className="font-headline text-xl group-hover:text-primary transition-colors">{article.title}</CardTitle>
                <CardDescription>
                  <Badge variant="outline">{article.category}</Badge>
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-sm text-muted-foreground">{article.summary}</p>
              </CardContent>
              <CardFooter>
                 <p className="text-xs text-primary font-semibold">Read More &rarr;</p>
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
