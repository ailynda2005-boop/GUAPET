import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  MessageCircle,
  PawPrint,
  RotateCcw,
  Send,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { toast } from "sonner";
import friends from "@/assets/guapet-friends.png";
import { Button } from "@/components/ui/button";
import { canPurchase, formatPrice, stockLabel, type Product } from "@/data/products";
import { useCart } from "@/lib/cart";
import {
  DEFAULT_SUGGESTIONS,
  WELCOME_MESSAGE,
  generateBotReply,
  type ChatAction,
} from "@/lib/chatbot-engine";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
  products?: Product[] | undefined;
  actions?: ChatAction[] | undefined;
  suggestions?: string[] | undefined;
};

const STORAGE_KEY = "guapet-chat-v1";

function createWelcomeMessage(): ChatMessage {
  return {
    id: "welcome",
    role: "assistant",
    text: WELCOME_MESSAGE,
    suggestions: DEFAULT_SUGGESTIONS,
  };
}

function renderFormattedText(text: string): ReactNode {
  return text.split("\n").map((line, lineIdx) => {
    const parts = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((segment, segIdx) => {
      if (segment.startsWith("**") && segment.endsWith("**")) {
        return (
          <strong key={segIdx} className="font-bold text-forest">
            {segment.slice(2, -2)}
          </strong>
        );
      }
      if (segment.startsWith("*") && segment.endsWith("*")) {
        return (
          <em key={segIdx} className="italic">
            {segment.slice(1, -1)}
          </em>
        );
      }
      return <span key={segIdx}>{segment}</span>;
    });

    if (line.trim() === "") {
      return <div key={lineIdx} className="h-2" />;
    }
    return (
      <p key={lineIdx} className="leading-relaxed">
        {parts}
      </p>
    );
  });
}

export function GuapetChatbot() {
  const { lines, add, count } = useCart();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [createWelcomeMessage()]);
  const [lastProductIds, setLastProductIds] = useState<string[] | undefined>(undefined);
  const [hydrated, setHydrated] = useState(false);

  const listEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as { messages?: ChatMessage[]; lastProductIds?: string[] };
        if (Array.isArray(parsed.messages) && parsed.messages.length > 0) {
          setMessages(parsed.messages);
          setLastProductIds(parsed.lastProductIds);
        }
      }
    } catch {
      /* ignore corrupted local storage */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      const serializable = messages.slice(-24).map((m) => ({
        id: m.id,
        role: m.role,
        text: m.text,
        suggestions: m.suggestions,
      }));
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ messages: serializable, lastProductIds }));
    } catch {
      /* ignore storage quota errors */
    }
  }, [messages, lastProductIds, hydrated]);

  useEffect(() => {
    if (!open) return;
    listEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const sendMessage = (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || typing) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);

    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      const reply = generateBotReply(trimmed, { lines, lastProductIds });
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        role: "assistant",
        text: reply.text,
        products: reply.products,
        actions: reply.actions,
        suggestions: reply.suggestions,
      };
      setMessages((prev) => [...prev, botMsg]);
      if (reply.lastProductIds) setLastProductIds(reply.lastProductIds);
      setTyping(false);
    }, 180);
  };

  const resetChat = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setTyping(false);
    setLastProductIds(undefined);
    setMessages([createWelcomeMessage()]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  };

  const lastAssistantSuggestions =
    [...messages].reverse().find((m) => m.role === "assistant" && m.suggestions?.length)
      ?.suggestions ?? DEFAULT_SUGGESTIONS;

  return (
    <>
      {open && (
        <section
          role="dialog"
          aria-label="Asistente virtual GUAPET"
          className="fixed inset-x-3 bottom-20 top-16 z-50 flex flex-col overflow-hidden rounded-3xl border border-border bg-card text-foreground shadow-soft animate-fade-up sm:inset-x-auto sm:bottom-24 sm:right-6 sm:top-auto sm:h-[min(600px,calc(100dvh-7.5rem))] sm:w-[min(410px,calc(100vw-3rem))]"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-2 border-b border-border bg-section-soft px-3.5 py-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="relative flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-honey/70">
                <img src={friends} alt="" className="size-8 object-contain" />
              </div>
              <div className="min-w-0">
                <p className="truncate font-display text-base font-semibold leading-tight text-forest sm:text-lg">
                  Asistente GUAPET
                </p>
                <p className="flex items-center gap-1.5 truncate text-[11px] text-muted-foreground sm:text-xs">
                  <span
                    className="inline-block size-2 shrink-0 rounded-full bg-sage"
                    aria-hidden="true"
                  />
                  Consultas y pedidos
                </p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              {count > 0 && (
                <Link
                  to="/carrito"
                  onClick={() => setOpen(false)}
                  aria-label={`Ver carrito con ${count} artículos`}
                  className="inline-flex items-center gap-1 rounded-full bg-honey px-2.5 py-1 text-xs font-bold text-forest transition-colors hover:bg-honey/80"
                >
                  <ShoppingBag className="size-3.5" />
                  {count}
                </Link>
              )}
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={resetChat}
                aria-label="Reiniciar conversación"
                title="Nueva conversación"
              >
                <RotateCcw className="size-4" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setOpen(false)}
                aria-label="Cerrar chat"
              >
                <X className="size-4" />
              </Button>
            </div>
          </div>

          {/* Messages */}
          <div
            className="flex-1 space-y-4 overflow-y-auto bg-background/50 p-4"
            role="log"
            aria-live="polite"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col gap-2 ${msg.role === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[90%] rounded-2xl px-4 py-3 text-sm ${
                    msg.role === "user"
                      ? "rounded-br-sm bg-forest text-ivory"
                      : "rounded-bl-sm border border-border bg-card text-foreground shadow-soft"
                  }`}
                >
                  <div className="space-y-1">{renderFormattedText(msg.text)}</div>

                  {msg.products && msg.products.length > 0 && (
                    <div className="mt-3 grid gap-2.5">
                      {msg.products.map((product) => {
                        const buyable = canPurchase(product);
                        return (
                          <div
                            key={product.id}
                            className="flex items-center gap-3 rounded-xl border border-border bg-background/80 p-2.5"
                          >
                            <Link
                              to="/productos/$id"
                              params={{ id: product.id }}
                              onClick={() => setOpen(false)}
                              className="size-14 shrink-0 overflow-hidden rounded-lg bg-beige"
                            >
                              <img
                                src={product.images[0]}
                                alt={product.name}
                                className="size-full object-cover"
                              />
                            </Link>
                            <div className="min-w-0 flex-1">
                              <Link
                                to="/productos/$id"
                                params={{ id: product.id }}
                                onClick={() => setOpen(false)}
                                className="block truncate font-display text-sm font-semibold text-forest hover:underline"
                              >
                                {product.name}
                              </Link>
                              <p className="text-xs font-bold text-terracotta">
                                {product.price !== null
                                  ? formatPrice(product.price)
                                  : "Consultar precio"}
                                <span className="ml-1.5 font-normal text-muted-foreground">
                                  · {stockLabel[product.stock]}
                                </span>
                              </p>
                              <div className="mt-1.5 flex flex-wrap gap-1.5">
                                <Link
                                  to="/productos/$id"
                                  params={{ id: product.id }}
                                  onClick={() => setOpen(false)}
                                  className="inline-flex items-center rounded-full border border-border bg-card px-2.5 py-0.5 text-[11px] font-semibold hover:bg-secondary/20"
                                >
                                  Ver ficha
                                </Link>
                                {buyable && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      add(product.id, 1);
                                      toast.success(`${product.name} se agregó al carrito`);
                                    }}
                                    className="inline-flex items-center rounded-full bg-sage px-2.5 py-0.5 text-[11px] font-bold text-sage-foreground hover:bg-sage/80"
                                  >
                                    + Agregar
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {msg.actions && msg.actions.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {msg.actions.map((action) => {
                        const cls = `inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
                          action.variant === "primary"
                            ? "bg-primary text-primary-foreground hover:bg-primary/85"
                            : "border border-border bg-background text-foreground hover:bg-secondary/20"
                        }`;
                        if ("external" in action) {
                          return (
                            <a
                              key={action.label}
                              href={action.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
                                action.variant === "primary"
                                  ? "bg-honey text-forest hover:bg-honey/85"
                                  : "border border-border bg-background text-foreground hover:bg-secondary/20"
                              }`}
                            >
                              {action.label}
                              <ArrowUpRight className="size-3" />
                            </a>
                          );
                        }
                        if (action.to === "/productos") {
                          return (
                            <Link
                              key={action.label}
                              to="/productos"
                              search={action.search}
                              onClick={() => setOpen(false)}
                              className={cls}
                            >
                              {action.label}
                            </Link>
                          );
                        }
                        if (action.to === "/referencias") {
                          return (
                            <Link
                              key={action.label}
                              to="/referencias"
                              search={action.search}
                              onClick={() => setOpen(false)}
                              className={cls}
                            >
                              {action.label}
                            </Link>
                          );
                        }
                        return (
                          <Link
                            key={action.label}
                            to={action.to}
                            onClick={() => setOpen(false)}
                            className={cls}
                          >
                            {action.label}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {typing && (
              <div className="flex items-start">
                <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-border bg-card px-4 py-2.5 text-xs text-muted-foreground shadow-soft">
                  <Sparkles className="size-3.5 animate-pulse text-forest" />
                  Escribiendo…
                </div>
              </div>
            )}
            <div ref={listEndRef} />
          </div>

          {/* Quick suggestions */}
          <div className="flex gap-1.5 overflow-x-auto border-t border-border bg-section-soft/70 px-3 py-2">
            {lastAssistantSuggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => sendMessage(suggestion)}
                className="shrink-0 cursor-pointer rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold text-foreground transition-colors hover:bg-honey hover:text-forest"
              >
                {suggestion}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-border bg-card p-3"
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Pregunta sobre productos, precios, pedidos…"
              aria-label="Escribe tu consulta para GUAPET"
              className="min-w-0 flex-1 rounded-full border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
            />
            <Button
              type="submit"
              size="icon"
              disabled={!input.trim() || typing}
              aria-label="Enviar mensaje"
              className="shrink-0"
            >
              <Send className="size-4" />
            </Button>
          </form>
        </section>
      )}

      {/* Floating Launcher */}
      <div className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
        <Button
          type="button"
          size="lg"
          onClick={() => {
            setOpen((prev) => !prev);
            window.setTimeout(() => inputRef.current?.focus(), 60);
          }}
          aria-expanded={open}
          aria-label={open ? "Cerrar asistente GUAPET" : "Abrir chat de ayuda GUAPET"}
          className="h-13 rounded-full bg-forest px-4 text-ivory shadow-soft hover:bg-forest/90 sm:px-5"
        >
          {open ? <X className="size-5" /> : <MessageCircle className="size-5" />}
          <span className="font-display text-sm font-semibold">
            {open ? "Cerrar" : "Chat GUAPET"}
          </span>
          {!open && <PawPrint className="hidden size-4 text-honey sm:inline" />}
        </Button>
      </div>
    </>
  );
}
