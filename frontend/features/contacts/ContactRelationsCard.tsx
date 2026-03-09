export function ContactRelationsCard() {
    return (
        <div className="bg-warm-surface rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="text-xl font-semibold mb-4 dark:text-warm-accent">Connections</h2>
            <ul>
                <li className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-gray-300 dark:bg-gray-600" />
                    <div>
                        <p className="text-sm font-medium dark:text-gray-200">Jane Doe</p>
                        <p className="text-xs text-gray-500 dark:text-stone-400">Colleague</p>
                    </div>
                </li>
                <li className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-gray-300 dark:bg-gray-600" />
                    <div>
                        <p className="text-sm font-medium dark:text-gray-200">John Smith</p>
                        <p className="text-xs text-gray-500 dark:text-stone-400">Friend</p>
                    </div>
                </li>
                <li className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-300 dark:bg-gray-600" />
                    <div>
                        <p className="text-sm font-medium dark:text-gray-200">Emily Johnson</p>
                        <p className="text-xs text-gray-500 dark:text-stone-400">Family</p>
                    </div>
                </li>
            </ul>
        </div>
    );
}