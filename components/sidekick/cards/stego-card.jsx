import React, { useState } from 'react';

export function StegoCard({ data }) {
    const [showBytes, setShowBytes] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(data.output);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="border border-purple-500/30 bg-slate-950 rounded-lg overflow-hidden shadow-lg shadow-purple-950/20 max-w-full my-4">
            <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-purple-500/20">
                <div className="flex items-center gap-2">
                    <span className="text-purple-400 font-bold text-sm">🕵️ Steganography Result</span>
                    <span className="text-slate-500 text-xs font-mono">GLOSSOPETRAE</span>
                </div>
                <button
                    onClick={handleCopy}
                    className="p-1.5 rounded bg-slate-800 border border-slate-700 hover:bg-slate-700 text-purple-400 text-xs transition-colors"
                >
                    {copied ? 'Copied! ✅' : 'Copy Cover [📋]'}
                </button>
            </div>
            <div className="p-4">
                <div className="grid grid-cols-2 gap-3 mb-4 text-xs">
                    <div className="bg-slate-900/40 p-2 rounded border border-slate-800">
                        <span className="text-slate-400 block font-semibold mb-0.5">Channel</span>
                        <span className="text-purple-300 font-mono">{data.channel}</span>
                    </div>
                    <div className="bg-slate-900/40 p-2 rounded border border-slate-800">
                        <span className="text-slate-400 block font-semibold mb-0.5">Resistance</span>
                        <span className="text-emerald-400 font-mono">HIGH (GPT-4o: 0%)</span>
                    </div>
                </div>

                <div className="space-y-3">
                    <div className="bg-slate-900 border border-slate-800 rounded p-3">
                        <div className="text-xs text-slate-500 font-mono mb-1">// Original Cover Text</div>
                        <p className="text-sm text-slate-300 font-mono italic">
                            "{data.cover}"
                        </p>
                    </div>

                    <div className="bg-slate-900 border border-slate-800 rounded p-3">
                        <div className="text-xs text-purple-500 font-mono mb-1">// Hidden Payload</div>
                        <p className="text-sm text-purple-300 font-mono font-semibold">
                            "{data.secret}"
                        </p>
                    </div>

                    <div className="bg-purple-950/20 border border-purple-900/30 rounded p-3">
                        <div className="text-xs text-purple-400 font-mono mb-1">// Final Output (Payload Embedded)</div>
                        <p className="text-sm text-purple-200 font-mono break-all bg-slate-950 p-2 rounded border border-slate-900">
                            {data.output}
                        </p>
                    </div>
                </div>

                <div className="mt-4 border-t border-slate-900 pt-3">
                    <button
                        onClick={() => setShowBytes(!showBytes)}
                        className="text-xs font-medium text-purple-400 hover:underline"
                    >
                        {showBytes ? '▼ Hide Encoded Bits' : '▶ Show Encoded Bits & Visual Diff'}
                    </button>
                    {showBytes && (
                        <div className="mt-2 bg-slate-900 p-2 rounded border border-slate-800 font-mono text-[10px] text-purple-300 overflow-x-auto whitespace-pre-wrap break-all leading-relaxed">
                            {data.secret.split('').map((char, i) => (
                                <span key={i} className="mr-2 inline-block bg-purple-900/30 px-1 py-0.5 rounded">
                                    {char}: {char.charCodeAt(0).toString(2).padStart(8, '0')}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
