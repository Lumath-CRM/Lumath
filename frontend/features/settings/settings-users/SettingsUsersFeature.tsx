import { Users, UserPlus, ShieldCheck, MoreVertical, Mail } from "lucide-react";

export default function SettingsUsersFeature() {
  const users = [
    { id: 1, name: "Admin", email: "admin@lumath.local", role: "Owner", status: "Active" },
    { id: 2, name: "Security Analyst", email: "teachease@sec.io", role: "Editor", status: "Active" },
  ];

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <header>
        <h3 className="text-xl font-medium text-orange-50 flex items-center gap-3">
          <Users className="w-5 h-5 text-orange-200" />
          Access Control
        </h3>
        <p className="text-stone-500 text-sm mt-1">Manage collaborators and permissions for this vault.</p>
      </header>

      <section className="p-6 rounded-3xl bg-stone-900/40 border border-stone-800 backdrop-blur-xl">
        <div className="flex items-center gap-4 mb-6">
          <div className="p-3 bg-orange-200/10 rounded-2xl">
            <UserPlus className="w-5 h-5 text-orange-200" />
          </div>
          <div>
            <h4 className="text-orange-50 font-medium">Invite Collaborator</h4>
            <p className="text-xs text-stone-500">Grant access via email or Tailscale identity.</p>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <input 
            type="email" 
            placeholder="colleague@teachease.com" 
            className="flex-1 bg-stone-950 border border-stone-800 rounded-2xl px-5 py-3 text-orange-50 focus:ring-1 focus:ring-orange-500/30 outline-none"
          />
          <select className="bg-stone-950 border border-stone-800 rounded-2xl px-4 py-3 text-stone-400 text-sm outline-none">
            <option>Viewer</option>
            <option>Editor</option>
            <option>Admin</option>
          </select>
          <button className="bg-orange-200 hover:bg-orange-100 text-stone-950 px-8 py-3 rounded-2xl font-bold transition-all active:scale-95">
            Send Invite
          </button>
        </div>
      </section>

      <section className="space-y-4">
        <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500 ml-1">Authorized Users</h4>
        <div className="space-y-3">
          {users.map((user) => (
            <div 
              key={user.id} 
              className="group flex items-center justify-between p-5 rounded-2xl bg-stone-950 border border-stone-800 hover:border-stone-700 transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center text-orange-200 font-serif italic text-lg">
                  {user.name[0]}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-orange-50">{user.name}</p>
                    {user.role === "Owner" && (
                      <ShieldCheck className="w-3 h-3 text-orange-400" />
                    )}
                  </div>
                  <p className="text-xs text-stone-600">{user.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <span className="hidden sm:block text-[10px] font-bold uppercase tracking-widest text-stone-500 bg-stone-900 px-3 py-1 rounded-full border border-stone-800">
                  {user.role}
                </span>
                <button className="text-stone-600 hover:text-orange-200">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="pt-6 border-t border-stone-900">
         <p className="text-[10px] text-stone-600 italic">
            Security Tip: Use **Tailscale Identity** to enforce OIDC/SSO for your self-hosted CRM. 
            Avoid sharing Master Keys; use individual user accounts for audit logging.
         </p>
      </div>
    </div>
  );
}