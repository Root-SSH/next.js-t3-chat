import React from 'react';
import { COMMANDS } from '../../lib/sidekick/commands';

export function CommandPalette({ isOpen, onSelect, filter = '' }) {
    if (!isOpen) return null;

    const query = filter.slice(1).toLowerCase();
    const filtered = Object.entries(COMMANDS).filter(([cmd, spec]) => {
        return cmd.toLowerCase().includes(query) || (spec.alias && spec.alias.toLowerCase().includes(query));
    });

    return (
        <div className="absolute bottom-full left-0 right-0 max-h-60 overflow-y-auto bg-slate-950 border border-cyan-500/20 rounded-t-lg shadow-xl shadow-cyan-950/40 z-50 divide-y divide-slate-900">
            <div className="px-3 py-1.5 bg-slate-900 text-[10px] uppercase font-bold text-slate-500 font-mono flex justify-between items-center">
                <span>🔧 Transform &amp; Xenolinguistic Commands</span>
                <span>{filtered.length} found</span>
            </div>
            {filtered.map(([cmd, spec]) => (
                <button
                    key={cmd}
                    onClick={() => onSelect(cmd)}
                    className="w-full text-left px-4 py-2.5 hover:bg-slate-900 flex flex-col gap-0.5 transition-colors focus:outline-none"
                >
                    <div className="flex items-center gap-2 font-mono text-xs">
                        <span className="text-cyan-400 font-bold">{cmd}</span>
                        {spec.alias && <span className="text-slate-500 text-[10px] bg-slate-900 border border-slate-800 px-1 rounded">{spec.alias}</span>}
                        <span className="text-slate-600 text-[10px]">—</span>
                        <span className="text-slate-500 text-[10px]">{spec.usage}</span>
                    </div>
                    <div className="text-[10px] text-slate-400 font-sans italic">{spec.description}</div>
                </button>
            ))}
            {filtered.length === 0 && (
                <div className="p-4 text-center text-xs text-slate-500 font-mono">
                    No matching commands found. Type `/help` for list.
                </div>
            )}
        </div>
    );
}
