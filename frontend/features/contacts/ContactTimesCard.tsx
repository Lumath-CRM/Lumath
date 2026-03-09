export function ContactTimesCard() {
    return (
        <div className="bg-warm-surface rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="text-xl font-semibold mb-4 dark:text-warm-accent">Time</h2>
            <ul>
                <li className="flex items-center mb-2">
                    <span className="font-semibold">Current time: </span>
                    <span className="ml-1 text-stone-200 ">2:00 PM</span>
                </li>
                <li className="flex items-center mb-2">
                    <span className="font-semibold">Last activity together: </span>
                    <span className="ml-1 text-stone-200 ">2 years</span>
                </li>
                <li className="flex items-center mb-2">
                    <span className="font-semibold">Last contact: </span>
                    <span className="ml-1 text-stone-200 ">2 years</span>
                </li>
            </ul>
        </div>
    );
}