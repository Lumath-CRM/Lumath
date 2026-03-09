import { Button } from "components/Buttons/Button";
import { ContactTimelineItem } from "./ContactTimelineItem";
import { MessageSquare, UserPlus, Plus } from 'lucide-react';
import type { Activity } from 'types/ActivityFeed';

export function ContactTimeline() {
    const activities: Activity[] = [
        {
            id: "4",
            type: "Note",
            date: "March 5, 2026",
            title: "Added New Connection",
            content: "Met David at the Cybersecurity summit. Expert in secure remote access.",
            icon: MessageSquare
        },
        {
            id: "4",
            type: "Call",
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

    const filters: string[] = ["All", "Notes", "Calls", "Activities", "Gifts", "Reminders", "Debts"];

    return (
        <div className="mx-auto col-span-2">
            <div className="grid grid-cols-4 gap-4">
                <div className="col-span-3 mb-4 flex flex-wrap gap-2">
                    {filters.map((filter) => (
                        <div className="text-sm font-medium text-stone-400 hover:text-stone-200 bg-warm-surface hover:bg-stone-800 px-3 py-1 rounded-full cursor-pointer" key={filter}>
                            {filter}
                        </div>
                    ))}
                </div>
                <div className="flex justify-end items-start">
                    <Button onClick={() => { }} icon={<Plus className="w-4 h-4" />} text="Add" extraClass="text-sm"/>

                </div>
            </div>
            <div className="">
                {activities.map((item, idx) => (
                    <ContactTimelineItem key={idx} {...item} />
                ))}
            </div>
        </div>
    );
}