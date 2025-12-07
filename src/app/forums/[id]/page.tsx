import { forumThreads, forumReplies } from '@/lib/mock-data';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function ForumThreadPage({ params }: { params: { id: string } }) {
  const thread = forumThreads.find((t) => t.id === params.id);
  const replies = forumReplies[params.id as keyof typeof forumReplies] || [];

  if (!thread) {
    return <div className="p-8">Thread not found.</div>;
  }

  return (
    <div className="container mx-auto max-w-4xl p-4 pt-6 md:p-8">
      <div className="mb-6">
        <Link href="/forums" className="flex items-center text-sm text-muted-foreground hover:text-primary transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Forums
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-3xl">{thread.title}</CardTitle>
          <div className="flex items-center gap-2 text-sm text-muted-foreground pt-2">
            <Avatar className="h-8 w-8">
              <AvatarImage src={thread.avatar} alt={thread.author} />
              <AvatarFallback>{thread.author.charAt(0)}</AvatarFallback>
            </Avatar>
            <span>{thread.author}</span>
            <span>&middot;</span>
            <span>{thread.timestamp}</span>
          </div>
        </CardHeader>
        <CardContent>
          <p className="whitespace-pre-wrap">{thread.content}</p>
        </CardContent>
      </Card>

      <h2 className="font-headline text-2xl mt-8 mb-4">Replies ({replies.length})</h2>
      
      <div className="space-y-6">
        {replies.map((reply, index) => (
          <Card key={index} className="bg-card/50">
            <CardHeader className="flex flex-row justify-between items-center pb-2">
              <div className="flex items-center gap-2 text-sm">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={reply.avatar} alt={reply.author} />
                  <AvatarFallback>{reply.author.charAt(0)}</AvatarFallback>
                </Avatar>
                <span className="font-semibold">{reply.author}</span>
              </div>
              <span className="text-xs text-muted-foreground">{reply.timestamp}</span>
            </CardHeader>
            <CardContent>
              <p className="text-sm">{reply.content}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Separator className="my-8" />

      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-xl">Your Reply</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea placeholder="Write your reply here..." rows={5} />
        </CardContent>
        <CardFooter>
          <Button>Post Reply</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
