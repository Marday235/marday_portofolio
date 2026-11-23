import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { useAction } from "convex/react";
import { ConvexError } from "convex/values";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, CheckCircle2, Copy, LoaderCircle, PenLine, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { api } from "../../../convex/_generated/api";
import Socials from "./Socials";
import Turnstile, { TURNSTILE_SITE_KEY, type TurnstileHandle } from "./Turnstile";
import { useLang, type DictKey } from "@/lib/i18n";
import type { Settings } from "@/lib/types";
import { cn, whatsappLink } from "@/lib/utils";

const KNOWN_ERRORS = ["invalid_name", "invalid_email", "invalid_body", "captcha", "rate_limit"];

/** Champ minimaliste : simple ligne qui s'illumine en jaune au focus. */
const line =
  "w-full border-0 border-b border-fg/20 bg-transparent px-0 py-3 text-base text-fg placeholder:text-muted/60 transition-colors focus:border-td-yellow focus:outline-none";

export default function Contact({ settings }: { settings?: Settings }) {
  const { t, lang } = useLang();
  const reduce = useReducedMotion();
  const send = useAction(api.contact.send);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", body: "" });
  const [token, setToken] = useState<string | undefined>();
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const captcha = useRef<TurnstileHandle>(null);
  const wa = settings ? whatsappLink(settings.whatsapp, t("waHello")) : null;

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setState("sending");
    try {
      await send({ ...form, lang, turnstileToken: token });
      setState("sent");
      setForm({ name: "", email: "", body: "" });
    } catch (err) {
      const code = err instanceof ConvexError ? String(err.data) : "";
      setError(t((KNOWN_ERRORS.includes(code) ? `err_${code}` : "err_generic") as DictKey));
      setState("idle");
    } finally {
      captcha.current?.reset();
    }
  }

  async function copyEmail() {
    if (!settings?.email) return;
    try {
      await navigator.clipboard.writeText(settings.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      location.href = `mailto:${settings.email}`;
    }
  }

  return (
    <section className="pt-28 pb-8 sm:pt-40" aria-labelledby="contact">
      <div className="container-x flex flex-col items-start">
        <h2 id="contact" className="max-w-4xl text-[clamp(2.4rem,8vw,5.5rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
          {t("contactBig1")} {t("contactBig2")}
        </h2>
        <p className="mt-6 max-w-xl text-lg text-muted">{t("replyFast")}.</p>

        {/* Deux actions, rien de plus */}
        <div className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          {wa && (
            <a
              href={wa}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-13 items-center justify-center gap-3 rounded-md bg-[#25D366] px-7 text-base font-semibold text-[#062b14] transition-colors hover:bg-[#3be37a]"
            >
              <FaWhatsapp className="size-5" aria-hidden="true" /> WhatsApp
            </a>
          )}
          <button
            onClick={() => {
              setShowForm((s) => !s);
              setState("idle");
            }}
            aria-expanded={showForm}
            className={cn(
              "inline-flex h-13 items-center justify-center gap-3 rounded-md px-7 text-base font-semibold transition-colors cursor-pointer",
              wa ? "border border-fg/25 text-fg hover:border-fg/60" : "bg-td-yellow text-ink",
            )}
          >
            {showForm ? <X className="size-5" aria-hidden="true" /> : <PenLine className="size-5" aria-hidden="true" />}
            {t("writeMessage")}
          </button>
        </div>

        {/* Formulaire : seulement s'il est demandé */}
        <AnimatePresence initial={false}>
          {showForm && (
            <motion.div
              key="form"
              initial={reduce ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={reduce ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-2xl overflow-hidden"
            >
              <div className="mt-8 rounded-lg border border-line bg-surface/60 p-6 sm:p-8">
                {state === "sent" ? (
                  <div className="flex items-center gap-4 py-2" role="status">
                    <CheckCircle2 className="size-8 shrink-0 text-td-yellow" aria-hidden="true" />
                    <p className="text-lg font-medium text-pretty">{t("sent")}</p>
                  </div>
                ) : (
                  <form onSubmit={onSubmit} className="space-y-2">
                    <div className="grid gap-x-6 sm:grid-cols-2">
                      <input aria-label={t("name")} placeholder={t("name")} required minLength={2} maxLength={100} autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={line} />
                      <input aria-label={t("email")} placeholder={t("email")} required type="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={line} />
                    </div>
                    <textarea aria-label={t("message")} placeholder={t("messagePh")} required minLength={10} maxLength={5000} rows={3} value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} className={cn(line, "resize-none")} />
                    <Turnstile ref={captcha} onToken={setToken} lang={lang} />
                    {error && (
                      <p className="pt-2 text-sm text-td-red" role="alert">
                        {error}
                      </p>
                    )}
                    <div className="pt-5">
                      <button
                        type="submit"
                        disabled={state === "sending" || (Boolean(TURNSTILE_SITE_KEY) && !token)}
                        className="inline-flex h-12 items-center gap-2.5 rounded-md bg-td-yellow px-6 font-semibold text-ink transition-colors hover:bg-[#ffd83d] disabled:opacity-50 cursor-pointer"
                      >
                        {state === "sending" && <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />}
                        {state === "sending" ? t("sending") : t("send")}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Email en un clic + réseaux */}
        <div className="mt-14 flex w-full flex-col gap-6 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          {settings?.email && (
            <button onClick={copyEmail} className="group relative inline-flex items-center gap-2.5 self-start text-fg transition-colors hover:text-td-yellow cursor-pointer">
              {settings.email}
              {copied ? <Check className="size-4 text-td-yellow" aria-hidden="true" /> : <Copy className="size-4 text-muted" aria-hidden="true" />}
              <span className={cn("absolute left-full ml-2 whitespace-nowrap text-xs text-td-yellow transition-opacity", copied ? "opacity-100" : "opacity-0")} aria-live="polite">
                {copied ? t("copied") : ""}
              </span>
            </button>
          )}
          <Socials settings={settings} />
        </div>
      </div>
    </section>
  );
}
