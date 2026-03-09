import { Outlet, Link, useLocation, useNavigate } from "react-router";
import { LogOut } from "lucide-react"; // Using Lucide for a clean icon

export default function SettingsLayout() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    // 1. Clear your local storage/session tokens here
    console.log("Logging out of Lumath...");
    
    // 2. Redirect to the login screen
    navigate("/login");
  };

  const navItems = [
    { name: "General", path: "/settings" },
    { name: "Users", path: "/settings/users" },
    { name: "Tags", path: "/settings/tags" },
    { name: "Security", path: "/settings/security" },
    { name: "Personalization", path: "/settings/personalization" },
    { name: "Data (Import/Export)", path: "/settings/data" },
  ];

  return (
    <div className="max-w-7xl mx-auto py-10 px-6">
      <header className="mb-10">
        <h1 className="text-4xl font-semibold text-orange-50">Lumath Settings</h1>
        <p className="text-stone-500 mt-2 font-light">Manage your Lumath instance and data.</p>
      </header>

      <div className="flex flex-col md:flex-row gap-12">
        <aside className="w-full md:w-64 flex flex-col justify-between min-h-[500px]">
          <nav className="space-y-1">
            {navItems.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`block px-4 py-3 rounded-2xl transition-all border ${
                    isActive 
                    ? "bg-orange-200/10 border-orange-200/20 text-orange-200 font-medium" 
                    : "border-transparent text-stone-500 hover:text-stone-300 hover:bg-stone-900/50"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          <div className="pt-8 mt-8 border-t border-stone-900">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 rounded-2xl transition-all group"
            >
              <LogOut className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </aside>

        <div className="flex-1 bg-warm-surface backdrop-blur-md border border-stone-800/50 rounded-[2.5rem] p-8 min-h-[600px]">
          <Outlet />
        </div>
      </div>
    </div>
  );
}