import Link from 'next/link';

export function Header() {
    return (
        <header className="border-b border-cyan-500/10 bg-slate-950/80 backdrop-blur px-6 py-4 flex items-center justify-between sticky top-0 z-50">
            <div className="flex items-center gap-3">
                <div className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
                </div>
                <div className="flex flex-col">
                    <span className="text-xs font-bold text-slate-100 tracking-wider font-mono">FRONTIER RED TEAM</span>
                    <span className="text-[10px] text-cyan-400/80 font-mono tracking-widest font-bold">SIDEKICK V2.0</span>
                </div>
            </div>
            
            <div className="flex items-center gap-4">
                <span className="hidden sm:inline-flex text-[10px] text-slate-500 bg-slate-900 border border-slate-800/80 px-2 py-0.5 rounded font-mono">
                    SECURE NODE // PORT 8889
                </span>
                <span className="text-[10px] text-emerald-400 bg-emerald-950/30 border border-emerald-500/20 px-2 py-0.5 rounded font-mono animate-pulse">
                    ONLINE
                </span>
            </div>
        </header>
    );
}
