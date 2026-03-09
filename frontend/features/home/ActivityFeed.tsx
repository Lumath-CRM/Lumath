import { MessageSquare, UserPlus, Calendar } from 'lucide-react';
import { FeedItem } from './FeedItem';
import type { Activity } from 'types/ActivityFeed';

export const ActivityFeed = () => {
  const activities: Activity[]  = [
    {
      id: "4",
      type: "Contact",
      date: "March 5, 2026",
      title: "Added New Connection",
      content: "Met David at the Cybersecurity summit. Expert in secure remote access.",
      icon: UserPlus
    },
    {
      id: "4",
      type: "Contact",
      date: "March 5, 2026",
      title: "Added New Connection",
      content: "Met David at the Cybersecurity summit. Expert in secure remote access.",
      icon: UserPlus
    },
    {
      id: "4",
      type: "Contact",
      date: "March 5, 2026",
      title: "Added New Connection",
      content: "Met David at the Cybersecurity summit. Expert in secure remote access.",
      icon: UserPlus
    }
  ];

  return (
    <div className=" mx-auto px-6 py-10 col-span-2">
      <div className="mb-10">
        <h2 className="text-2xl font-bold dark:text-warm-text">Activity Feed</h2>
      </div>
      <div className="mt-8">
        {activities.map((item, idx) => (
          <FeedItem key={idx} {...item} />
        ))}
      </div>
    </div>
  );
};