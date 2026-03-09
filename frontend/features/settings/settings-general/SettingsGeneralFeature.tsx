import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Settings, Globe, Clock, Home } from "lucide-react";

const generalSchema = z.object({
  instanceName: z.string().min(2, "Instance name is required"),
  ownerName: z.string().min(2, "Owner name is required"),
  timezone: z.string(),
  language: z.string(),
});

type GeneralValues = z.infer<typeof generalSchema>;

export default function SettingsGeneralFeature() {
  const { register, handleSubmit, formState: { isSubmitting } } = useForm<GeneralValues>({
    resolver: zodResolver(generalSchema),
    defaultValues: {
      instanceName: "Lumath Vault",
      ownerName: "Admin",
      timezone: "UTC-8 (Pacific Time)",
      language: "English",
    }
  });

  const onSubmit = async (data: GeneralValues) => {
    console.log("Updating Lumath Instance:", data);
    await new Promise(r => setTimeout(r, 1000));
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <header>
        <h3 className="text-xl font-medium text-orange-50 flex items-center gap-3">
          <Settings className="w-5 h-5 text-orange-200" />
          General Configuration
        </h3>
        <p className="text-stone-500 text-sm mt-1">Basic identity and regional settings for your node.</p>
      </header>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <section className="bg-stone-900/40 backdrop-blur-xl border border-stone-800 p-8 rounded-[2.5rem] space-y-6">
          <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500 flex items-center gap-2">
            <Home className="w-3 h-3" /> Instance Identity
          </h4>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-[10px] text-stone-500 uppercase tracking-widest mb-2 ml-1">Vault Name</label>
              <input 
                {...register("instanceName")}
                className="w-full bg-stone-950 border border-stone-800 rounded-2xl px-5 py-3 text-orange-50 focus:ring-1 focus:ring-orange-500/30 outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-[10px] text-stone-500 uppercase tracking-widest mb-2 ml-1">Owner Alias</label>
              <input 
                {...register("ownerName")}
                className="w-full bg-stone-950 border border-stone-800 rounded-2xl px-5 py-3 text-orange-50 focus:ring-1 focus:ring-orange-500/30 outline-none transition-all"
              />
            </div>
          </div>
        </section>

        <section className="bg-stone-900/40 backdrop-blur-xl border border-stone-800 p-8 rounded-[2.5rem] space-y-6">
          <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500 flex items-center gap-2">
            <Globe className="w-3 h-3" /> Localization
          </h4>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-[10px] text-stone-500 uppercase tracking-widest mb-2 ml-1">Preferred Language</label>
              <select 
                {...register("language")}
                className="w-full bg-stone-950 border border-stone-800 rounded-2xl px-5 py-3 text-stone-400 focus:text-orange-50 outline-none appearance-none"
              >
                <option>English</option>
                <option>Spanish</option>
                <option>French</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] text-stone-500 uppercase tracking-widest mb-2 ml-1">System Timezone</label>
              <div className="relative">
                <select 
                  {...register("timezone")}
                  className="w-full bg-stone-950 border border-stone-800 rounded-2xl px-5 py-3 text-stone-400 focus:text-orange-50 outline-none appearance-none"
                >
                  <option>UTC-8 (Pacific Time)</option>
                  <option>UTC-5 (Eastern Time)</option>
                  <option>UTC+0 (Greenwich Mean Time)</option>
                </select>
                <Clock className="absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-600 pointer-events-none" />
              </div>
            </div>
          </div>
        </section>

        <div className="flex justify-end pt-4">
          <button 
            type="submit"
            disabled={isSubmitting}
            className="bg-orange-200 hover:bg-orange-100 text-stone-950 px-10 py-4 rounded-2xl font-bold transition-all active:scale-[0.98] disabled:opacity-50 shadow-xl shadow-orange-900/10"
          >
            {isSubmitting ? "Updating Vault..." : "Save Configuration"}
          </button>
        </div>
      </form>
    </div>
  );
}