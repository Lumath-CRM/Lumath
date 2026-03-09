import { useState, useRef } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { Search, X, ChevronRight, Users, Hash, Share2 } from "lucide-react";

export function SidebarNetwork() {
    const [focusedNode, setFocusedNode] = useState<any>(null);
    const sidebarRef = useRef<HTMLDivElement>(null);
    const lastScrollPos = useRef<number>(0);

    const hubs = [
        { id: 'tech-ease', name: "TechEase Securities", count: 8, type: 'company' },
        { id: 'family-tag', name: "Family", count: 5, type: 'tag' },
        { id: 'tech-ease', name: "TechEase Securities", count: 8, type: 'company' },
    ];

    const contacts = [
        { id: '1', name: "Julian", role: "SECURITY LEAD", company: "TechEase", tags: ["FAMILY", "CYBER"] },
        { id: '2', name: "Elena", role: "FRONTEND DEV", company: "Lumath", tags: ["DEV"] },
        { id: '3', name: "Marcus", role: "PENETRATION TESTER", company: "TechEase", tags: ["SEC"] },
        // ... more items to test scroll
    ];

    const handleSelect = (contact: any) => {
        if (sidebarRef.current) {
            lastScrollPos.current = sidebarRef.current.scrollTop;
        }
        setFocusedNode(contact);
        sidebarRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleClose = () => {
        setFocusedNode(null);
        // Smoothly return to the bookmarked position
        setTimeout(() => {
            sidebarRef.current?.scrollTo({
                top: lastScrollPos.current,
                behavior: 'smooth'
            });
        }, 150);
    };

    return (

        <aside
            ref={sidebarRef}
            className="h-full bg-warm-surface backdrop-blur-xl border border-stone-800/50 p-6 rounded-2xl overflow-y-auto scroll-smooth custom-scrollbar"
        >
            <LayoutGroup>
                <div className="space-y-8">
                    <AnimatePresence mode="popLayout">
                        {focusedNode && (
                            <motion.div
                                key="focus-card"
                                layout
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="pb-8 border-b border-stone-800/50 space-y-6"
                            >
                                <div className="flex justify-between items-start">
                                    <motion.div
                                        layoutId={`avatar-${focusedNode.id}`}
                                        className="w-16 h-16 bg-stone-950  rounded-2xl flex items-center justify-center text-2xl text-orange-200 shadow-xl"
                                    >
                                        {focusedNode.name[0]}
                                    </motion.div>
                                    <button onClick={handleClose} className="p-2 text-stone-600 hover:text-orange-200 transition-colors">
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>

                                <motion.div layoutId={`info-${focusedNode.id}`} layout="position">
                                    <h2 className="text-orange-50 font-medium text-lg leading-none">{focusedNode.name}</h2>
                                    <p className="text-[10px] text-stone-600 uppercase tracking-[0.2em] mt-1">{focusedNode.role}</p>
                                </motion.div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <motion.div layout className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-700" />
                        <input
                            placeholder="Search vault..."
                            className="w-full bg-stone-950 border border-stone-800 rounded-xl pl-10 pr-4 py-2 text-xs text-orange-50 outline-none focus:border-orange-200/20 transition-all"
                        />
                    </motion.div>

                    <motion.section layout className="space-y-4">
                        <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-stone-700 ml-1">Individual Nodes</h4>
                        <div className="space-y-2">
                            {contacts.map(contact => (
                                <motion.button
                                    layout
                                    key={contact.id}
                                    onClick={() => handleSelect(contact)}
                                    className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all group ${focusedNode?.id === contact.id
                                        ? "bg-orange-200/5 border-orange-200/20 opacity-30 cursor-default"
                                        : "bg-stone-950/40 border-stone-800/50 hover:border-stone-600"
                                        }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <motion.div
                                            layoutId={`avatar-${contact.id}`}
                                            className="w-8 h-8 rounded-lg bg-stone-900 border border-stone-800 flex items-center justify-center text-sm text-orange-200"
                                        >
                                            {contact.name[0]}
                                        </motion.div>
                                        <motion.div layoutId={`info-${contact.id}`} layout="position" className="text-left">
                                            <p className="text-sm font-medium text-stone-400 leading-none">{contact.name}</p>
                                            <p className="text-[9px] text-stone-700 uppercase tracking-tighter mt-0.5">{contact.role}</p>
                                        </motion.div>
                                    </div>
                                    <ChevronRight className="w-3 h-3 text-stone-800 opacity-0 group-hover:opacity-100 transition-all" />
                                </motion.button>
                            ))}
                        </div>
                    </motion.section>

                    <motion.section layout className="space-y-4">
                        <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-stone-700 ml-1">Key Hubs</h4>
                        <div className="space-y-2">
                            {hubs.map(hub => (
                                <button key={hub.id} className="w-full text-left p-3 rounded-xl bg-stone-950/20 border border-stone-800/30 hover:border-stone-700 transition-all text-[11px] text-stone-500 flex items-center gap-3">
                                    <div className="flex items-center gap-3">
                                        {hub.type === "Company" ? <Users className="w-3 h-3 text-blue-400/70" /> : <Hash className="w-3 h-3 text-orange-400/70" />}
                                        <div>
                                            <p className="text-sm font-medium text-stone-300 group-hover:text-orange-50">{hub.name}</p>
                                            <p className="text-[10px] text-stone-600">{hub.count} contacts</p>
                                        </div>
                                    </div>
                                    <ChevronRight className="w-3 h-3 text-stone-800 group-hover:text-orange-200" />
                                </button>
                            ))}
                        </div>
                    </motion.section>


                </div>
            </LayoutGroup>
        </aside>
    );
}