import { useEffect, useRef, useState } from "react";
import { RotateCcw, Send, Sparkles, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useLang } from "@/hooks/use-lang";
import {
  chatAnswer,
  t,
  WHATSAPP_URL,
  type Lang,
} from "@/lib/i18n";

type Message = {
  id: number;
  who: "bot" | "user";
  text: string;
  greeting?: boolean;
};

const FALLBACK_CHIPS: Record<Lang, string[]> = {
  es: ["💰 Precios", "⏱️ Plazos", "🛠️ Servicios", "📦 ¿Qué incluye?", "💳 Pagos", "🚀 ¿Cómo empezamos?"],
  en: ["💰 Pricing", "⏱️ Timeline", "🛠️ Services", "📦 What's included?", "💳 Payments", "🚀 How to start?"],
  ru: ["💰 Цены", "⏱️ Сроки", "🛠️ Услуги", "📦 Что входит?", "💳 Оплата", "🚀 Как начать?"],
};

const FALLBACK_GREETING: Record<Lang, string> = {
  es: "Hola 👋 Soy el asistente IA de SedergSoft. Puedo recomendarle un plan, explicar precios y plazos, o preparar el resumen de su proyecto para pasarlo a una persona. ¿Qué necesita?",
  en: "Hi 👋 I'm SedergSoft's AI assistant. I can recommend a plan, explain pricing and timelines, or prepare a project summary for a human. What do you need?",
  ru: "Привет 👋 Я ИИ-ассистент SedergSoft. Могу рекомендовать план, explicar цены и сроки или подготовить резюме проекта для специалиста. Что вам нужно?",
};

function greeting(lang: Lang): Message {
  return {
    id: 0,
    who: "bot",
    text: t("chat.greeting", lang, FALLBACK_GREETING[lang] ?? FALLBACK_GREETING.es),
    greeting: true,
  };
}

export default function ChatWidget() {
  const lang = useLang();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([greeting("es")]);
  const [typing, setTyping] = useState(false);
  const [value, setValue] = useState("");

  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextId = useRef(1);
  const timer = useRef<number | null>(null);

  // El idioma activo puede cambiar después de la hidratación.
  useEffect(() => {
    setMessages((prev) =>
      prev.length === 0 || (prev.length === 1 && prev[0].greeting)
        ? [greeting(lang)]
        : prev,
    );
  }, [lang]);

  // Permite que cualquier botón de la página abra el asistente.
  useEffect(() => {
    window.__sedergOpenChat = () => setOpen(true);
    return () => {
      delete window.__sedergOpenChat;
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const node = bodyRef.current;
    if (node) node.scrollTop = node.scrollHeight;
    const id = window.setTimeout(() => inputRef.current?.focus(), 120);
    return () => window.clearTimeout(id);
  }, [open, messages, typing]);

  const chips = (typeof window !== "undefined" && window.SEDERG_I18N?.CHIPS?.[lang]) ||
    FALLBACK_CHIPS[lang] ||
    FALLBACK_CHIPS.es;

  async function askAI(history: { role: string; content: string }[], userText: string): Promise<string> {
    const system = `Eres el asistente virtual de SedergSoft (estudio de software, La Habana, servicio remoto mundial).
Objetivo: ayudar a visitantes, recomendar el plan adecuado y guiarlos a contactar por WhatsApp https://wa.me/79855091219 o sederg01@gmail.com.
Responde en el idioma del usuario (es/en/ru). Sé claro, breve y honesto. No inventes datos.
Datos: Start $490 (landing), Business $990 (corporativa), Pro $1,990 (catálogo/tienda), Custom desde $3,500, Care $39/mes. Pago 50/50, 5% descuento por pago completo. Dominio/hosting aparte. Primeros 10 proyectos: dominio gratis 1er año + 1 mes Care.
Tecnologías: Astro/HTML/CSS/JS, React/TypeScript, PHP(Yii2)+PostgreSQL. SEO técnico e IA aplicada.
Si preguntan algo fuera de web/software/negocio digital, redirige amablemente a cómo SedergSoft puede ayudar.`;

    // 1) Endpoint propio (si existe)
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lang, messages: history }),
      });
      if (res.ok) {
        const data = (await res.json()) as { answer?: string };
        const answer = (data.answer || "").trim();
        if (answer) return answer;
      }
    } catch {}

    // 2) Puter.js (gratuito, funciona en sitios estáticos/GitHub Pages)
    try {
      const w = window as any;
      if (!w.puter?.ai?.chat) {
        await new Promise<void>((resolve, reject) => {
          const existing = document.querySelector('script[data-puter="1"]') as HTMLScriptElement | null;
          if (existing) {
            existing.addEventListener("load", () => resolve(), { once: true });
            existing.addEventListener("error", () => reject(new Error("puter_load")), { once: true });
            return;
          }
          const s = document.createElement("script");
          s.src = "https://js.puter.com/v2/";
          s.defer = true;
          s.dataset.puter = "1";
          s.onload = () => resolve();
          s.onerror = () => reject(new Error("puter_load"));
          document.head.appendChild(s);
        });
      }
      const w2 = window as any;
      if (w2.puter?.ai?.chat) {
        const result = await w2.puter.ai.chat(
          [{ role: "system", content: system + "\nIdioma preferido: " + lang }, ...history],
          { model: "gpt-4o-mini" }
        );
        const answer =
          (typeof result === "string"
            ? result
            : result?.message?.content?.[0]?.text || result?.message?.content || result?.text || "")
            .toString()
            .trim();
        if (answer) return answer;
      }
    } catch {}

    // 3) Respaldo local
    return (
      chatAnswer(lang, userText) ||
      t("chat.fallback", lang, "No tengo esa respuesta a mano. ¿Me lo cuenta por WhatsApp?")
    );
  }

  async function send(raw: string) {
    const text = raw.trim();
    if (!text) return;

    setValue("");
    const userMsg: Message = { id: nextId.current++, who: "user", text };
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setTyping(true);

    const history = nextMessages
      .filter((m) => !m.greeting)
      .slice(-10)
      .map((m) => ({
        role: m.who === "user" ? "user" : "assistant",
        content: m.text.replace(/<br\s*\/?>/gi, "\n"),
      }));

    try {
      const answer = await askAI(history, text);
      setMessages((prev) => [...prev, { id: nextId.current++, who: "bot", text: answer }]);
    } finally {
      setTyping(false);
      inputRef.current?.focus();
    }
  }

  function reset() {
    if (timer.current) window.clearTimeout(timer.current);
    setTyping(false);
    setMessages([greeting(lang)]);
    inputRef.current?.focus();
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          className="fixed bottom-4 right-4 z-40 flex items-center gap-2.5 rounded-full border border-border bg-white/95 py-1.5 pl-1.5 pr-4 text-left shadow-xl shadow-slate-900/10 backdrop-blur transition hover:-translate-y-0.5 hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 sm:bottom-6 sm:right-6"
          aria-label={t("chat.open", lang, "Abrir el asistente IA")}
        >
          <span
            aria-hidden="true"
            className="grid size-11 place-items-center rounded-full bg-[linear-gradient(105deg,#b91c1c_0%,#dc2626_46%,#0e7490_100%)] text-base font-extrabold text-white"
          >
            S
          </span>
          <span className="min-w-0">
            <span className="block text-[13px] font-bold leading-tight text-foreground">
              SedergSoft
            </span>
            <span className="mt-0.5 flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
              <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              {t("chat.fabStatus", lang, "IA en línea · responde al instante")}
            </span>
          </span>
          <Sparkles className="ml-1 size-4 text-primary" aria-hidden="true" />
        </button>
      </DialogTrigger>

      <DialogContent
        showCloseButton={false}
        className="bottom-20 left-auto right-3 top-auto flex h-[min(600px,calc(100dvh-7rem))] w-[min(400px,calc(100vw-1.5rem))] max-w-none translate-x-0 translate-y-0 flex-col gap-0 overflow-hidden rounded-3xl border-border p-0 shadow-2xl sm:bottom-24 sm:right-6"
      >
        <div className="flex items-center gap-2.5 bg-[linear-gradient(105deg,#b91c1c_0%,#dc2626_46%,#0e7490_100%)] px-4 py-3 text-white">
          <span
            aria-hidden="true"
            className="relative grid size-9 shrink-0 place-items-center rounded-full bg-white/20 text-sm font-extrabold"
          >
            S
            <span className="absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full border-2 border-[#a51f1f] bg-emerald-400" />
          </span>
          <div className="min-w-0 flex-1">
            <DialogTitle className="truncate text-[13.5px] font-bold leading-tight text-white">
              {t("chat.title", lang, "Asistente de SedergSoft")}
            </DialogTitle>
            <DialogDescription className="truncate text-[11px] text-cyan-50">
              {t("chat.online", lang, "En línea")} ·{" "}
              {t("chat.subtitle", lang, "IA + conocimiento del estudio")}
            </DialogDescription>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={reset}
              className="grid size-8 place-items-center rounded-full bg-white/15 transition hover:bg-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
              aria-label={t("chat.resetAria", lang, "Empezar una conversación nueva")}
            >
              <RotateCcw className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="grid size-8 place-items-center rounded-full bg-white/15 transition hover:bg-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
              aria-label={t("chat.close", lang, "Cerrar chat")}
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={bodyRef}
          className="flex-1 overflow-y-auto bg-[linear-gradient(180deg,#f8fafc,#f1f5f9)]"
        >
          <div
            className="flex min-h-full flex-col justify-end gap-3 px-4 py-4"
            aria-live="polite"
          >
            {messages.map((message) => (
              <div
                key={message.id}
                className={
                  message.who === "user"
                    ? "ml-auto max-w-[88%] rounded-2xl rounded-br-md bg-primary px-3.5 py-2.5 text-[12.5px] leading-relaxed text-white shadow-sm"
                    : "mr-auto max-w-[90%] rounded-2xl rounded-bl-md border border-border bg-white px-3.5 py-2.5 text-[12.5px] leading-relaxed text-foreground shadow-sm"
                }
                // El conocimiento del asistente es local y de confianza (admite <b>).
                dangerouslySetInnerHTML={{
                  __html: ((lang === "ru" && (globalThis as any).window?.SEDERG_CURRENCY?.replacePricesInText)
                    ? (globalThis as any).window.SEDERG_CURRENCY.replacePricesInText(message.text, "ru")
                    : message.text
                  ).replace(/\n/g, "<br>"),
                }}
              />
            ))}

            {typing ? (
              <div className="mr-auto flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-border bg-white px-3.5 py-3 shadow-sm">
                <span className="sr-only">
                  {t("ai.mock.typing", lang, "Escribiendo…")}
                </span>
                <span className="size-1.5 animate-bounce rounded-full bg-primary [animation-delay:-0.2s]" />
                <span className="size-1.5 animate-bounce rounded-full bg-primary [animation-delay:-0.1s]" />
                <span className="size-1.5 animate-bounce rounded-full bg-primary" />
              </div>
            ) : null}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 border-t border-border bg-white px-4 py-2.5">
          {chips.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => send(chip)}
              className="rounded-full border border-primary/20 bg-primary-soft px-2.5 py-1 text-[11px] font-semibold text-primary-dark transition hover:border-primary/40 hover:bg-primary/10"
            >
              {chip}
            </button>
          ))}
        </div>

        <form
          className="flex items-center gap-2 border-t border-border bg-white px-3 py-2.5"
          onSubmit={(event) => {
            event.preventDefault();
            send(value);
          }}
        >
          <Input
            ref={inputRef}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            autoComplete="off"
            placeholder={t("chat.placeholder", lang, "Cuénteme su proyecto o haga una pregunta…")}
            aria-label={t("chat.inputAria", lang, "Escriba su pregunta")}
            className="h-10 rounded-full"
          />
          <Button
            type="submit"
            size="icon"
            className="size-10 shrink-0"
            aria-label={t("chat.send", lang, "Enviar")}
          >
            <Send className="size-4" aria-hidden="true" />
          </Button>
        </form>

        <div className="flex flex-col items-center gap-1.5 border-t border-border bg-white px-4 pb-3 pt-2 text-center">
          <p className="text-[10px] leading-snug text-muted-foreground">
            {t("chat.disclaimer", lang, "Asistente IA: puede cometer errores. Para datos sensibles, use WhatsApp.")}
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-secondary/10 px-2.5 py-1 text-[11px] font-bold text-secondary-dark transition hover:bg-secondary/20"
          >
            <Sparkles className="size-3" aria-hidden="true" />
            {t("chat.handoff", lang, "Hablar con una persona")}
          </a>
        </div>
      </DialogContent>
    </Dialog>
  );
}
