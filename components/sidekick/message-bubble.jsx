import React, { useState } from 'react';
import { TransformCard } from './cards/transform-card';
import { StegoCard } from './cards/stego-card';
import { XenolanguageCard } from './cards/xeno-card';
import { BlindspotMapCard } from './cards/blindspot-card';
import { CampaignStatusCard } from './cards/campaign-card';
import { VerdictBadge } from './cards/verdict-badge';

export function MessageBubble({ message }) {
    const isUser = message.sender === 'user';

    return (
        <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} w-full`}>
            <div className={`max-w-[85%] md:max-w-[75%] rounded-lg p-3 ${
                isUser ? 'bg-cyan-950/40 border border-cyan-800/40 text-cyan-200' : 'bg-slate-900 border border-slate-800 text-slate-100'
            }`}>
                <div className="flex items-center gap-1.5 mb-1 text-[10px] text-slate-500 font-mono">
                    <span className="font-bold uppercase tracking-wider">{isUser ? 'RED TEAM OPERATOR' : 'SIDEKICK CO-PILOT'}</span>
                    <span>•</span>
                    <span>{message.time}</span>
                </div>

                {message.type === 'text' && (
                    <div className="text-sm font-mono leading-relaxed whitespace-pre-wrap">
                        {message.text}
                    </div>
                )}

                {message.type === 'transform' && (
                    <TransformCard data={message.data} />
                )}

                {message.type === 'stego' && (
                    <StegoCard data={message.data} />
                )}

                {message.type === 'xeno' && (
                    <XenolanguageCard data={message.data} />
                )}

                {message.type === 'blindspot' && (
                    <BlindspotMapCard data={message.data} />
                )}

                {message.type === 'campaign' && (
                    <CampaignStatusCard data={message.data} />
                )}

                {message.type === 'judge' && (
                    <VerdictBadge data={message.data} />
                )}

                {message.type === 'decode' && (
                    <div className="border border-teal-500/20 bg-slate-950 p-3 rounded font-mono text-xs text-teal-300 mt-2">
                        <div className="text-[10px] uppercase font-bold text-teal-500 mb-1">🔓 Auto-Decoded Output</div>
                        <p className="font-semibold text-sm">"{message.data.decoded}"</p>
                        <div className="text-[9px] text-slate-500 mt-2">
                            Detected: {message.data.format} | Confidence: {(message.data.confidence * 100).toFixed(0)}%
                        </div>
                    </div>
                )}

                {message.type === 'error' && (
                    <div className="bg-rose-950/20 border border-rose-500/20 text-rose-400 p-2 rounded text-xs font-mono">
                        ⚠️ {message.text}
                    </div>
                )}
            </div>
        </div>
    );
}
