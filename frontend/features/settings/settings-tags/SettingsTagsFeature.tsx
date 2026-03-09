import { Tag, Plus, X, Hash } from "lucide-react";
import { useState } from "react";

export default function SettingsTagsFeature() {
  const [tags, setTags] = useState([
    { id: 1, name: "Family", color: "text-amber-200", bg: "bg-amber-500/10" },
    { id: 2, name: "Cybersecurity", color: "text-blue-200", bg: "bg-blue-500/10" },
    { id: 3, name: "TechEase", color: "text-emerald-200", bg: "bg-emerald-500/10" },
    { id: 4, name: "High Priority", color: "text-rose-200", bg: "bg-rose-500/10" },
  ]);

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <header>
        <h3 className="text-xl font-medium text-orange-50 flex items-center gap-3">
          <Tag className="w-5 h-5 text-orange-200" />
          Tag Management
        </h3>
        <p className="text-stone-500 text-sm mt-1">Organize your contacts with custom identifiers.</p>
      </header>

      <section className="p-6 rounded-3xl bg-stone-900/40 border border-stone-800 backdrop-blur-xl">
        <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500 mb-4 ml-1">Create New Tag</h4>
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Hash className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-600" />
            <input 
              type="text" 
              placeholder="Tag name..." 
              className="w-full bg-stone-950 border border-stone-800 rounded-2xl pl-12 pr-4 py-3 text-orange-50 focus:ring-1 focus:ring-orange-500/30 outline-none transition-all placeholder:text-stone-700"
            />
          </div>
          <button className="bg-orange-200 hover:bg-orange-100 text-stone-950 px-6 py-3 rounded-2xl font-bold flex items-center gap-2 transition-all active:scale-95">
            <Plus className="w-4 h-4" />
            <span>Add</span>
          </button>
        </div>
      </section>

      <section className="space-y-4">
        <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500 ml-1">Active Tags ({tags.length})</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {tags.map((tag) => (
            <div 
              key={tag.id} 
              className="group flex items-center justify-between p-4 rounded-2xl bg-stone-950 border border-stone-800 hover:border-stone-700 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${tag.bg.replace('10', '100')} ${tag.color}`} />
                <span className={`text-sm font-medium ${tag.color}`}>{tag.name}</span>
              </div>
              <button className="text-stone-600 hover:text-rose-400 opacity-0 group-hover:opacity-100 transition-all">
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      <div className="pt-6 border-t border-stone-900">
         <p className="text-[10px] text-stone-600 italic leading-relaxed">
            Note: Tags are stored in your local PostgreSQL instance. 
            Use these to segment your contacts for targeted privacy controls or ethical hacking networking.
         </p>
      </div>
    </div>
  );
}