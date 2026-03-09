import { Sun, Moon, Sparkles, Layout } from "lucide-react";

export default function SettingsPersonalizationFeature() {
  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <header>
        <h3 className="text-xl font-medium text-orange-50 flex items-center gap-3">
          <Sparkles className="w-5 h-5 text-orange-200" />
          Aesthetic & Interface
        </h3>
        <p className="text-stone-500 text-sm mt-1">Tailor the Lumath experience to your workspace.</p>
      </header>

      <section className="space-y-4">
        <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500 ml-1">Base Theme</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button className="flex items-center justify-between p-4 rounded-2xl bg-stone-900/40 border border-orange-200/50 ring-1 ring-orange-200/20">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-stone-950 rounded-lg">
                <Moon className="w-4 h-4 text-orange-200" />
              </div>
              <span className="text-sm font-medium text-orange-50">Midnight Warm</span>
            </div>
            <div className="w-2 h-2 rounded-full bg-orange-200 shadow-[0_0_8px_rgba(251,191,36,0.5)]" />
          </button>

          <button className="flex items-center justify-between p-4 rounded-2xl bg-stone-950 border border-stone-800 opacity-60 hover:opacity-100 transition-opacity">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-stone-900 rounded-lg">
                <Sun className="w-4 h-4 text-stone-500" />
              </div>
              <span className="text-sm font-medium text-stone-300">Pure Obsidian</span>
            </div>
          </button>
        </div>
      </section>

      <section className="space-y-6">
        <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500 ml-1">Ambient Effects</h4>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-2">
            <div>
              <p className="text-orange-50 text-sm font-medium">Warm Background Glows</p>
              <p className="text-stone-500 text-xs mt-1">Enable the soft amber orbs in the layout background.</p>
            </div>
            <input type="checkbox" defaultChecked className="w-5 h-5 accent-orange-200 bg-stone-950 border-stone-800 rounded-lg" />
          </div>

          <div className="flex items-center justify-between p-2 border-t border-stone-900 pt-4">
            <div>
              <p className="text-orange-50 text-sm font-medium">Glassmorphism Content</p>
              <p className="text-stone-500 text-xs mt-1">Make cards slightly translucent to see background effects.</p>
            </div>
            <input type="checkbox" defaultChecked className="w-5 h-5 accent-orange-200 bg-stone-950 border-stone-800 rounded-lg" />
          </div>

          <div className="flex items-center justify-between p-2 border-t border-stone-900 pt-4">
            <div>
              <p className="text-orange-50 text-sm font-medium">Subtle Grain Texture</p>
              <p className="text-stone-500 text-xs mt-1">Add a fine film-grain overlay for a tactile feel.</p>
            </div>
            <input type="checkbox" className="w-5 h-5 accent-orange-200 bg-stone-950 border-stone-800 rounded-lg" />
          </div>
        </div>
      </section>

      <section className="pt-6 border-t border-stone-900">
        <div className="flex items-center gap-3 text-stone-400 mb-4">
          <Layout className="w-4 h-4" />
          <span className="text-xs font-semibold uppercase tracking-widest">Dashboard Layout</span>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-stone-900 border border-stone-800 text-stone-400 rounded-xl text-xs hover:border-orange-200/30 transition-all">
            2-Column (Default)
          </button>
          <button className="px-4 py-2 bg-stone-900 border border-stone-800 text-stone-400 rounded-xl text-xs hover:border-orange-200/30 transition-all">
            Compact List
          </button>
        </div>
      </section>
    </div>
  );
}