export function ContactRemindersCard() {
    return (
        <div className="bg-warm-surface rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="text-xl font-semibold mb-4 dark:text-warm-accent">Reminders</h2>
            <ul>
                <li className="flex items-center mb-2">
                    <span className="ml-1 text-stone-200">No reminders set</span>
                </li>
            </ul>
        </div>
    );
}