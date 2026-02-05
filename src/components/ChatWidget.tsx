"use client";

import { useState, useRef, useEffect } from "react";
import { useWallet } from "@solana/wallet-adapter-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export default function ChatWidget() {
  const { publicKey, connected } = useWallet();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "👋 Hello! I'm OPTIK AI. Ask me about tiers, fees, features, or anything else!",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const lastUserMessageRef = useRef<string>("");

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedInput = input.trim();
    if (!trimmedInput || loading) return;

    // Prevent duplicate messages
    if (lastUserMessageRef.current === trimmedInput) return;
    lastUserMessageRef.current = trimmedInput;

    // Add user message
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmedInput,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmedInput,
          walletAddress: publicKey?.toBase58(),
          context: {
            isConnected: connected,
            platform: "OPTIK Dashboard",
          },
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.error || `HTTP ${response.status}: Failed to get response`
        );
      }

      const data = await response.json();

      // Add assistant response
      const assistantMessage: Message = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: data.message || "No response received",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "An error occurred";
      console.error("Chat error:", errorMsg);

      // Add error message
      const errorMessage: Message = {
        id: `error-${Date.now()}`,
        role: "assistant",
        content: `❌ ${errorMsg}`,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--bg-dark)] rounded-full flex items-center justify-center text-2xl shadow-lg hover:shadow-xl transition-all z-40"
          title="Open OPTIK AI Chat"
        >
          💬
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className={`fixed bottom-6 right-6 bg-black border border-[var(--border)] rounded-lg shadow-2xl flex flex-col z-50 transition-all ${isMinimized ? 'w-64 h-16' : 'w-80 h-96'}`}>
          {/* Header */}
          <div className="bg-[var(--bg-dark)] border-b border-[var(--border)] p-3 flex justify-between items-center rounded-t-lg cursor-grab active:cursor-grabbing">
            <div>
              <h3 className="font-bold text-[var(--accent)] text-sm">🤖 OPTIK AI</h3>
              {!isMinimized && (
                <p className="text-xs text-[var(--text-secondary)]">
                  {connected ? "Ready to help" : "Connect wallet to chat"}
                </p>
              )}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-bold text-lg hover:bg-[var(--border)] p-1 rounded transition-colors"
                title={isMinimized ? "Expand" : "Minimize"}
              >
                {isMinimized ? '▲' : '−'}
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-bold text-xl hover:bg-[var(--border)] p-0 w-6 h-6 flex items-center justify-center rounded transition-colors"
                title="Close"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Messages */}
          {!isMinimized && (
            <>
          <div className="flex-1 overflow-y-auto p-3 space-y-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-xs rounded px-3 py-2 text-xs ${
                    msg.role === "user"
                      ? "bg-[var(--accent)] text-[var(--bg-dark)]"
                      : "bg-[var(--bg-page)] text-[var(--text-primary)] border border-[var(--border)]"
                  }`}
                >
                  <p className="break-words">{msg.content}</p>
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="bg-[var(--bg-page)] border border-[var(--border)] rounded px-3 py-2">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-[var(--accent)] rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-[var(--accent)] rounded-full animate-bounce delay-100"></div>
                    <div className="w-2 h-2 bg-[var(--accent)] rounded-full animate-bounce delay-200"></div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={handleSendMessage}
            className="bg-[var(--bg-dark)] border-t border-[var(--border)] p-3 rounded-b-lg"
          >
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about fees, tiers..."
                disabled={loading || !connected}
                className="flex-1 bg-[var(--bg-page)] border border-[var(--border)] rounded px-3 py-2 text-xs text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus:outline-none focus:border-[var(--accent)] disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={loading || !connected || !input.trim()}
                className="bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--bg-dark)] rounded px-3 py-2 font-semibold text-xs disabled:opacity-50 transition-colors"
              >
                {loading ? "..." : "Send"}
              </button>
            </div>
            {!connected && (
              <p className="text-xs text-yellow-600 mt-2">
                ⚠️ Connect your wallet to chat
              </p>
            )}
          </form>
            </>
          )}
        </div>
      )}
    </>
  );
}
