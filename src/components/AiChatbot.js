"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function AiChatbot() {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isThinking]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!inputValue.trim() || isThinking) return;

    const newUserMessage = { role: "user", content: inputValue };
    const newChatHistory = [...messages, newUserMessage];
    
    setMessages(newChatHistory);
    setInputValue("");
    setIsThinking(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newChatHistory }), 
      });

      const data = await res.json();
      
      if (res.ok && data.content) {
        // FIX: Changed data.reply to data.content to match our API
        setMessages((prev) => [...prev, { role: "assistant", content: data.content }]);
      } else {
        setMessages((prev) => [...prev, { role: "assistant", content: "Error: The AI is currently unavailable." }]);
        console.error("API Error Response:", data);
      }
    } catch (error) {
      setMessages((prev) => [...prev, { role: "assistant", content: "Network error. Please try again." }]);
      console.error("Fetch Error:", error);
    } finally {
      setIsThinking(false);
    }
  };

  const handleClose = () => {
    setMessages([]);
    setInputValue("");
  };

  return (
    <div className="w-full max-w-3xl mx-auto flex flex-col items-center relative z-20">
      <AnimatePresence mode="wait">
        {messages.length === 0 ? (
          <motion.form 
            key="omnibox"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            onSubmit={handleSubmit} 
            className="w-full max-w-2xl relative flex items-center bg-[#0a0a0a]/80 backdrop-blur-xl border border-white/10 rounded-full px-2 py-2 shadow-2xl focus-within:border-[#f97316]/50 transition-all duration-300"
          >
            <div className="pl-4 pr-2 text-neutral-500">
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </div>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Compare Tradeify Select vs Growth..."
              className="flex-1 bg-transparent text-white text-sm outline-none py-2 px-2"
            />
            <button 
              type="submit"
              disabled={!inputValue.trim()}
              className="bg-[#f97316] text-[#050505] p-2.5 rounded-full hover:scale-105 transition-all disabled:opacity-50"
            >
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </button>
          </motion.form>
        ) : (
          <motion.div
            key="chatbox"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full bg-[#0a0a0a]/90 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl flex flex-col"
          >
            <div className="px-6 py-4 border-b border-white/5 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#f97316] animate-pulse"></div>
                <span className="text-sm font-bold text-white uppercase tracking-widest">PFC Assistant</span>
              </div>
              <button onClick={handleClose} className="text-neutral-500 hover:text-white transition-colors">
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
            </div>

            <div className="p-6 h-[450px] overflow-y-auto flex flex-col gap-4">
              {messages.map((msg, index) => (
                <div key={index} className={`flex w-full ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[85%] rounded-2xl px-5 py-3 text-sm ${
                    msg.role === "user" 
                      ? "bg-[#f97316] text-[#050505] font-bold" 
                      : "bg-[#111111] border border-white/10 text-neutral-300"
                  }`}>
                    <ReactMarkdown 
                      remarkPlugins={[remarkGfm]}
                      components={{
                        table: ({...props}) => <div className="overflow-x-auto my-2"><table className="min-w-full text-xs border border-white/10" {...props} /></div>,
                        th: ({...props}) => <th className="px-3 py-2 bg-white/5 text-white border-b border-white/10" {...props} />,
                        td: ({...props}) => <td className="px-3 py-2 border-b border-white/5" {...props} />,
                        p: ({...props}) => <p className="mb-2 last:mb-0" {...props} />,
                        strong: ({...props}) => <strong className="text-white font-bold" {...props} />
                      }}
                    >
                      {msg.content}
                    </ReactMarkdown>
                  </div>
                </div>
              ))}
              
              {isThinking && (
                <div className="flex w-full justify-start">
                  <div className="bg-[#111111] border border-white/5 rounded-2xl px-5 py-4 flex gap-1">
                    <div className="w-1 h-1 bg-[#f97316] rounded-full animate-bounce" />
                    <div className="w-1 h-1 bg-[#f97316] rounded-full animate-bounce [animation-delay:0.2s]" />
                    <div className="w-1 h-1 bg-[#f97316] rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSubmit} className="p-4 bg-[#050505]/50 border-t border-white/5 flex gap-3">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about drawdown rules..."
                className="flex-1 bg-[#111111] border border-white/10 rounded-full px-4 py-2 text-white text-sm outline-none focus:border-[#f97316]"
              />
              <button type="submit" className="bg-[#f97316] p-2.5 rounded-full text-black">
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}