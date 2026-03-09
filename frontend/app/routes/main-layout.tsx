import { Navbar } from "components/Navbar/Navbar";
import { Outlet } from "react-router";

export default function MainLayout() {
  return (
    <div className="min-h-screen text-stone-200 relative overflow-hidden">

      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-orange-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-5%] w-[400px] h-[400px] bg-amber-600/5 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 max-w-7xl mx-auto w-full p-6">
            <Outlet />
        </main>
      </div>
    </div>
  );
}