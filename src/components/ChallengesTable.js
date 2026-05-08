"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function AiChatbot() {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  
  // Ref to auto-scroll to the bottom of the chat
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isThinking]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    // Add user message to UI immediately
    const newUserMessage = { role: "user", content: inputValue };
    const newChatHistory = [...messages, newUserMessage];
    
    setMessages(newChatHistory);
    setInputValue("");
    setIsThinking(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Send the entire conversation history to the API
        body: JSON.stringify({ messages: newChatHistory }), 
      });

      const data = await res.json();
      
      if (res.ok) {
        setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
      } else {
        setMessages((prev) => [...prev, { role: "assistant", content: "Error connecting to the mainframe." }]);
      }
    } catch (error) {
      setMessages((prev) => [...prev, { role: "assistant", content: "Network error. Please try again." }]);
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
          /* INITIAL STATE: THE BIG OMNIBOX */
          <motion.form 
            key="omnibox"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            onSubmit={handleSubmit} 
            className="w-full max-w-2xl relative flex items-center bg-[#0a0a0a]/80 backdrop-blur-xl border border-white/10 rounded-full px-2 py-2 shadow-[0_8px_30px_rgba(0,0,0,0.5)] focus-within:border-[#f97316]/50 focus-within:shadow-[0_0_20px_rgba(249,115,22,0.2)] transition-all duration-300"
          >
            <div className="pl-4 pr-2 text-neutral-500">
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </div>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask me to compare best 50K prop firms..."
              className="flex-1 bg-transparent text-white text-sm font-medium outline-none placeholder:text-neutral-500 py-2 px-2"
            />
            <button 
              type="submit"
              disabled={!inputValue.trim()}
              className="bg-[#f97316] text-[#050505] p-2.5 rounded-full hover:scale-105 hover:bg-[#fb923c] transition-all disabled:opacity-50 disabled:hover:scale-100"
            >
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </button>
          </motion.form>
        ) : (
          /* ACTIVE STATE: THE WHATSAPP-STYLE CHAT INTERFACE */
          <motion.div
            key="chatbox"
            initial={{ opacity: 0, y: 20, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            className="w-full bg-[#0a0a0a]/90 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.7)] overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-white/5 flex justify-between items-center bg-[#050505]/50">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#f97316] animate-pulse"></div>
                <span className="text-sm font-bold text-white tracking-wide">PFC AI Assistant</span>
              </div>
              <button onClick={handleClose} className="text-neutral-500 hover:text-[#f97316] transition-colors">
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
            </div>

            {/* Chat History Area */}
            <div className="p-6 h-[400px] overflow-y-auto flex flex-col gap-4 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
              {messages.map((msg, index) => (
                <div key={index} className={`flex w-full ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[85%] rounded-2xl px-5 py-3 text-sm ${
                    msg.role === "user" 
                      ? "bg-[#f97316] text-[#050505] font-semibold rounded-tr-sm" 
                      : "bg-[#111111] border border-white/5 text-neutral-300 rounded-tl-sm shadow-lg"
                  }`}>
                    {msg.role === "user" ? (
                      msg.content
                    ) : (
                      // Custom Markdown rendering for tables and formatting
                      <ReactMarkdown 
                        remarkPlugins={[remarkGfm]}
                        components={{
                          table: ({node, ...props}) => <div className="overflow-x-auto my-4"><table className="min-w-full divide-y divide-white/10 text-xs border border-white/10 rounded-lg" {...props} /></div>,
                          th: ({node, ...props}) => <th className="px-4 py-3 bg-white/5 font-bold text-white text-left" {...props} />,
                          td: ({node, ...props}) => <td className="px-4 py-3 border-t border-white/5 text-neutral-300" {...props} />,
                          p: ({node, ...props}) => <p className="mb-2 last:mb-0 leading-relaxed" {...props} />,
                          strong: ({node, ...props}) => <strong className="text-white font-bold" {...props} />
                        }}
                      >
                        {msg.content}
                      </ReactMarkdown>
                    )}
                  </div>
                </div>
              ))}
              
              {isThinking && (
                <div className="flex w-full justify-start">
                  <div className="bg-[#111111] border border-white/5 rounded-2xl rounded-tl-sm px-5 py-4 flex items-center gap-2 shadow-lg">
                    <div className="w-1.5 h-1.5 bg-[#f97316] rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
                    <div className="w-1.5 h-1.5 bg-[#f97316] rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                    <div className="w-1.5 h-1.5 bg-[#f97316] rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Continuous Chat Input Bar */}
            <form onSubmit={handleSubmit} className="p-4 bg-[#050505]/50 border-t border-white/5 flex gap-3">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type your message..."
                disabled={isThinking}
                className="flex-1 bg-[#111111] border border-white/10 rounded-full px-4 py-2.5 text-sm text-white outline-none focus:border-[#f97316]/50 transition-colors disabled:opacity-50"
              />
              <button 
                type="submit"
                disabled={!inputValue.trim() || isThinking}
                className="bg-[#f97316] text-[#050505] p-2.5 rounded-full hover:bg-[#fb923c] transition-colors disabled:opacity-50 flex items-center justify-center shrink-0"
              >
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}