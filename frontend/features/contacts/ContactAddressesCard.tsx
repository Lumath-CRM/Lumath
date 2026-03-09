export function ContactAddressesCard() {
    return (
        <div className="bg-warm-surface rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="text-xl font-semibold mb-4 dark:text-warm-accent">Addresses</h2>
            <ul>
                <li className="flex items-center gap-2 mb-2">
                    <span className="">- 123 Main St, Anytown, USA</span>
                </li>
            </ul>
        </div>
    );
}