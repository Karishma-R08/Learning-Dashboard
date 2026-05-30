import Sidebar from "@/components/dashboard/Sidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden" style={{ backgroundColor: "#080b12" }}>
      <Sidebar />
      <main className="flex-1 overflow-hidden flex flex-col">
        <header className="h-[60px] border-b border-[#1e2a3d] flex items-center justify-between px-6 bg-[#0a0f1a] shrink-0">
          <div className="flex items-center gap-3 flex-1 max-w-sm">
            <div className="flex items-center gap-2 bg-[#141b28] border border-[#1e2a3d] rounded-xl px-3 py-2 flex-1">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-slate-500">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
              <span className="text-xs text-slate-500">Search anything...</span>
              <span className="ml-auto text-[10px] text-slate-600 bg-[#1e2a3d] px-1.5 py-0.5 rounded">⌘K</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative w-8 h-8 rounded-xl bg-[#141b28] border border-[#1e2a3d] flex items-center justify-center text-slate-400 hover:text-white transition-colors">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>
              </svg>
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-violet-500 rounded-full" />
            </button>
          </div>
        </header>
        <div className="flex-1 overflow-hidden">
          {children}
        </div>
      </main>
    </div>
  );
}