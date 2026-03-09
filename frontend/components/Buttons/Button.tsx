export function Button({ onClick, icon, text, extraClass }: { onClick: () => void; icon: React.ReactNode; text: string; extraClass?: string }) {
    return (
        <button
            onClick={onClick}
            className={`flex justify-center items-center bg-warm-accent text-black px-2 py-1 h-auto rounded-lg font-medium cursor-pointer ${extraClass}`}
        >
            <span>
                {icon}
            </span>
            <span className="ml-2">
                {text}
            </span>
        </button>
    );
}