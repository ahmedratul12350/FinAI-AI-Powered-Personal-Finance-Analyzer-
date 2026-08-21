"use client";

import { useState } from "react";
import { Sparkles, Send, Bot, User } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { MOCK_AI_INSIGHTS } from "@/lib/mockData";

export default function AIInsightsPage() {
  const [query, setQuery] = useState("");
  const [chatHistory, setChatHistory] = useState([
    { role: 'ai', content: MOCK_AI_INSIGHTS[0].content },
    { role: 'user', content: 'How can I save $3,000 next month?' },
    { role: 'ai', content: MOCK_AI_INSIGHTS[1].content },
  ]);

  const handleAsk = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    // Optimistic update
    const newHistory = [...chatHistory, { role: 'user', content: query }];
    setChatHistory(newHistory);
    setQuery("");
    
    // Mock response
    setTimeout(() => {
      setChatHistory([
        ...newHistory, 
        { role: 'ai', content: "That's a great question! Based on your data, your highest spending categories are Housing and Food. You might want to review your grocery budget to see if there's room for optimization." }
      ]);
    }, 1000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 h-[calc(100vh-6rem)] flex flex-col">
      <div>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
          <Sparkles className="w-8 h-8 text-primary" />
          FinAI Assistant
        </h1>
        <p className="text-muted-foreground mt-1">Ask questions and get personalized spending recommendations.</p>
      </div>

      <div className="glass-card rounded-2xl flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {chatHistory.map((msg, idx) => (
            <div key={idx} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                msg.role === 'ai' ? 'bg-primary/20 text-primary' : 'bg-accent text-accent-foreground'
              }`}>
                {msg.role === 'ai' ? <Bot className="w-5 h-5" /> : <User className="w-5 h-5" />}
              </div>
              <div className={`max-w-[80%] p-4 rounded-2xl ${
                msg.role === 'user' 
                  ? 'bg-primary text-primary-foreground rounded-tr-none' 
                  : 'bg-accent/50 border border-border text-foreground rounded-tl-none leading-relaxed'
              }`}>
                {msg.content}
              </div>
            </div>
          ))}
        </div>
        
        <div className="p-4 border-t border-border bg-card">
          <form onSubmit={handleAsk} className="flex gap-2">
            <Input 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. 'Where did I spend the most this month?'"
              className="flex-1 bg-accent/50 border-none focus-visible:ring-1"
            />
            <Button type="submit" size="icon" disabled={!query.trim()} className="rounded-full w-10 h-10 shrink-0">
              <Send className="w-4 h-4" />
            </Button>
          </form>
          <div className="flex gap-2 mt-3 overflow-x-auto pb-2 scrollbar-hide">
            {["Why did I spend more this month?", "Suggest a budget for next month"].map(suggestion => (
              <button
                key={suggestion}
                type="button"
                onClick={() => setQuery(suggestion)}
                className="text-xs bg-accent hover:bg-accent/80 px-3 py-1.5 rounded-full whitespace-nowrap transition-colors"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
