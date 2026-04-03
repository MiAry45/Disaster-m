"use client";
import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X } from "lucide-react";

export default function FirstAidAssistant({ userLocation = null }) {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { from: "assistant", text: "👋 Hello, I'm FirstAidAssist — your disaster & first-aid helper. How can I help?" }
    ]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const bottomRef = useRef();

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    async function sendMessage(msg) {
        if (!msg || loading) return;
        setMessages(prev => [...prev, { from: "user", text: msg }]);
        setInput("");
        setLoading(true);

        try {
            const res = await fetch("/api/assistant", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message: msg, context: { location: userLocation } })
            });

            const data = await res.json();
            if (data.error) throw new Error(data.error);
            setMessages(prev => [...prev, { from: "assistant", text: data.reply }]);
        } catch (err) {
            console.error(err);
            setMessages(prev => [...prev, { from: "assistant", text: "⚠️ Something went wrong. Try again later." }]);
        } finally {
            setLoading(false);
        }
    }

    function handleKey(e) {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            sendMessage(input.trim());
        }
    }

    return (
        <div className="relative">
            {/* Floating Toggle Button */}
            <button
                onClick={() => setIsOpen(prev => !prev)}
                className="relative w-14 h-14 flex items-center justify-center rounded-full
                   bg-gradient-to-br from-neutral-100 to-neutral-300 text-neutral-900 
                   shadow-[4px_4px_10px_rgba(0,0,0,0.4),-3px_-3px_10px_rgba(255,255,255,0.15)]
                   hover:scale-110 transition-transform duration-300"
                aria-label="Toggle First Aid Assistant"
            >
                {isOpen ? <X size={26} /> : <MessageSquare size={26} />}
            </button>

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 30 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 30 }}
                        transition={{ duration: 0.3 }}
                        className="absolute bottom-20 left-0 w-80 md:w-96 z-50"
                    >
                        <div
                            className="relative flex flex-col h-[420px] overflow-hidden rounded-2xl 
                         border border-neutral-700 bg-neutral-900 text-neutral-100 
                         shadow-[8px_8px_20px_rgba(0,0,0,0.8),-4px_-4px_15px_rgba(255,255,255,0.08)]
                         hover:shadow-[10px_10px_25px_rgba(0,0,0,0.9),-6px_-6px_18px_rgba(255,255,255,0.12)]
                         transition-all duration-300 ease-in-out"
                        >
                            {/* Header */}
                            <div className="p-3 bg-neutral-950 border-b border-neutral-800 flex items-center justify-between">
                                <h2 className="font-semibold tracking-wide">FirstAidAssist</h2>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="text-neutral-400 hover:text-white transition"
                                >
                                    <X size={18} />
                                </button>
                            </div>

                            {/* Messages */}
                            <div className="flex-1 p-3 overflow-y-auto custom-scrollbar">
                                {messages.map((m, i) => (
                                    <div key={i} className={`mb-3 ${m.from === "user" ? "text-right" : "text-left"}`}>
                                        <div
                                            className={`inline-block p-2 rounded-lg max-w-[90%] leading-snug
                      ${m.from === "user"
                                                    ? "bg-neutral-800 text-neutral-100 shadow-inner shadow-neutral-700"
                                                    : "bg-neutral-100 text-neutral-900 shadow-[inset_0_0_8px_rgba(0,0,0,0.3)]"
                                                }`}
                                        >
                                            <span className="whitespace-pre-wrap text-sm">{m.text}</span>
                                        </div>
                                    </div>
                                ))}
                                <div ref={bottomRef} />
                            </div>

                            {/* Input area */}
                            <div className="border-t border-neutral-800 p-3 bg-neutral-950">
                                <textarea
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyDown={handleKey}
                                    placeholder="Type your question..."
                                    className="w-full bg-neutral-900 border border-neutral-700 rounded-lg p-2 
                             text-sm resize-none text-neutral-100 placeholder-neutral-500 
                             focus:outline-none focus:ring-1 focus:ring-neutral-400"
                                    rows="2"
                                />
                                <div className="mt-2">
                                    <button
                                        onClick={() => sendMessage(input.trim())}
                                        disabled={loading || !input.trim()}
                                        className="w-full py-2 rounded-lg font-medium text-sm
                               bg-gradient-to-br from-neutral-200 to-neutral-50 text-neutral-900
                               hover:from-neutral-100 hover:to-white
                               shadow-[2px_2px_6px_rgba(0,0,0,0.5),-2px_-2px_6px_rgba(255,255,255,0.1)]
                               active:shadow-inner active:from-neutral-300 transition-all duration-200 disabled:opacity-50"
                                    >
                                        {loading ? "Thinking..." : "Send"}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
