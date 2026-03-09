import { AtRisk } from "./AtRisk";
import { ActivityFeed } from "./ActivityFeed";
import { UpcomingEvents } from "./UpcomingEvents";

export function HomeFeature() {
  return (
    <main className="max-w-5xl mx-auto px-8 py-12">
      <div className="grid gap-5 grid-cols-1 md:grid-cols-2">
        <AtRisk />
        <UpcomingEvents />
        <ActivityFeed />
      </div>
    </main>
  );
}