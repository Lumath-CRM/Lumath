import { ContactHeader } from "./ContactHeader";

import { ContactRelationsCard } from "./ContactRelationsCard";
import { ContactTimeline } from "./ContactTimeline";
import { ContactJobCard } from "./ContactJobCard";
import { ContactPetsCard } from "./ContactPetsCard";
import { ContactAddressesCard } from "./ContactAddressesCard";
import { ContactMeetCard } from "./ContactMeetCard";
import { ContactTimesCard } from "./ContactTimesCard";
import { ContactRemindersCard } from "./ContactRemindersCard";
import { ContactPreferencesCard } from "./ContactPreferencesCard";
import { ContactQuickActions } from "./ContactQuickActions";

export function ContactInfo() {
    return (
        <div>
            <ContactHeader />
            {/* <ContactQuickActions /> */}
            <div className="grid grid-cols-3 gap-4 py-10">
                <div className="col-span-1 grid gap-4 ">
                    <ContactJobCard />
                    <ContactTimesCard />
                    <ContactPetsCard />
                    <ContactAddressesCard />
                    <ContactMeetCard />
                    <ContactRelationsCard />
                    <ContactRemindersCard />
                    <ContactPreferencesCard />
                </div>
                <div className="col-span-2">
                    <ContactTimeline />
                </div>
            </div>
        </div>
    );
}   