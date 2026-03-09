export function UpcomingEvents() {
    return (
        <section className="bg-warm-surface text-warm-text p-5 rounded-2xl">
            <div className="font-bold text-2xl mb-4">
                Upcoming events
                </div>
            <div>
                <div className="flex">
                    <div className="relative w-10 h-10 overflow-hidden bg-neutral-secondary-medium rounded-full">
                        <svg className="absolute w-12 h-12 text-body-subtle -left-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd"></path></svg>
                    </div>
                    <div className="ml-4">
                        <div className="font-semibold">das</div>
                        <div className="text-xs">Jan 06</div>
                    </div>
                </div>
            </div>
        </section>
    )
}