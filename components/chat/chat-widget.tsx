"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Bot, User, Loader2, CheckCircle2 } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { chatbotUiConfig, buildChatbotConfig } from "@/lib/chatbot-prompt";
import { usePortfolio } from "@/components/portfolio-provider";
import { consumeChatSSE } from "@/lib/chat-sse";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

interface Message {
  role: "user" | "assistant";
  content: string;
}

function StatusPipeline({
  activeIndex,
  completedIds,
}: {
  activeIndex: number;
  completedIds: string[];
}) {
  return (
    <div className="space-y-2 px-4 py-3 min-w-[220px]">
      {chatbotUiConfig.statusSteps.map((step, index) => {
        const isDone = completedIds.includes(step.id);
        const isActive = index === activeIndex && !isDone;

        return (
          <motion.div
            key={step.id}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className={cn(
              "flex items-center gap-2 text-xs transition-colors",
              isDone && "text-green-400",
              isActive && "text-primary",
              !isDone && !isActive && "text-muted-foreground/50"
            )}
          >
            {isDone ? (
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
            ) : isActive ? (
              <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin" />
            ) : (
              <span className="h-3.5 w-3.5 shrink-0 rounded-full border border-muted-foreground/30" />
            )}
            <span>{step.message}</span>
          </motion.div>
        );
      })}
    </div>
  );
}

export function ChatWidget() {
  const portfolio = usePortfolio();
  const chatbotConfig = buildChatbotConfig(portfolio);
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: chatbotConfig.welcomeMessage },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [activeStatusIndex, setActiveStatusIndex] = useState(0);
  const [completedStatusIds, setCompletedStatusIds] = useState<string[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading, activeStatusIndex]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);

  const sendMessage = async () => {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;

    const userMessage: Message = { role: "user", content: trimmed };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput("");
    setIsLoading(true);
    setActiveStatusIndex(0);
    setCompletedStatusIds([]);

    try {
      const apiMessages = updatedMessages
        .filter(
          (m, i) =>
            !(
              i === 0 &&
              m.role === "assistant" &&
              m.content === chatbotConfig.welcomeMessage
            )
        )
        .slice(-chatbotUiConfig.maxContextMessages);

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiMessages }),
      });

      let assistantMessage = "";

      await consumeChatSSE(res, {
        onStatus: ({ index }) => {
          setActiveStatusIndex(index);
          setCompletedStatusIds(
            chatbotUiConfig.statusSteps.slice(0, index).map((step) => step.id)
          );
        },
        onDone: ({ message }) => {
          assistantMessage = message;
          setCompletedStatusIds(
            chatbotUiConfig.statusSteps.map((step) => step.id)
          );
        },
        onError: ({ error }) => {
          throw new Error(error);
        },
      });

      if (!res.ok && !assistantMessage) {
        throw new Error("Failed to get response");
      }

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: assistantMessage },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            error instanceof Error
              ? `Sorry, I encountered an error: ${error.message}. Please try again or email directly.`
              : "Sorry, something went wrong. Please try again.",
        },
      ]);
    } finally {
      setIsLoading(false);
      setActiveStatusIndex(0);
      setCompletedStatusIds([]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-4 z-[100] flex h-[min(600px,80vh)] w-[min(400px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-primary/20 bg-card/95 shadow-2xl shadow-primary/10 backdrop-blur-2xl sm:right-6"
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/20 text-primary">
                  <Bot className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">AI Assistant</h3>
                  <p className="text-xs text-muted-foreground">
                    Ask me anything about my work
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                className="h-8 w-8"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={cn(
                      "flex gap-3",
                      message.role === "user" ? "flex-row-reverse" : ""
                    )}
                  >
                    <div
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                        message.role === "user"
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-secondary-foreground"
                      )}
                    >
                      {message.role === "user" ? (
                        <User className="h-4 w-4" />
                      ) : (
                        <Bot className="h-4 w-4" />
                      )}
                    </div>
                    <div
                      className={cn(
                        "max-w-[80%] rounded-2xl px-4 py-2.5 text-sm",
                        message.role === "user"
                          ? "bg-primary text-primary-foreground rounded-tr-sm"
                          : "glass rounded-tl-sm"
                      )}
                    >
                      {message.role === "assistant" ? (
                        <div className="prose prose-sm dark:prose-invert max-w-none [&>p]:mb-2 [&>p:last-child]:mb-0 [&>ul]:my-2 [&>ul]:pl-4">
                          <ReactMarkdown remarkPlugins={[remarkGfm]}>
                            {message.content}
                          </ReactMarkdown>
                        </div>
                      ) : (
                        message.content
                      )}
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary">
                      <Bot className="h-4 w-4" />
                    </div>
                    <div className="glass rounded-2xl rounded-tl-sm">
                      <StatusPipeline
                        activeIndex={activeStatusIndex}
                        completedIds={completedStatusIds}
                      />
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>

            <div className="border-t border-border p-3">
              <div className="flex gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about my experience, skills..."
                  disabled={isLoading}
                  className="flex-1 rounded-xl border border-input bg-background/50 px-4 py-2.5 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
                />
                <Button
                  size="icon"
                  onClick={sendMessage}
                  disabled={!input.trim() || isLoading}
                  className="h-11 w-11 shrink-0 rounded-xl"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "fixed bottom-6 right-4 z-[100] flex h-14 w-14 items-center justify-center rounded-full",
          "bg-primary text-primary-foreground shadow-lg shadow-primary/40",
          "border-2 border-primary/80 hover:shadow-xl hover:shadow-primary/50",
          "transition-shadow sm:right-6",
          isOpen && "bg-card text-foreground border-border shadow-lg"
        )}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        aria-label={isOpen ? "Close chat" : "Open AI chat"}
      >
        {!isOpen && (
          <span className="pointer-events-none absolute inset-0 rounded-full bg-primary/40 animate-ping" />
        )}
        <AnimatePresence mode="wait" initial={false}>
          {isOpen ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              className="relative z-10 flex items-center justify-center"
            >
              <X className="h-6 w-6" />
            </motion.span>
          ) : (
            <motion.span
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              className="relative z-10 flex items-center justify-center"
            >
              <MessageCircle className="h-7 w-7" strokeWidth={2} />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {!isOpen && (
        <motion.span
          initial={{ opacity: 0, x: 8 }}
          animate={{ opacity: 1, x: 0 }}
          className="fixed bottom-[4.25rem] right-4 z-[100] hidden rounded-lg bg-card px-3 py-1.5 text-xs font-medium text-foreground shadow-lg border border-border sm:right-6 sm:block pointer-events-none"
        >
          Chat with me
        </motion.span>
      )}
    </>
  );
}
