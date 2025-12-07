import { seasonalTips } from '@/lib/mock-data';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CalendarDays } from 'lucide-react';

export default function SeasonalTipsPage() {
  return (
    <div className="container mx-auto p-4 pt-6 md:p-8">
      <div className="flex items-center gap-4 mb-6">
        <CalendarDays className="size-8 text-primary" />
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Seasonal Tips
        </h1>
      </div>
      <p className="text-muted-foreground mb-6 max-w-2xl">
        Timely advice to help you get the most out of every season. Here are some general tips. More specific tips would be available based on your profile's crops and location.
      </p>

      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {seasonalTips.map((tip) => (
          <Card key={tip.id} className="flex flex-col">
            <CardHeader>
              <CardTitle className="font-headline text-xl">{tip.title}</CardTitle>
              <CardDescription>
                <Badge variant="secondary" className="mr-2">{tip.crop}</Badge>
                <Badge variant="outline">{tip.location}</Badge>
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <p>{tip.content}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
