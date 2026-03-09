import { Contact } from "lucide-react";
import { ContactInfo } from "./ContactInfo";
import { ContactsAvatars } from "./ContactsAvatars";
import { ContactsSearchBar } from "./ContactsSearchBar";

export function ContactsFeature() {
    return (
        <main className="max-w-5xl mx-auto px-8 py-4">
            <ContactsSearchBar onSearch={() => { console.log("search") }} />
            <ContactsAvatars />
            <ContactInfo />
        </main>
    );
}