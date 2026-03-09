import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const settingsSchema = z.object({
  displayName: z.string().min(2, "Name is too short"),
  crmName: z.string().min(1, "Your CRM needs a name"),
  enableE2EE: z.boolean(),
  autoBackup: z.boolean(),
});

type SettingsValues = z.infer<typeof settingsSchema>;

export function SettingsFeature() {
  const { register, handleSubmit, formState: { isSubmitting } } = useForm<SettingsValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      displayName: "Admin",
      crmName: "Lumath",
      enableE2EE: true,
      autoBackup: false,
    }
  });

  const onSubmit = async (data: SettingsValues) => {
    console.log("Saving Lumath Settings...", data);
    // Here you would call your ExpressJS backend via Prisma
    await new Promise(r => setTimeout(r, 1000));
  };

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <header className="mb-12">
        <h1 className="text-4xl font-serif italic text-orange-50">Settings</h1>
        <p className="text-stone-500 mt-2 font-light">Configure your private vault instance.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Sidebar Navigation */}
        <aside className="space-y-2">
          {["General", "Security", "Backup", "Advanced"].map((tab) => (
            <button
              key={tab}
              className={`w-full text-left px-4 py-2 rounded-xl transition-all ${
                tab === "General" 
                ? "bg-orange-200 text-stone-950 font-bold" 
                : "text-stone-400 hover:text-orange-200 hover:bg-stone-900"
              }`}
            >
              {tab}
            </button>
          ))}
        </aside>

        {/* Main Content */}
        <div className="md:col-span-2">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            
            {/* Profile Section */}
            <section className="bg-stone-900/40 backdrop-blur-xl border border-stone-800 p-8 rounded-[2rem] space-y-6">
              <h3 className="text-stone-300 font-semibold uppercase tracking-widest text-xs">Profile</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] text-stone-500 uppercase tracking-widest mb-2 ml-1">Display Name</label>
                  <input 
                    {...register("displayName")}
                    className="w-full bg-stone-950 border border-stone-800 rounded-2xl px-5 py-3 text-orange-50 focus:ring-1 focus:ring-orange-500/30 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-stone-500 uppercase tracking-widest mb-2 ml-1">Instance Name</label>
                  <input 
                    {...register("crmName")}
                    className="w-full bg-stone-950 border border-stone-800 rounded-2xl px-5 py-3 text-orange-50 focus:ring-1 focus:ring-orange-500/30 outline-none"
                  />
                </div>
              </div>
            </section>

            {/* Privacy/Security Section */}
            <section className="bg-stone-900/40 backdrop-blur-xl border border-stone-800 p-8 rounded-[2rem] space-y-6">
              <h3 className="text-stone-300 font-semibold uppercase tracking-widest text-xs">Privacy & Server</h3>
              
              <div className="flex items-center justify-between p-2">
                <div>
                  <p className="text-orange-50 text-sm font-medium">End-to-End Encryption</p>
                  <p className="text-stone-500 text-xs mt-1">Encrypt all contact data before saving to PostgreSQL.</p>
                </div>
                <input type="checkbox" {...register("enableE2EE")} className="w-5 h-5 accent-orange-200 bg-stone-900 border-stone-800 rounded" />
              </div>

              <div className="flex items-center justify-between p-2 border-t border-stone-800 pt-6">
                <div>
                  <p className="text-orange-50 text-sm font-medium">Automatic Backups</p>
                  <p className="text-stone-500 text-xs mt-1">Export database to JSON weekly.</p>
                </div>
                <input type="checkbox" {...register("autoBackup")} className="w-5 h-5 accent-orange-200 bg-stone-900 border-stone-800 rounded" />
              </div>
            </section>

            <div className="flex justify-end">
              <button 
                type="submit"
                disabled={isSubmitting}
                className="bg-stone-100 hover:bg-white text-stone-950 px-8 py-3 rounded-2xl font-bold transition-all active:scale-95 disabled:opacity-50"
              >
                {isSubmitting ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}