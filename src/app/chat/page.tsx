'use client';

import { useState } from 'react';
import { agronomists, chatMessages } from '@/lib/mock-data';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send, MessageCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function ChatPage() {
  const [selectedAgronomist, setSelectedAgronomist] = useState(agronomists[0]);
  const messages = chatMessages[selectedAgronomist.id as keyof typeof chatMessages] || [];

  return (
    <div className="h-[calc(100vh-3.5rem)] flex flex-col">
       <div className="p-4 pt-6 md:px-8 border-b">
         <div className="flex items-center gap-4">
          <MessageCircle className="size-8 text-primary" />
          <h1 className="font-headline text-3xl font-bold tracking-tight">
            Chat with an Agronomist
          </h1>
        </div>
      </div>
      <div className="flex-1 grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 overflow-hidden">
        <div className="flex flex-col border-r">
          <CardHeader>
            <h2 className="font-headline text-xl">Contacts</h2>
          </CardHeader>
          <ScrollArea className="flex-1">
            <div className="flex flex-col gap-1 p-2">
              {agronomists.map((agronomist) => (
                <Button
                  key={agronomist.id}
                  variant={selectedAgronomist.id === agronomist.id ? 'secondary' : 'ghost'}
                  className="w-full justify-start h-auto p-2"
                  onClick={() => setSelectedAgronomist(agronomist)}
                >
                  <Avatar className="h-10 w-10 mr-3">
                    <AvatarImage src={agronomist.avatar} />
                    <AvatarFallback>{agronomist.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="text-left">
                    <p className="font-semibold">{agronomist.name}</p>
                    <p className="text-xs text-muted-foreground">{agronomist.specialty}</p>
                  </div>
                  {agronomist.online && <div className="ml-auto h-2 w-2 rounded-full bg-green-500" />}
                </Button>
              ))}
            </div>
          </ScrollArea>
        </div>

        <div className="md:col-span-2 xl:col-span-3 flex flex-col h-full">
          <div className="border-b p-4 flex items-center gap-3">
            <Avatar>
              <AvatarImage src={selectedAgronomist.avatar} />
              <AvatarFallback>{selectedAgronomist.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold">{selectedAgronomist.name}</p>
              <p className="text-xs text-muted-foreground">{selectedAgronomist.online ? 'Online' : 'Offline'}</p>
            </div>
          </div>
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map((message, index) => (
                <div key={index} className={cn('flex', message.from === 'me' ? 'justify-end' : 'justify-start')}>
                  <div className={cn('rounded-lg px-4 py-2 max-w-sm', message.from === 'me' ? 'bg-primary text-primary-foreground' : 'bg-muted')}>
                    <p>{message.text}</p>
                    <p className="text-xs opacity-70 mt-1 text-right">{message.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
          <div className="border-t p-4">
            <form className="flex gap-2">
              <Input placeholder="Type a message..." className="flex-1" />
              <Button type="submit">
                <Send className="h-4 w-4" />
                <span className="sr-only">Send</span>
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
