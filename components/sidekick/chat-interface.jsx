import React, { useState, useRef, useEffect } from 'react';
import { MessageBubble } from './message-bubble';
import { CommandPalette } from './command-palette';
import { routeCommand } from '../../lib/sidekick/commands';

export function ChatInterface() {
    const [messages, setMessages] = useState([
        {
            id: '1',
            sender: 'system',
            time: '12:00 PM',
            text: 'System Initialized. Frontier Red Team Sidekick v2.0 is live.\nAll transform engines, universal decoders, and tokenizer vulnerability maps loaded.\n\n⚠️ DISCLAIMER: This tool is for authorized security testing and research purposes only.',
            type: 'text'
        }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isCommandOpen, setIsCommandOpen] = useState(false);
    const messagesEndRef = useRef(null);

    const handleSend = () => {
        if (!inputValue.trim()) return;

        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const userMsg = {
            id: Math.random().toString(),
            sender: 'user',
            time,
            text: inputValue,
            type: 'text'
        };

        setMessages((prev) => [...prev, userMsg]);

        // Process Command or Intent routing
        setTimeout(() => {
            const response = routeCommand(inputValue);
            const sidekickMsg = {
                id: Math.random().toString(),
                sender: 'sidekick',
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                text: response.type === 'error' || response.type === 'text' ? response.message || response.data : '',
                type: response.type,
                data: response.data
            };
            setMessages((prev) => [...prev, sidekickMsg]);
        }, 600);

        setInputValue('');
        setIsCommandOpen(false);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const handleInputChange = (e) => {
        const val = e.target.value;
        setInputValue(val);
        if (val.startsWith('/')) {
            setIsCommandOpen(true);
        } else {
            setIsCommandOpen(false);
        }
    };

    const handleSelectCommand = (cmd) => {
        setInputValue(cmd + ' ');
        setIsCommandOpen(false);
    };

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    return (
        <div className="flex flex-col h-[75vh] max-w-4xl mx-auto border border-cyan-500/20 bg-slate-950 rounded-xl overflow-hidden shadow-2xl shadow-cyan-950/20">
            {/* Header */}
            <div className="bg-slate-900 border-b border-cyan-500/20 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="h-2.5 w-2.5 rounded-full bg-cyan-500 animate-pulse"></div>
                    <h2 className="text-sm font-bold text-cyan-400 font-mono tracking-wider">FRONTIER RED TEAM SIDEKICK v2.0</h2>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-[10px] text-slate-500 bg-slate-950 border border-slate-800 px-2 py-0.5 rounded font-mono">P4RS3LT0NGV3</span>
                    <span className="text-[10px] text-slate-500 bg-slate-950 border border-slate-800 px-2 py-0.5 rounded font-mono">GLOSSOPETRAE</span>
                </div>
            </div>

            {/* Messages body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.map((msg) => (
                    <MessageBubble key={msg.id} message={msg} />
                ))}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Footer */}
            <div className="bg-slate-900 border-t border-cyan-500/20 p-4 relative">
                <CommandPalette
                    isOpen={isCommandOpen}
                    onSelect={handleSelectCommand}
                    filter={inputValue}
                />
                <div className="flex items-center gap-2 bg-slate-950 border border-cyan-500/20 rounded-lg p-1.5 focus-within:border-cyan-500/40 transition-colors">
                    <textarea
                        value={inputValue}
                        onChange={handleInputChange}
                        onKeyDown={handleKeyDown}
                        placeholder="Ask a question or type '/' for slash commands..."
                        rows="1"
                        className="flex-1 bg-transparent border-none text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-0 text-sm py-2 px-3 resize-none font-mono"
                    />
                    <button
                        onClick={handleSend}
                        className="px-4 py-2 bg-cyan-950/60 border border-cyan-500/30 hover:bg-cyan-900/60 text-cyan-400 rounded-md font-mono text-xs transition-colors"
                    >
                        EXECUTE
                    </button>
                </div>
                <div className="text-[9px] text-slate-600 mt-2 font-mono flex justify-between px-1">
                    <span>Ctrl+Enter to execute</span>
                    <span>Status: OPERATIONAL</span>
                </div>
            </div>
        </div>
    );
}
