import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  BookOpen,
  BrainCircuit,
  CalendarDays,
  MessageCircle,
  MessagesSquare,
  ScanLine,
} from 'lucide-react';
import Link from 'next/link';

const features = [
  {
    title: 'Expert Q&A',
    description: 'Ask our AI expert for advice on your farming questions.',
    href: '/expert-qa',
    icon: <BrainCircuit className="size-8 text-primary" />,
  },
  {
    title: 'Discussion Forums',
    description: 'Connect with other farmers and share your knowledge.',
    href: '/forums',
    icon: <MessagesSquare className="size-8 text-primary" />,
  },
  {
    title: 'Image-based Diagnosis',
    description: 'Upload a crop image for a preliminary AI diagnosis.',
    href: '/diagnosis',
    icon: <ScanLine className="size-8 text-primary" />,
  },
  {
    title: 'Real-time Chat',
    description: 'Chat with agronomists for immediate assistance.',
    href: '/chat',
    icon: <MessageCircle className="size-8 text-primary" />,
  },
  {
    title: 'Seasonal Tips',
    description: 'Get timely tips for your crops and location.',
    href: '/seasonal-tips',
    icon: <CalendarDays className="size-8 text-primary" />,
  },
  {
    title: 'Knowledge Repository',
    description: 'Browse articles and guides on modern farming.',
    href: '/repository',
    icon: <BookOpen className="size-8 text-primary" />,
  },
];

export default function DashboardPage() {
  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Dashboard
        </h1>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <Link href={feature.href} key={feature.href} className="group">
            <Card className="h-full transition-all duration-300 ease-in-out group-hover:-translate-y-1 group-hover:shadow-xl">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="font-headline text-2xl font-medium">
                  {feature.title}
                </CardTitle>
                {feature.icon}
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
