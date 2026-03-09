import { NavLink } from "react-router"
import eka from "../../assets/eka.jpeg"

export function AtRisk() {
    return (
        <section className="bg-warm-surface text-warm-text p-5 rounded-2xl">
            <div className="mb-4 text-2xl font-bold">
                At risk
            </div>
            <div className="flex gap-4">
                <NavLink to="/">
                    <img className="w-16 h-16 p-1 rounded-full ring-2 ring-red-400" src={eka} alt="Bordered avatar" />
                </NavLink>

                <NavLink to="/">
                    <img className="w-16 h-16 p-1 rounded-full ring-2 ring-red-400" src={eka} alt="Bordered avatar" />
                </NavLink>

                <NavLink to="/">
                    <img className="w-16 h-16 p-1 rounded-full ring-2 ring-orange-500" src={eka} alt="Bordered avatar" />
                </NavLink>

                <NavLink to="/">
                    <img className="w-16 h-16 p-1 rounded-full ring-2 ring-green-500" src={eka} alt="Bordered avatar" />
                </NavLink>
            </div>
        </section>
    )
}