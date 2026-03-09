export function ContactJobCard() {
    return (
        <div className="bg-warm-surface rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="text-xl font-semibold mb-4 dark:text-warm-accent">Job Information</h2>
            <span className="font-semibold text-lg text-warm-accent"> Senior Software Engineer</span>
            <div className="mb-3 dark:text-stone-400">
                <div>Tech Innovators Inc</div>
                <div className="">Jan 2020 - Present</div>
            </div>
            <div className="mb-2 dark:text-warm-text">
                San Francisco, CA
            </div>
            <span className="dark:text-warm-text">
                Leading the development of scalable web applications and mentoring junior developers.
            </span>
        </div>
    );
}