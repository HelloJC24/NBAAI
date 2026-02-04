import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send, Bot, User, Sparkles, MessageCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { config } from "@/lib/config";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const ChatInterface = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const navigate = useNavigate();

  const scrollToBottom = () => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    if (messages.length > 0) {
      scrollToBottom();
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      role: "user",
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    setTimeout(() => {
      textareaRef.current?.focus();
    }, 100);

    try {
      const response = await fetch(config.ai.apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: input,
          user_id: config.ai.defaultUserId,
          max_context_chars: config.ai.maxContextChars,
          top_k: config.ai.topK,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const aiResponse = data.answer || "I'm sorry, I couldn't generate a response at this time.";
        const assistantMessage: Message = {
          role: "assistant",
          content: aiResponse,
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } else {
        const assistantMessage: Message = {
          role: "assistant",
          content: "There was an error processing your request. Please try again later.",
        };
        setMessages((prev) => [...prev, assistantMessage]);
      }
    } catch (error) {
      const assistantMessage: Message = {
        role: "assistant",
        content: "There was an error connecting to the server. Please check your connection and try again.",
      };
      setMessages((prev) => [...prev, assistantMessage]);
    }
    setIsLoading(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const suggestedQuestions = [
    "What are my rights as an employee?",
    "How do I file a small claims case?",
    "What is the process for contract review?",
  ];

  return (
    <section id="chat" className="flex flex-col bg-gradient-to-br from-card via-card to-primary/5 rounded-2xl border border-border/50 shadow-2xl backdrop-blur-sm overflow-hidden transition-all duration-300 hover:shadow-primary/10">
      {/* Modern Chat Header */}
      <div className="px-6 py-5 border-b border-border/50 bg-gradient-to-r from-primary/10 via-transparent to-secondary/10">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-lg shadow-primary/25">
              <Sparkles className="w-6 h-6 text-primary-foreground" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-card animate-pulse"></div>
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
              AI Legal Assistant
              <span className="text-xs font-normal px-2 py-0.5 rounded-full bg-secondary/20 text-secondary-foreground">Beta</span>
            </h2>
            <p className="text-sm text-muted-foreground">
              Powered by advanced AI • Always here to help
            </p>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div 
        ref={messagesContainerRef} 
        className={`flex-1 overflow-y-auto p-6 space-y-4 ${messages.length > 3 ? 'min-h-[400px] max-h-[500px]' : 'min-h-[200px]'} transition-all duration-300`}
      >
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full py-8 space-y-6">
            <div className="relative">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center shadow-xl shadow-amber-500/30 animate-float">
                <MessageCircle className="w-10 h-10 text-white" />
              </div>
              <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                <Sparkles className="w-3 h-3 text-primary-foreground" />
              </div>
            </div>
            <div className="text-center space-y-2">
              <h3 className="text-lg font-semibold text-foreground">How can I help you today?</h3>
              <p className="text-muted-foreground text-sm max-w-md">
                Ask me anything about legal matters. I'm here to provide guidance and information.
              </p>
            </div>
            {/* Suggested Questions */}
            <div className="flex flex-wrap justify-center gap-2 max-w-lg">
              {suggestedQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => setInput(question)}
                  className="px-4 py-2 text-sm rounded-full border border-border/50 bg-muted/50 text-muted-foreground hover:bg-primary/10 hover:text-primary hover:border-primary/30 transition-all duration-200"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        )}
        
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex gap-3 animate-fade-in ${message.role === "user" ? "justify-end" : "justify-start"}`}
            style={{ animationDelay: `${index * 50}ms` }}
          >
            {message.role === "assistant" && (
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center flex-shrink-0 shadow-lg shadow-primary/20">
                <Bot className="w-5 h-5 text-primary-foreground" />
              </div>
            )}
            <div
              className={`max-w-[75%] px-5 py-3.5 rounded-2xl shadow-md transition-all duration-200 ${
                message.role === "user"
                  ? "bg-gradient-to-br from-primary to-primary/90 text-primary-foreground rounded-tr-sm"
                  : "bg-muted/80 backdrop-blur-sm text-foreground border border-border/30 rounded-tl-sm"
              }`}
            >
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
            </div>
            {message.role === "user" && (
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-secondary to-secondary/80 flex items-center justify-center flex-shrink-0 shadow-lg shadow-secondary/20">
                <User className="w-5 h-5 text-secondary-foreground" />
              </div>
            )}
          </div>
        ))}
        
        {isLoading && (
          <div className="flex gap-3 animate-fade-in">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center flex-shrink-0 shadow-lg shadow-primary/20">
              <Bot className="w-5 h-5 text-primary-foreground" />
            </div>
            <div className="bg-muted/80 backdrop-blur-sm px-5 py-4 rounded-2xl rounded-tl-sm border border-border/30">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <div className="w-2.5 h-2.5 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <div className="w-2.5 h-2.5 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Modern Input Area */}
      <div className="p-4 bg-gradient-to-t from-muted/30 to-transparent border-t border-border/30">
        <div className="flex gap-3 items-end">
          <div className="flex-1 relative">
            <Textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask your legal question..."
              className="min-h-[56px] max-h-[120px] resize-none rounded-xl border-border/50 bg-background/80 backdrop-blur-sm pr-4 focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all duration-200"
              disabled={isLoading}
            />
          </div>
          <Button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            size="icon"
            className="h-14 w-14 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 shadow-lg shadow-amber-500/30 transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
        <p className="text-xs text-muted-foreground mt-3 text-center">
          <span className="inline-flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            AI-powered assistant trained on our company's legal expertise
          </span>
        </p>
      </div>
    </section>
  );
};

export default ChatInterface;
