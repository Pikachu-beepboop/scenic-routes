"use client";

// NEU: Kontaktseite /contact – zweiter Kontaktweg fürs Impressum (§ 5 DDG)
// und zentrale Kontaktstelle nach Art. 11/12 DSA.
//
// Nachrichten landen in der Supabase-Tabelle public.contact_messages
// (Migration 20261129200000_contact_messages.sql) und werden auf der
// Admin-Seite im Tab "Messages" gelesen.
//
// Spam-Schutz ohne Cookies und ohne Fremddienst:
//  - verstecktes Feld "website" (Honeypot): Bots füllen es aus, Menschen nicht
//  - Mindestzeit von 3 Sekunden zwischen Seitenaufruf und Absenden
//  - Datenbank-Bremse: max. 3 Nachrichten pro E-Mail und 30 insgesamt pro Stunde
// Bots bekommen trotzdem "Danke" angezeigt, damit sie nichts merken.

import Link from "@/lib/i18n/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import LegalLayout from "../legal/LegalLayout";
import { useLanguage } from "../../LanguageContext";
import { useAuth } from "../../../lib/useAuth";
import { supabase } from "../../../lib/supabase";
import type { TranslationKey } from "@/lib/i18n";

const CONTACT_EMAIL = "contact@explorescenicroutes.com";
const MIN_FILL_MS = 3000;
const TOPICS = ["general", "feedback", "privacy", "legal"] as const;
type Topic = (typeof TOPICS)[number];

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

// NEU: Suspense nötig, weil useSearchParams die Adresse erst im Browser kennt
export default function ContactPage() {
  return (
    <Suspense fallback={null}>
      <ContactPageInner />
    </Suspense>
  );
}

function ContactPageInner() {
  const { t, lang } = useLanguage();
  const { user } = useAuth();
  const searchParams = useSearchParams();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  // NEU: ?topic=feedback (z. B. aus dem Profil) wählt das Thema vor
  const [topic, setTopic] = useState<Topic>(() => {
    const q = searchParams.get("topic");
    return q && (TOPICS as readonly string[]).includes(q) ? (q as Topic) : "general";
  });
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot
  const [errorKey, setErrorKey] = useState<TranslationKey | "">("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const openedAt = useRef(0);
  const prefilled = useRef(false);

  // Eingeloggte Nutzer: Name und E-Mail einmalig vorausfüllen
  useEffect(() => {
    if (!user || prefilled.current) return;
    prefilled.current = true;
    const meta = (user.user_metadata ?? {}) as { full_name?: string; name?: string };
    setName((v) => v || meta.full_name || meta.name || "");
    setEmail((v) => v || user.email || "");
  }, [user]);

  // Startzeit für die Bot-Erkennung (erst im Browser setzen, nicht beim Rendern)
  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (sending) return;
    setErrorKey("");

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    if (!cleanName) return setErrorKey("contact.error.name");
    if (!EMAIL_RE.test(cleanEmail)) return setErrorKey("contact.error.email");
    if (cleanMessage.length < 10) return setErrorKey("contact.error.message");

    // Bot-Verdacht: so tun, als hätte es geklappt
    if (website || Date.now() - openedAt.current < MIN_FILL_MS) {
      setSent(true);
      return;
    }

    setSending(true);
    const { error } = await supabase.from("contact_messages").insert({
      name: cleanName.slice(0, 100),
      email: cleanEmail.slice(0, 200),
      topic,
      message: cleanMessage.slice(0, 5000),
      lang,
      user_id: user?.id ?? null,
    });
    setSending(false);

    if (error) {
      setErrorKey(
        (error.message || "").includes("rate_limited") ? "contact.error.rateLimited" : "contact.error.generic"
      );
      return;
    }

    setSent(true);
    setMessage("");
  }

  function resetForm() {
    setSent(false);
    setErrorKey("");
    openedAt.current = Date.now();
  }

  return (
    <LegalLayout title={t("contact.title")}>
      <p>{t("contact.intro")}</p>

      {sent ? (
        <div className="cf-success" role="status">
          <p className="cf-success-title">{t("contact.success.title")}</p>
          <p>{t("contact.success.text")}</p>
          <button type="button" className="cf-link-btn" onClick={resetForm}>
            {t("contact.success.again")}
          </button>
        </div>
      ) : (
        <form className="cf-form" onSubmit={handleSubmit} noValidate>
          <div className="cf-row">
            <label className="cf-field">
              <span className="cf-label">{t("contact.field.name")}</span>
              <input
                className="cf-input"
                type="text"
                autoComplete="name"
                maxLength={100}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
            <label className="cf-field">
              <span className="cf-label">{t("contact.field.email")}</span>
              <input
                className="cf-input"
                type="email"
                autoComplete="email"
                maxLength={200}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
          </div>

          <label className="cf-field">
            <span className="cf-label">{t("contact.field.topic")}</span>
            <select className="cf-input cf-select" value={topic} onChange={(e) => setTopic(e.target.value as Topic)}>
              {TOPICS.map((key) => (
                <option key={key} value={key}>
                  {t(`contact.topic.${key}` as TranslationKey)}
                </option>
              ))}
            </select>
          </label>

          <label className="cf-field">
            <span className="cf-label">{t("contact.field.message")}</span>
            <textarea
              className="cf-input cf-textarea"
              rows={7}
              maxLength={5000}
              placeholder={t("contact.placeholder.message")}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <span className="cf-count">{message.length} / 5000</span>
          </label>

          {/* Honeypot – für Menschen unsichtbar, nicht per Tab erreichbar */}
          <label className="cf-hp" aria-hidden="true">
            Website
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </label>

          <p className="cf-note">
            {t("contact.privacyNote.before")}
            <Link href="/legal/privacy">{t("contact.privacyNote.link")}</Link>.
          </p>

          {errorKey && (
            <p className="cf-error" role="alert">
              {t(errorKey)}
            </p>
          )}

          <button type="submit" className="cf-submit" disabled={sending}>
            {sending ? t("contact.sending") : t("contact.submit")}
          </button>
        </form>
      )}

      <p className="cf-alt">
        {t("contact.emailAlt")} <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </p>

      <h2>{t("contact.dsa.title")}</h2>
      <p>{t("contact.dsa.text")}</p>

      <style>{CONTACT_CSS}</style>
    </LegalLayout>
  );
}

// Alle Selektoren mit .lp-body präfixiert (gleiche Optik wie die Legal-Seiten)
const CONTACT_CSS = `
.lp-body .cf-form { display:flex; flex-direction:column; gap:16px; margin:22px 0 10px; }
.lp-body .cf-row { display:grid; grid-template-columns:1fr 1fr; gap:16px; }
.lp-body .cf-field { display:flex; flex-direction:column; gap:7px; position:relative; }
.lp-body .cf-label { font-size:10px; font-weight:700; letter-spacing:.22em; text-transform:uppercase; color:var(--gold, #C9A86A); }
.lp-body .cf-input {
  width:100%; box-sizing:border-box; padding:12px 14px; border-radius:10px;
  border:1px solid var(--border, rgba(237,229,212,0.14)); background-color:rgba(237,229,212,0.03);
  color:var(--cream, #EDE5D4); font:inherit; font-size:14px; outline:none;
  transition:border-color .2s, background .2s;
}
.lp-body .cf-input:focus { border-color:var(--gold, #C9A86A); background-color:rgba(201,168,106,0.05); }
.lp-body .cf-select { appearance:none; cursor:pointer;
  background-image:linear-gradient(45deg, transparent 50%, #C9A86A 50%), linear-gradient(135deg, #C9A86A 50%, transparent 50%);
  background-position:calc(100% - 18px) 52%, calc(100% - 13px) 52%; background-size:5px 5px; background-repeat:no-repeat; padding-right:36px; }
.lp-body .cf-select option { color:#1F1A15; background:#F4F0E8; }
.lp-body .cf-textarea { resize:vertical; min-height:150px; line-height:1.6; }
.lp-body .cf-count { position:absolute; right:12px; bottom:10px; font-size:10px; color:var(--muted, rgba(237,229,212,0.4)); pointer-events:none; }
.lp-body .cf-hp { position:absolute !important; left:-9999px !important; width:1px; height:1px; overflow:hidden; }
.lp-body .cf-note { font-size:12px; color:var(--muted, rgba(237,229,212,0.56)); margin:0; }
.lp-body .cf-error { margin:0; padding:10px 14px; border-radius:10px; font-size:13px;
  color:#F2B8A8; background:rgba(224,83,59,0.10); border:1px solid rgba(224,83,59,0.30); }
.lp-body .cf-submit {
  align-self:flex-start; padding:14px 28px; border-radius:999px; cursor:pointer;
  border:1px solid color-mix(in srgb, var(--gold, #C9A86A) 60%, transparent);
  background:color-mix(in srgb, var(--gold, #C9A86A) 14%, transparent);
  color:var(--cream, #EDE5D4); font:inherit; font-size:11px; font-weight:700; letter-spacing:.2em; text-transform:uppercase;
  transition:background .2s, border-color .2s;
}
.lp-body .cf-submit:hover:not(:disabled) { background:color-mix(in srgb, var(--gold, #C9A86A) 24%, transparent); border-color:var(--gold, #C9A86A); }
.lp-body .cf-submit:disabled { opacity:.55; cursor:default; }
.lp-body .cf-success { margin:22px 0; padding:20px 22px; border-radius:14px;
  border:1px solid color-mix(in srgb, var(--gold, #C9A86A) 45%, transparent); background:rgba(201,168,106,0.06); }
.lp-body .cf-success p { margin:0 0 8px; }
.lp-body .cf-success-title { font-family:var(--serif, 'Cormorant Garamond', Georgia, serif); font-size:24px; color:var(--gold, #C9A86A); }
.lp-body .cf-link-btn { margin-top:6px; padding:0; border:none; background:none; color:var(--gold, #C9A86A); font:inherit; font-size:13px; text-decoration:underline; cursor:pointer; }
.lp-body .cf-alt { font-size:13px; color:var(--muted, rgba(237,229,212,0.56)); }

.light .lp-body .cf-input { background-color:rgba(43,38,32,0.03); color:#2B2620; border-color:rgba(43,38,32,0.16); }
.light .lp-body .cf-input:focus { background-color:rgba(162,128,63,0.06); border-color:#A2803F; }
.light .lp-body .cf-label { color:#A2803F; }
.light .lp-body .cf-submit { color:#2B2620; }
.light .lp-body .cf-error { color:#9A3B2E; }
.light .lp-body .cf-note, .light .lp-body .cf-alt { color:rgba(43,38,32,0.62); }
.light .lp-body .cf-count { color:rgba(43,38,32,0.40); }
.light .lp-body .cf-note a, .light .lp-body .cf-alt a, .light .lp-body .cf-link-btn { color:#A2803F; }
.light .lp-body .cf-select {
  background-color:rgba(43,38,32,0.03);
  background-image:linear-gradient(45deg, transparent 50%, #A2803F 50%), linear-gradient(135deg, #A2803F 50%, transparent 50%);
  background-position:calc(100% - 18px) 52%, calc(100% - 13px) 52%; background-size:5px 5px; background-repeat:no-repeat;
}
.light .lp-body .cf-success-title { color:#A2803F; }

@media (max-width:640px) {
  .lp-body .cf-row { grid-template-columns:1fr; }
  .lp-body .cf-submit { align-self:stretch; text-align:center; }
}
`;