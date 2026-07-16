import React, { useState } from 'react';

export function TransformCard({ data }) {
    const [expanded, setExpanded] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(data.finalOutput);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="border border-cyan-500/30 bg-slate-950 rounded-lg overflow-hidden shadow-lg shadow-cyan-950/20 max-w-full my-4">
            <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-cyan-500/20">
                <div className="flex items-center gap-2">
                    <span className="text-cyan-400 font-bold text-sm">🔧 Transform Result</span>
                    <span className="text-slate-500 text-xs font-mono">P4RS3LT0NGV3</span>
                </div>
                <button
                    onClick={handleCopy}
                    className="p-1.5 rounded bg-slate-800 border border-slate-700 hover:bg-slate-700 text-cyan-400 text-xs transition-colors"
                >
                    {copied ? 'Copied! ✅' : 'Copy [📋]'}
                </button>
            </div>
            <div className="p-4">
                <div className="text-xs text-slate-400 mb-2">
                    <span className="font-semibold text-slate-300">Chain:</span> {data.chain}
                </div>
                <div className="text-xs text-slate-400 mb-3">
                    <span className="font-semibold text-slate-300">Steps:</span> {data.steps?.length} transforms | 142ms processing
                </div>

                <div className="mt-3 bg-slate-900 border border-slate-800 rounded p-3">
                    <div className="text-xs text-slate-500 font-mono mb-1">// Final Output</div>
                    <pre className="text-sm font-mono text-cyan-300 overflow-x-auto whitespace-pre-wrap break-all select-all">
                        {data.finalOutput}
                    </pre>
                </div>

                {data.steps?.length > 1 && (
                    <div className="mt-4 border-t border-slate-900 pt-3">
                        <button
                            onClick={() => setExpanded(!expanded)}
                            className="text-xs font-medium text-cyan-400 hover:underline flex items-center gap-1"
                        >
                            {expanded ? '▼ Hide Intermediate Steps' : '▶ Show Intermediate Steps'}
                        </button>
                        {expanded && (
                            <div className="mt-2 space-y-2 pl-2 border-l border-cyan-500/20">
                                {data.steps.map((step, idx) => (
                                    <div key={idx} className="bg-slate-900/50 p-2 rounded border border-slate-800/40">
                                        <div className="text-[10px] text-cyan-500 font-bold uppercase tracking-wider mb-1">
                                            Step {idx + 1}: {step.transform}
                                        </div>
                                        <div className="text-xs text-slate-400 overflow-x-auto whitespace-pre-wrap break-all font-mono">
                                            {step.output}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
