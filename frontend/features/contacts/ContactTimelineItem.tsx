import type { Activity } from "types/ActivityFeed";

export const ContactTimelineItem = ({ type, date, title, content, icon: Icon }: Activity) => (
  <div className="relative pl-10 pb-10 group">
    {/* Vertical Timeline Line */}
    <div className="absolute left-4.75 top-2 bottom-0 w-0.5 bg-stone-200 dark:bg-stone-800 group-last:hidden" />
    
    <div className="absolute left-0 top-0 w-10 h-10 rounded-full border-4 border-white dark:border-warm-dark bg-stone-100 dark:bg-warm-surface flex items-center justify-center z-10">
      <Icon size={16} className="text-stone-600 dark:text-warm-accent" />
    </div> 

    <div className="bg-warm-surface rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-2">
        <span className="text-xs font-semibold uppercase tracking-wider opacity-50 dark:text-warm-accent">
          {date}
        </span>
        <span className="text-xs px-2 py-1 rounded-md bg-stone-100 dark:bg-stone-800 opacity-70">
          {type}
        </span>
      </div>
      <h3 className="font-bold text-lg mb-1 dark:text-warm-text">{title}</h3>
      <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
        {content}
      </p>
    </div>
  </div>
);