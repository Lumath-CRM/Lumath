import { Button } from "components/Buttons/Button";
import { Activity, Calendar, Notebook, Phone } from "lucide-react";

export function ContactQuickActions() {
    return (
        <div className="mt-6 flex gap-4">
            <Button onClick={() => { }} icon={<Notebook className="w-4 h-4" />} text="Add Note" />
            <Button onClick={() => { }} icon={<Phone className="w-4 h-4" />} text="Log Call" />
            <Button onClick={() => { }} icon={<Calendar className="w-4 h-4" />} text="Add Reminder" />
            <Button onClick={() => { }} icon={<Activity className="w-4 h-4" />} text="Add Activity" />
        </div>
    );
}