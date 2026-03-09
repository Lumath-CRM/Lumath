export function ContactPetsCard() {
    return (
        <div className="bg-warm-surface rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="text-xl font-semibold mb-4 dark:text-warm-accent">Pets</h2>
            <ul>
                <li className="flex items-center mb-2">
                    <span className="">- Kimi (Cat)</span>
                    <span className="ml-1 text-sm text-stone-500 font-semibold">2 years</span>
                </li>
            </ul>
        </div>
    );
}