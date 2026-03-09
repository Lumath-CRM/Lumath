import { useState, useRef } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { Search, X, ChevronRight, Users, Hash, Share2 } from "lucide-react";
import { SidebarNetwork } from "./SidebarNetwork";

export default function NetworkFeature() {


  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[80vh]">
      
      <SidebarNetwork />

      <div className="lg:col-span-2 h-full">
        <section className="bg-stone-950 border border-stone-800 rounded-2xl p-10 h-full min-h-[600px] relative overflow-hidden flex flex-col justify-center items-center">

          <div className="relative">
            <div className="absolute inset-0 bg-orange-500/5 blur-[100px] rounded-full" />
            <div className="relative z-10 p-10 border-2 border-dashed border-stone-900 rounded-full animate-pulse">
              <Share2 className="w-20 h-20 text-orange-200/20" />
            </div>
          </div>

          <div className="mt-12 text-center space-y-2 relative z-10">
            <h3 className="text-orange-50 font-medium">Select a Hub or Node</h3>
            <p className="text-sm text-stone-500 max-w-xs mx-auto font-light">
              Choose a tag, company, or person from the sidebar to visualize their specific relationship web.
            </p>
          </div>

          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-900/10 blur-[100px] rounded-full pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-900/5 blur-[100px] rounded-full pointer-events-none" />
        </section>
      </div>
    </div>
  );
}