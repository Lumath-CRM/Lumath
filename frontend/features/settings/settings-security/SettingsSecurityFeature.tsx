import { Shield, Key, Lock, Monitor, Smartphone } from "lucide-react";

export default function SettingsSecurityFeature() {
  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <header>
        <h3 className="text-xl font-medium text-orange-50 flex items-center gap-3">
          <Shield className="w-5 h-5 text-orange-200" />
          Security Architecture
        </h3>
        <p className="text-stone-500 text-sm mt-1">Manage your encryption keys and active sessions.</p>
      </header>

      <section className="space-y-4">
        <div className="flex items-center justify-between p-6 rounded-3xl bg-stone-950 border border-stone-800">
          <div className="flex gap-4">
            <div className="p-3 bg-orange-200/10 rounded-2xl h-fit">
              <Key className="w-6 h-6 text-orange-200" />
            </div>
            <div>
              <h4 className="text-orange-50 font-medium">Vault Master Key</h4>
              <p className="text-xs text-stone-500 mt-1 max-w-md">
                Your data is encrypted using AES-256-GCM. If you lose this key, your contacts cannot be recovered.
              </p>
            </div>
          </div>
          <button className="px-4 py-2 border border-stone-800 text-stone-300 rounded-xl text-sm hover:bg-stone-900 transition-all">
            Rotate Key
          </button>
        </div>
      </section>

      <section className="space-y-4">
        <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500 ml-1">Active Sessions</h4>
        <div className="space-y-2">
          <div className="flex items-center justify-between p-4 rounded-2xl bg-stone-900/30 border border-stone-800/50">
            <div className="flex items-center gap-4">
              <Monitor className="w-5 h-5 text-stone-400" />
              <div>
                <p className="text-sm text-orange-50 font-medium">Brave on Linux (Ubuntu)</p>
                <p className="text-[10px] text-stone-600 uppercase tracking-tight">192.168.1.15 • Active Now</p>
              </div>
            </div>
            <span className="text-[10px] bg-emerald-500/10 text-emerald-500 px-2 py-1 rounded-full uppercase font-bold">Current</span>
          </div>

          <div className="flex items-center justify-between p-4 rounded-2xl bg-stone-900/10 border border-stone-800/20 opacity-70">
            <div className="flex items-center gap-4">
              <Smartphone className="w-5 h-5 text-stone-500" />
              <div>
                <p className="text-sm text-stone-300 font-medium">Lumath Mobile (iOS)</p>
                <p className="text-[10px] text-stone-600 uppercase tracking-tight">Tailscale IP • 2 hours ago</p>
              </div>
            </div>
            <button className="text-xs text-rose-400 hover:text-rose-300 font-medium">Revoke</button>
          </div>
        </div>
      </section>

      <section className="pt-6 border-t border-stone-900">
        <div className="p-6 rounded-3xl bg-rose-500/5 border border-rose-500/10 group">
          <h4 className="text-rose-400 font-medium flex items-center gap-2">
            <Lock className="w-4 h-4" />
            Extreme Privacy Mode
          </h4>
          <p className="text-xs text-stone-500 mt-2 mb-4">
            Force logout of all devices and require manual entry of the Master Key for every session.
          </p>
          <button className="px-6 py-2 bg-rose-500/20 text-rose-400 rounded-xl text-xs font-bold hover:bg-rose-500 hover:text-white transition-all">
            Enable Lockdown
          </button>
        </div>
      </section>
    </div>
  );
}