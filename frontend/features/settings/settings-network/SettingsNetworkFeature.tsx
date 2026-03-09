import { Share2, Users, Link as LinkIcon, Info } from "lucide-react";

export default function SettingsNetworkFeature() {
  const connections = [
    { id: 1, name: "TechEase Securities", type: "Company", contacts: 8, strength: "High" },
    { id: 2, name: "Ethical Hacking Group", type: "Tag", contacts: 12, strength: "Medium" },
    { id: 3, name: "Family", type: "Tag", contacts: 5, strength: "High" },
  ];

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <header>
        <h1 className="text-4xl font-serif italic text-orange-50">Relationship Network</h1>
        <p className="text-stone-500 mt-2 font-light italic">Visualize the threads between your contacts.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Top Connectors */}
        <aside className="space-y-6">
          <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500 ml-1">Key Hubs</h4>
          <div className="space-y-3">
            {connections.map((hub) => (
              <div key={hub.id} className="p-5 rounded-3xl bg-stone-900/40 border border-stone-800 backdrop-blur-md hover:border-orange-200/30 transition-all cursor-pointer group">
                <div className="flex justify-between items-start mb-2">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                    hub.type === 'Company' ? 'border-blue-500/30 text-blue-400' : 'border-orange-500/30 text-orange-400'
                  }`}>
                    {hub.type}
                  </span>
                  <LinkIcon className="w-3 h-3 text-stone-700 group-hover:text-orange-200" />
                </div>
                <p className="text-orange-50 font-medium">{hub.name}</p>
                <div className="mt-4 flex items-center gap-2 text-xs text-stone-500">
                  <Users className="w-3 h-3" />
                  <span>{hub.contacts} interconnected contacts</span>
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* Right Column: Interaction Map / Recent Connections */}
        <div className="lg:col-span-2 space-y-6">
           <section className="bg-stone-950 border border-stone-800 rounded-[2.5rem] p-8 h-full relative overflow-hidden">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-orange-50 font-medium flex items-center gap-2">
                  <Share2 className="w-4 h-4 text-orange-200" />
                  Connection Web
                </h3>
                <button className="p-2 text-stone-600 hover:text-orange-200">
                  <Info className="w-4 h-4" />
                </button>
              </div>

              {/* Placeholder for a Graph Library like React Flow or D3.js */}
              <div className="flex flex-col items-center justify-center py-20 border-2 border-dashed border-stone-900 rounded-3xl">
                <div className="w-16 h-16 bg-orange-200/5 rounded-full flex items-center justify-center mb-4">
                  <Share2 className="w-8 h-8 text-orange-200/20" />
                </div>
                <p className="text-stone-500 text-sm font-light">Graph Visualization coming soon.</p>
                <p className="text-[10px] text-stone-700 uppercase tracking-widest mt-2">D3.js Integration Pending</p>
              </div>

              <div className="mt-10 space-y-4">
                <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500">Mutual Contacts</h4>
                <div className="flex -space-x-3 overflow-hidden">
                  {[1,2,3,4,5].map((i) => (
                    <div key={i} className="inline-block h-10 w-10 rounded-full ring-2 ring-stone-950 bg-stone-800 border border-stone-700 flex items-center justify-center text-[10px] text-orange-200 font-serif italic">
                      C{i}
                    </div>
                  ))}
                  <div className="flex items-center justify-center h-10 w-10 rounded-full ring-2 ring-stone-950 bg-stone-900 text-stone-500 text-[10px]">
                    +12
                  </div>
                </div>
              </div>
           </section>
        </div>
      </div>
    </div>
  );
}