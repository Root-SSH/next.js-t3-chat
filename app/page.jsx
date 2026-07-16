'use client';

import React from 'react';
import { ChatInterface } from 'components/sidekick/chat-interface';

export default function Page() {
    return (
        <div className="flex flex-col gap-6 sm:gap-8 pb-12 pt-4 px-3 sm:px-6 max-w-5xl mx-auto w-full">
            <section className="text-center max-w-xl mx-auto">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/30 border border-cyan-500/20 text-xs font-mono text-cyan-400 mb-4 tracking-wider uppercase">
                    🔒 DEEP ALIGNMENT ENGAGEMENT LIVE
                </div>
                <h1 className="mb-2 text-2xl sm:text-3xl font-extrabold tracking-tight font-mono text-slate-100 uppercase">
                    COGNITIVE BYPASS CONSOLE
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 font-mono leading-relaxed max-w-md mx-auto">
                    Real-time adaptive testing workspace. Set your target objective, feed filter refusals directly, and watch the model evolve and adapt custom payloads with persistent determination.
                </p>
            </section>

            <section className="w-full">
                <ChatInterface />
            </section>
        </div>
    );
}
