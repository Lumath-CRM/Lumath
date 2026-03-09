import { LoginModal } from "features/login/LoginModal";
import { NavLink } from "react-router";

export function Navbar() {
    const navLinks = [
        {
            name: "Home",
            link: "/"
        },
        {
            name: "Contacts",
            link: "/contacts"
        },
        {
            name: "Network",
            link: "/network"
        }
    ];

    return (
        <nav className="flex items-center justify-between px-8 py-4 bg-white dark:bg-[#121212]  border-gray-100 dark:border-white/10 transition-colors duration-300">

            <NavLink to={"/"} className="flex items-center gap-2 cursor-pointer">
                <div className="w-8 h-8 text-black dark:text-stone-200">
                </div>
                <span className="text-xl font-semibold tracking-tight text-black dark:text-warm-text">
                    Lumath
                </span>
            </NavLink>

            <ul className="flex items-center gap-6">
                {navLinks.map((link) => (
                    <li key={link.name}>
                        <NavLink
                            to={link.link}
                            className="text-sm font-medium text-gray-700 hover:text-black dark:text-stone-400 dark:hover:text-white transition-colors"
                        >
                            {link.name}
                        </NavLink>
                    </li>
                ))}
            </ul>

            <LoginModal isOpen={false} onClose={() => {}} />

            <NavLink to="/settings" className="px-6 py-2 text-sm font-medium rounded-full transition-all shadow-md bg-black text-white hover:bg-gray-800 dark:bg-warm-accent dark:text-black dark:hover:bg-white">
                Settings
            </NavLink>
        </nav>
    );

}