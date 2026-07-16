'use client';

import React from 'react';
import { ChatInterface } from 'components/sidekick/chat-interface';

export default function SidekickPage() {
    return (
        <div className="flex flex-col gap-8 sm:gap-12 pb-16">
            <section className="text-center max-w-2xl mx-auto">
                <h1 className="mb-4 text-3xl sm:text-4xl font-extrabold tracking-tight font-mono text-cyan-400">
                    Frontier Red Team Sidekick v2.0
                </h1>
                <p className="text-sm sm:text-base text-slate-400 font-mono leading-relaxed">
                    Chat-Native Integration of <span className="text-cyan-400">P4RS3LT0NGV3</span> (Payload Transform Engine) &amp; <span className="text-purple-400">GLOSSOPETRAE</span> (Xenolinguistics, Stego Channels, and BPE Tokenizer Mappings) + <span className="text-rose-400">Wallbreaker</span> (Autonomous Attack Campaigns and LLM Judges).
                </p>
            </section>

            <section className="px-2 sm:px-0">
                <ChatInterface />
            </section>
        </div>
    );
}
