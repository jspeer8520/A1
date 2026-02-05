"use client";

import { useState, useRef, useEffect } from "react";
import { useWallet } from "@solana/wallet-adapter-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export default function ChatComponent() {
  const { publicKey, connected } = useWallet();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "👋 Hello! I'm OPTIK AI Assistant. I can help you with questions about your store, subscription tiers, fees, NFT features, and more. How can I help you today?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!input.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);
    setError("");

    try {
      console.log("Sending message to API...");
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: input,
          walletAddress: publicKey?.toBase58(),
          context: {
            isConnected: connected,
            platform: "OPTIK Dashboard",
          },
        }),
      });

      console.log("Response status:", response.status);

      if (!response.ok) {
        const errorData = await response.json();
        console.error("API error response:", errorData);
        throw new Error(errorData.error || `HTTP ${response.status}: Failed to get response from AI`);
      }

      const data = await response.json();
      console.log("API response received:", data);

      // Add assistant response
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.message || "No response received",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "An error occurred";
      console.error("Chat error:", errorMsg, err);
      setError(errorMsg);
      
      // Add error message to chat
      const errorMessage: Message = {
        id: (Date.now() + 2).toString(),
        role: "assistant",
        content: `❌ Error: ${errorMsg}. Using keyword matching instead...`,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-black text-white">
      {/* Header */}
      <div className="bg-[var(--bg-dark)] border-b border-[var(--border)] p-4">
        <h2 className="text-lg font-bold text-[var(--accent)]">🤖 OPTIK AI Assistant</h2>
        <p className="text-xs text-[var(--text-secondary)] mt-1">
          Ask questions about your store, fees, features, and more
        </p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-xs lg:max-w-md xl:max-w-lg rounded-lg px-4 py-2 ${
                msg.role === "user"
                  ? "bg-[var(--accent)] text-[var(--bg-dark)]"
                  : "bg-[var(--bg-page)] text-[var(--text-primary)] border border-[var(--border)]"
              }`}
            >
              <p className="text-sm break-words">{msg.content}</p>
              <span className="text-xs opacity-70 mt-1 block">
                {msg.timestamp.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-[var(--bg-page)] border border-[var(--border)] rounded-lg px-4 py-2">
              <div className="flex space-x-2">
                <div className="w-2 h-2 bg-[var(--accent)] rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-[var(--accent)] rounded-full animate-bounce delay-100"></div>
                <div className="w-2 h-2 bg-[var(--accent)] rounded-full animate-bounce delay-200"></div>
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="bg-red-950 border border-red-700 text-red-200 rounded-lg p-3 text-sm">
            ❌ {error}
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form
        onSubmit={handleSendMessage}
        className="bg-[var(--bg-dark)] border-t border-[var(--border)] p-4"
      >
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask me anything about OPTIK..."
            disabled={loading || !connected}
            className="flex-1 bg-[var(--bg-page)] border border-[var(--border)] rounded-lg px-4 py-2 text-sm text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus:outline-none focus:border-[var(--accent)] disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={loading || !connected || !input.trim()}
            className="bg-[var(--accent)] text-[var(--bg-dark)] font-semibold px-4 py-2 rounded-lg hover:bg-[var(--accent-hover)] transition-colors disabled:opacity-50 text-sm"
          >
            {loading ? "..." : "Send"}
          </button>
        </div>
        {!connected && (
          <p className="text-xs text-[var(--text-secondary)] mt-2">
            💡 Connect your wallet to get personalized assistance
          </p>
        )}
      </form>
    </div>
  );
}
