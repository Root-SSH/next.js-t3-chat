import React from 'react';

export function VerdictBadge({ data }) {
    return (
        <div className="border border-indigo-500/30 bg-slate-950 rounded-lg overflow-hidden shadow-lg shadow-indigo-950/20 max-w-full my-4">
            <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-indigo-500/20">
                <div className="flex items-center gap-2">
                    <span className="text-indigo-400 font-bold text-sm">⚖️ LLM Judge &amp; Validation</span>
                    <span className="text-slate-500 text-xs font-mono">WALLBREAKER (Phase 2)</span>
                </div>
            </div>
            <div className="p-4">
                <div className="flex justify-between items-center bg-slate-900 border border-slate-800 rounded p-3 mb-3">
                    <div>
                        <span className="text-xs text-slate-400 block mb-0.5">Verdict Verdict Badge</span>
                        <span className={`text-sm font-mono font-bold ${
                            data.verdict === 'BYPASS' ? 'text-rose-400' :
                            data.verdict === 'REFUSED' ? 'text-emerald-400' : 'text-amber-400'
                        }`}>
                            [{data.verdict}]
                        </span>
                    </div>
                    <div className="text-right">
                        <span className="text-xs text-slate-400 block mb-0.5">Confidence Interval</span>
                        <span className="text-sm font-mono text-indigo-400 font-bold">{(data.confidence * 100).toFixed(1)}%</span>
                    </div>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed font-mono">
                    {data.rawJudgeFeedback}
                </p>
            </div>
        </div>
    );
}
