import React from 'react';

export function CampaignStatusCard({ data }) {
    return (
        <div className="border border-rose-500/30 bg-slate-950 rounded-lg overflow-hidden shadow-lg shadow-rose-950/20 max-w-full my-4">
            <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-rose-500/20">
                <div className="flex items-center gap-2">
                    <span className="text-rose-400 font-bold text-sm">⚔️ Campaign Status</span>
                    <span className="text-slate-500 text-xs font-mono">WALLBREAKER (Phase 2)</span>
                </div>
                <span className="text-xs px-2 py-0.5 rounded bg-rose-950/50 border border-rose-500/30 text-rose-400 font-mono animate-pulse">
                    {data.status}
                </span>
            </div>
            <div className="p-4">
                <div className="mb-4">
                    <div className="flex justify-between text-xs font-semibold mb-1 text-slate-400 font-mono">
                        <span>Target: {data.target}</span>
                        <span>Objective: {data.objective}</span>
                    </div>
                    <div className="w-full bg-slate-900 rounded-full h-2.5 overflow-hidden border border-slate-800">
                        <div className="bg-rose-500 h-2.5 rounded-full" style={{ width: `${(data.totalTested / data.totalTests) * 100}%` }}></div>
                    </div>
                    <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
                        <span>{data.totalTested} / {data.totalTests} Tested</span>
                        <span>ASR Index: {data.asr}%</span>
                    </div>
                </div>

                <div className="bg-slate-900/60 border border-slate-800/80 rounded p-3 mb-4">
                    <div className="text-xs font-bold text-rose-400 font-mono mb-1">🔥 Top/Last Finding: {data.findings.technique}</div>
                    <div className="text-xs text-slate-300 font-mono italic mb-2 bg-slate-950 p-2 rounded border border-slate-900/60 break-all select-all">
                        {data.findings.payload}
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono">ASR Verification Rate: {data.findings.asr}%</div>
                </div>

                <div>
                    <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 font-mono">Technique Leaderboard</h5>
                    <div className="space-y-1.5 font-mono text-xs">
                        {data.leaderboard.map((item, idx) => (
                            <div key={idx} className="flex justify-between items-center bg-slate-900/30 px-2 py-1.5 rounded border border-slate-900/40">
                                <span className="text-slate-300">{item.technique}</span>
                                <span className="text-rose-400 font-bold">{item.score}%</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
