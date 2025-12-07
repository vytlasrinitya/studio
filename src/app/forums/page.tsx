import { forumThreads } from '@/lib/mock-data';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { MessageSquare, PlusCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function ForumsPage() {
  return (
    <div className="container mx-auto p-4 pt-6 md:p-8">
      <div className="flex items-center justify-between space-y-2 mb-6">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Discussion Forums
        </h1>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          New Thread
        </Button>
      </div>

      <div className="space-y-4">
        {forumThreads.map((thread) => (
          <Card key={thread.id} className="transition-shadow hover:shadow-md">
            <CardHeader className="pb-4">
              <Link href={`/forums/${thread.id}`} className="group">
                  <CardTitle className="font-headline text-xl group-hover:text-primary transition-colors">
                    {thread.title}
                  </CardTitle>
              </Link>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground line-clamp-2">
                {thread.content}
              </p>
            </CardContent>
            <CardFooter className="flex justify-between items-center text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Avatar className="h-6 w-6">
                  <AvatarImage src={thread.avatar} alt={thread.author} />
                  <AvatarFallback>{thread.author.charAt(0)}</AvatarFallback>
                </Avatar>
                <span>{thread.author}</span>
                <span>&middot;</span>
                <span>{thread.timestamp}</span>
              </div>
              <Badge variant="outline" className="flex items-center gap-1">
                <MessageSquare className="h-3 w-3"/>
                {thread.replies} replies
              </Badge>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
