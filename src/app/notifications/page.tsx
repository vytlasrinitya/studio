import { notificationSettings } from '@/lib/mock-data';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Bell } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

export default function NotificationsPage() {
  return (
    <div className="container mx-auto max-w-2xl p-4 pt-6 md:p-8">
      <div className="flex items-center gap-4 mb-6">
        <Bell className="size-8 text-primary" />
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Notification Settings
        </h1>
      </div>
      <p className="text-muted-foreground mb-6">
        Manage your push notification subscriptions. Get timely alerts about weather, disease outbreaks, and other important events in your region.
      </p>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-xl">Manage Subscriptions</CardTitle>
          <CardDescription>
            Toggle the notifications you want to receive.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {notificationSettings.map((setting) => (
            <div key={setting.id} className="flex items-center justify-between rounded-lg border p-4">
              <div className="space-y-0.5">
                <Label htmlFor={setting.id} className="text-base font-medium">
                  {setting.label}
                </Label>
                <p className="text-sm text-muted-foreground">
                  {setting.description}
                </p>
              </div>
              <Switch
                id={setting.id}
                defaultChecked={setting.subscribed}
              />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
