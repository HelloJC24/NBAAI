import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send, Bot, User } from "lucide-react";
import { useNavigate } from "react-router-dom";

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
    // Scroll within the messages container only, not the entire page
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    // Only scroll to bottom if there are messages to avoid auto-scrolling on page load
    if (messages.length > 0) {
      scrollToBottom();
    }
  }, [messages]);

  const simulateAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Check if message requires attorney consultation
    const requiresAttorney = 
      lowerMessage.includes("court") ||
      lowerMessage.includes("lawsuit") ||
      lowerMessage.includes("represent") ||
      lowerMessage.includes("trial") ||
      lowerMessage.includes("criminal") ||
      lowerMessage.includes("urgent");

    if (requiresAttorney) {
      return "Based on your query, this matter requires direct consultation with a licensed attorney. Our experienced legal team can provide personalized guidance for your specific situation. Would you like to schedule an appointment with one of our attorneys? You can book a consultation on our appointment page.";
    }

    // General legal information responses
    if (lowerMessage.includes("hello") || lowerMessage.includes("hi")) {
      return "Hello! I'm NBA's AI legal assistant. I can provide general legal information and help determine if you need direct consultation with an attorney. How can I assist you today?";
    }

    if (lowerMessage.includes("contract")) {
      return "Contracts are legally binding agreements between parties. For contract review, drafting, or disputes, I recommend consulting with one of our attorneys who can provide specific advice tailored to your situation.";
    }

    return "Thank you for your question. While I can provide general legal information, for specific legal advice tailored to your situation, I recommend scheduling a consultation with one of our experienced attorneys. They can review the details of your case and provide professional guidance.";
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      role: "user",
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    // Keep focus on textarea after sending message
    setTimeout(() => {
      textareaRef.current?.focus();
    }, 100);

    // Simulate AI response delay
    // setTimeout(() => {
    //   const aiResponse = simulateAIResponse(input);
    //   const assistantMessage: Message = {
    //     role: "assistant",
    //     content: aiResponse,
    //   };
    //   setMessages((prev) => [...prev, assistantMessage]);
    //   setIsLoading(false);
    // }, 1000);
    const response = await fetch("http://bngcpython-openai-i2lc7y-fb263a-72-60-43-106.traefik.me/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
       "question": input,
       "user_id": "user_12345", "max_context_chars": 4000,"top_k": 5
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
    setIsLoading(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <section id="chat" className={`${messages.length > 5 ? 'h-[500px]' : 'h-auto'} flex flex-col bg-card rounded-xl border  shadow-lg`}>
      {/* Chat Header */}
      <div className="hidden px-6 py-4 border-b border-border bg-primary/5">
        <h2 className="text-xl font-semibold text-foreground">Consulting Assistant</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Ask legal questions or get consultation guidance
        </p>
      </div>

      {/* Messages Area */}
      <div ref={messagesContainerRef} className={`${messages ? '' : 'hidden'} flex-1 overflow-y-auto p-6 space-y-4`}>
        {messages.length === 0 && (
          <div className="flex items-center justify-center h-full">
            <div className="text-center space-y-2">
              <Bot className="w-12 h-12 text-amber-600 mx-auto" />
              <p className="text-muted-foreground">Start a conversation to get legal guidance</p>
            </div>
          </div>
        )}
        
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}
          >
            {message.role === "assistant" && (
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                <Bot className="w-5 h-5 text-primary-foreground" />
              </div>
            )}
            <div
              className={`max-w-[80%] px-4 py-3 rounded-lg ${
                message.role === "user"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-foreground"
              }`}
            >
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
            </div>
            {message.role === "user" && (
              <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                <User className="w-5 h-5 text-secondary-foreground" />
              </div>
            )}
          </div>
        ))}
        
        {isLoading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-[#404040] flex items-center justify-center flex-shrink-0">
              <Bot className="w-5 h-5 text-primary-foreground" />
            </div>
            <div className="bg-muted px-4 py-3 rounded-lg">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-background">
        <div className="flex gap-2">
          <Textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your legal question here..."
            className="min-h-[60px] max-h-[120px] resize-none"
            disabled={isLoading}
          />
          <Button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            size="icon"
            className="h-[60px] w-[60px] bg-amber-600 flex-shrink-0"
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
        <p className="text-xs text-muted-foreground mt-2">
          This consulting assistant was trained based on our company's legal expertise only.
        </p>
      </div>
    </section>
  );
};

export default ChatInterface;
