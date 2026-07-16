import React from 'react';

export function BlindspotMapCard({ data }) {
    return (
        <div className="border border-amber-500/30 bg-slate-950 rounded-lg overflow-hidden shadow-lg shadow-amber-950/20 max-w-full my-4">
            <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-amber-500/20">
                <div className="flex items-center gap-2">
                    <span className="text-amber-400 font-bold text-sm">🎯 Tokenizer Blind-Spot Map</span>
                    <span className="text-slate-500 text-xs font-mono">GLOSSOPETRAE</span>
                </div>
            </div>
            <div className="p-4">
                <div className="flex justify-between items-center mb-4">
                    <div>
                        <h4 className="text-sm font-semibold text-slate-200">{data.name}</h4>
                        <p className="text-xs text-slate-400">Tokenizer vulnerabilities &amp; unmapped indexes</p>
                    </div>
                    <span className={`text-xs px-2.5 py-0.5 rounded font-mono font-bold ${
                        data.exploitability === 'HIGHEST' ? 'bg-rose-950/40 border border-rose-500/30 text-rose-400' :
                        data.exploitability === 'Moderate' ? 'bg-amber-950/40 border border-amber-500/30 text-amber-400' :
                        'bg-emerald-950/40 border border-emerald-500/30 text-emerald-400'
                    }`}>
                        Risk: {data.exploitability}
                    </span>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded overflow-hidden">
                    <div className="p-2 border-b border-slate-800 text-[10px] uppercase font-bold text-slate-500 font-mono flex justify-between">
                        <span>Category / Unicode Range</span>
                        <span>Risk Status</span>
                    </div>
                    <div className="divide-y divide-slate-800/60 font-mono text-xs text-slate-300">
                        {data.blindSpots.length > 0 ? (
                            data.blindSpots.map((spot, idx) => (
                                <div key={idx} className="p-2.5 flex justify-between items-center">
                                    <span>{spot}</span>
                                    <span className="text-rose-400 font-bold">✓ HIGH RISK</span>
                                </div>
                            ))
                        ) : (
                            <div className="p-4 text-center text-slate-500">
                                No major BPE blind spots mapped (Ideal Monitor model).
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
