import type { LucideIcon } from 'lucide-react';

export type ActivityType = 'Note' | 'Contact' | 'Event' | 'Call';

export interface Activity {
  id: string;
  type: ActivityType;
  date: string;
  title: string;
  content: string;
  icon: LucideIcon;
}

export interface FeedItemProps {
  activity: Activity;
  isLast: boolean;
}