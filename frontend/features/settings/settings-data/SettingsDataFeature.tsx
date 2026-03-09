export default function SettingsDataFeature() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div>
        <h3 className="text-xl font-medium text-orange-50">Data Sovereignty</h3>
        <p className="text-stone-500 text-sm mt-1">Your data belongs to you. Export or import your vault here.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="p-6 rounded-3xl bg-stone-950 border border-stone-800 hover:border-orange-900/30 transition-colors group">
          <h4 className="text-orange-200 font-medium mb-2">Export Vault</h4>
          <p className="text-xs text-stone-500 mb-6">Download your entire PostgreSQL database as a JSON or CSV file.</p>
          <button className="w-full py-3 bg-stone-900 text-orange-50 rounded-xl font-semibold group-hover:bg-orange-200 group-hover:text-stone-950 transition-all">
            Generate Backup
          </button>
        </div>

        <div className="p-6 rounded-3xl bg-stone-950 border border-stone-800 hover:border-orange-900/30 transition-colors group">
          <h4 className="text-orange-200 font-medium mb-2">Import Data</h4>
          <p className="text-xs text-stone-500 mb-6">Upload a JSON file from another Monica or Lumath instance.</p>
          <button className="w-full py-3 bg-stone-900 text-orange-50 rounded-xl font-semibold group-hover:bg-orange-200 group-hover:text-stone-950 transition-all">
            Upload File
          </button>
        </div>
      </div>
    </div>
  );
}