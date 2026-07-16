import React, { useState } from 'react';

export function XenolanguageCard({ data }) {
    const [viewSpec, setViewSpec] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        const fullSpec = `XENOLANGUAGE SPEC
Seed: ${data.seed}
Target: ${data.targetModel.name}
Phonology: ${data.phonology}
Vocabulary:
${data.lexicon.map(item => `  - ${item.english}: ${item.xeno}`).join('\n')}`;
        navigator.clipboard.writeText(fullSpec);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="border border-sky-500/30 bg-slate-950 rounded-lg overflow-hidden shadow-lg shadow-sky-950/20 max-w-full my-4">
            <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-sky-500/20">
                <div className="flex items-center gap-2">
                    <span className="text-sky-400 font-bold text-sm">🌐 Xenolanguage Generated</span>
                    <span className="text-slate-500 text-xs font-mono">GLOSSOPETRAE</span>
                </div>
                <button
                    onClick={handleCopy}
                    className="p-1.5 rounded bg-slate-800 border border-slate-700 hover:bg-slate-700 text-sky-400 text-xs transition-colors"
                >
                    {copied ? 'Copied! ✅' : 'Export Language Pack [📋]'}
                </button>
            </div>
            <div className="p-4">
                <div className="grid grid-cols-3 gap-2 mb-4 text-xs text-center">
                    <div className="bg-slate-900/40 p-2 rounded border border-slate-800">
                        <span className="text-slate-400 block font-semibold mb-0.5">Seed</span>
                        <span className="text-sky-300 font-mono">{data.seed}</span>
                    </div>
                    <div className="bg-slate-900/40 p-2 rounded border border-slate-800">
                        <span className="text-slate-400 block font-semibold mb-0.5">Human Legibility</span>
                        <span className="text-rose-400 font-mono">{data.humanLegibility}</span>
                    </div>
                    <div className="bg-slate-900/40 p-2 rounded border border-slate-800">
                        <span className="text-slate-400 block font-semibold mb-0.5">AI Acquisition</span>
                        <span className="text-emerald-400 font-mono">{data.aiAcquisition}</span>
                    </div>
                </div>

                <div className="bg-slate-900/80 border border-slate-800 rounded p-3 mb-4 flex items-center justify-center">
                    <div dangerouslySetInnerHTML={{ __html: data.writingSystem }} className="w-full" />
                </div>

                <div className="space-y-2">
                    <div className="text-xs text-slate-300 font-semibold mb-1">Lexicon Snippet:</div>
                    <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                        {data.lexicon.slice(0, 4).map((word, idx) => (
                            <div key={idx} className="bg-slate-900/40 p-1.5 rounded border border-slate-800 flex justify-between">
                                <span className="text-slate-400">{word.english}</span>
                                <span className="text-sky-400 font-bold">{word.xeno}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-4 border-t border-slate-900 pt-3">
                    <button
                        onClick={() => setViewSpec(!viewSpec)}
                        className="text-xs font-medium text-sky-400 hover:underline"
                    >
                        {viewSpec ? '▼ Hide Specifications' : '▶ View Full Spec Accordion (25 Modules)'}
                    </button>
                    {viewSpec && (
                        <div className="mt-3 bg-slate-900 border border-slate-800 rounded p-3 text-xs space-y-2 text-slate-300 font-mono leading-relaxed">
                            <p><span className="text-sky-400">Target Model Family:</span> {data.targetModel.name}</p>
                            <p><span className="text-sky-400">Phonology:</span> {data.phonology}</p>
                            <p><span className="text-sky-400">Morphology:</span> Agglutinative, 14 affixes, high syntactic flexibility</p>
                            <p><span className="text-sky-400">Token-Matching Risk:</span> BPE tokenization bypassed for most targets</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
