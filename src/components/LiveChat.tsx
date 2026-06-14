'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot, User } from 'lucide-react';

interface Message {
  sender: 'bot' | 'user';
  text: string;
  timestamp: Date;
}

export default function LiveChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'bot',
      text: "Yo! Welcome to Manga Canvas Support. ⚡ Need help picking the right size or checking order shipping?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessageText = input.trim();
    const newUserMessage: Message = {
      sender: 'user',
      text: userMessageText,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, newUserMessage]);
    setInput('');
    setIsTyping(true);

    // Generate bot response
    setTimeout(() => {
      let botReply = '';
      const text = userMessageText.toLowerCase();

      if (text.includes('ship') || text.includes('deliver') || text.includes('track')) {
        botReply = 'Our Print-on-Demand orders are custom printed within 2-3 business days. Domestic delivery takes another 3-5 days. You will get a tracking link via email!';
      } else if (text.includes('size') || text.includes('fit') || text.includes('chart')) {
        botReply = 'All our shirts and hoodies are regular-fit. We recommend ordering your normal size! You can view the exact size measurements table on any Product details page.';
      } else if (text.includes('return') || text.includes('refund') || text.includes('exchange')) {
        botReply = 'Since each item is printed to order, we replace items that arrive damaged or misprinted. Just contact us within 10 days of delivery with photos of the issue!';
      } else if (text.includes('coupon') || text.includes('discount') || text.includes('promo')) {
        botReply = 'Use code OTAKU20 at checkout for a 20% discount on orders of 2 or more items! Or subscribe to our newsletter for 15% off.';
      } else if (text.includes('hello') || text.includes('hi') || text.includes('hey')) {
        botReply = 'Hey there! How can I help you customize your anime streetwear threads today?';
      } else {
        botReply = "Interesting question! Let me loop in an otaku helper from our crew. In the meantime, did you check out our new 'Shonen Drop'? It's trending!";
      }

      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: botReply,
          timestamp: new Date(),
        },
      ]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="w-80 sm:w-96 h-[500px] glass-panel rounded-2xl overflow-hidden shadow-2xl flex flex-col border border-white/10"
          >
            {/* Header */}
            <div className="p-4 bg-accent flex items-center justify-between shadow-lg">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center">
                  <Bot size={18} className="text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">Manga Support Bot</h4>
                  <span className="text-[10px] text-white/70 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
                    Online & Ready
                  </span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 hover:bg-white/10 rounded-lg text-white/70 hover:text-white transition-all cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Messages Body */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 scrollbar-none bg-black/30">
              {messages.map((msg, index) => {
                const isBot = msg.sender === 'bot';
                return (
                  <div
                    key={index}
                    className={`flex items-start gap-2.5 max-w-[85%] ${
                      isBot ? 'self-start' : 'self-end flex-row-reverse'
                    }`}
                  >
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-xs ${
                        isBot ? 'bg-accent/20 text-accent border border-accent/20' : 'bg-white/10 text-white'
                      }`}
                    >
                      {isBot ? <Bot size={14} /> : <User size={14} />}
                    </div>
                    <div
                      className={`rounded-2xl p-3 text-xs leading-relaxed ${
                        isBot
                          ? 'bg-[#121214] text-white border border-white/5 rounded-tl-none'
                          : 'bg-accent text-white rounded-tr-none shadow-md shadow-accent/15'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                );
              })}

              {isTyping && (
                <div className="flex items-start gap-2.5 max-w-[85%] self-start">
                  <div className="w-7 h-7 rounded-full bg-accent/20 text-accent border border-accent/20 flex items-center justify-center">
                    <Bot size={14} />
                  </div>
                  <div className="bg-[#121214] text-white border border-white/5 rounded-2xl rounded-tl-none p-3 text-xs flex gap-1 items-center">
                    <span className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendMessage} className="p-3 border-t border-white/5 bg-black/60 flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about size, delivery, returns..."
                className="flex-1 bg-black/40 border border-white/10 focus:border-accent focus:outline-none rounded-full px-4 py-2.5 text-xs text-white placeholder-white/30 transition-all"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="p-2.5 bg-accent hover:bg-accent-hover text-white rounded-full transition-all disabled:opacity-40 disabled:scale-100 active:scale-95 cursor-pointer shadow-lg shadow-accent/15"
              >
                <Send size={12} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="p-4 bg-accent hover:bg-accent-hover text-white rounded-full shadow-2xl hover:shadow-accent/40 border-glow-blue cursor-pointer transition-all flex items-center justify-center"
      >
        <MessageSquare size={24} />
      </motion.button>
    </div>
  );
}
