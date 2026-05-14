import React, { useState } from "react";
import { MessageCircle, X, Send, Loader2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

interface ChatMessage {
  id: number;
  text: string;
  sender: "user" | "bot";
}

let msgId = 0;

const Chatbot = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const { user } = useAuth();
  
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 0, text: "Hi! I'm SkillUp AI assistant. How can I help you with your career today?", sender: "bot" },
  ]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg: ChatMessage = { id: ++msgId, text: input, sender: "user" };
    setMessages((prev) => [...prev, userMsg]);

    setInput("");
    setIsTyping(true);

    try {
      const response = await fetch('http://localhost:5000/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg.text, studentId: user?.id })
      });
      const result = await response.json();
      setIsTyping(false);
      
      if (result.error) {
        setMessages((prev) => [...prev, { id: ++msgId, text: "⚠️ " + result.error, sender: "bot" }]);
      } else {
        setMessages((prev) => [...prev, { id: ++msgId, text: result.reply, sender: "bot" }]);
      }
    } catch (error) {
      setIsTyping(false);
      setMessages((prev) => [...prev, { id: ++msgId, text: "Sorry, I couldn't connect to the server. Please check your connection.", sender: "bot" }]);
    }
  };

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-primary text-primary-foreground px-4 py-3 rounded-full shadow-elevated hover:shadow-modal transition-all hover:scale-105"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
        {!open && <span className="font-medium text-sm">SkillUp AI Chat</span>}
      </button>
      {open && (
        <div className="fixed bottom-20 right-6 z-50 w-80 sm:w-96 bg-card border border-border rounded-xl shadow-modal animate-scale-in flex flex-col max-h-[28rem]">
          <div className="p-4 border-b border-border bg-primary rounded-t-xl">
            <h3 className="font-semibold text-primary-foreground">SkillUp AI Chat</h3>
            <p className="text-xs text-primary-foreground/70">Ask about skills, jobs, or hiring</p>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[200px]">
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] px-3 py-2 rounded-lg text-sm whitespace-pre-line ${
                    m.sender === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-foreground"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-muted text-foreground px-4 py-2 rounded-lg flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span className="text-xs">AI is thinking...</span>
                </div>
              </div>
            )}
          </div>
          <div className="p-3 border-t border-border flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Type a message..."
              className="flex-1 bg-muted rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
            />
            <button onClick={handleSend} disabled={!input.trim()} className="bg-primary text-primary-foreground p-2 rounded-lg disabled:opacity-50 hover:bg-primary/90 transition-colors">
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;
