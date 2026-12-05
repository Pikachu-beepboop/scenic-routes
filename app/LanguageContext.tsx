"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import {
  DEFAULT_LANGUAGE,
  LANG_COOKIE,
  LANG_COOKIE_MAX_AGE,
  dictionaries,
  isLanguage,
  switchLocalePath,
  type Language,
  type TranslationKey,
} from "@/lib/i18n";

export type { Language };

interface LanguageContextValue {
  lang: Language;
  /** Wechselt auf dieselbe Seite in der anderen Sprache (/de/explore →
   *  /en/explore, Query bleibt) und merkt sich die Wahl im Cookie "lang".
   *  `query`: optionale Parameter, die zusätzlich gesetzt werden (z. B. der
   *  gerade offene Profil-Tab). */
  setLang: (l: Language, query?: Record<string, string>) => void;
  /** Übersetzt einen Key in die aktuell gewählte Sprache. Fällt auf Englisch
   *  zurück, falls für die aktuelle Sprache (noch) keine Übersetzung existiert. */
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: DEFAULT_LANGUAGE,
  setLang: () => {},
  t: (key) => dictionaries.en[key] ?? key,
});

/** Frühere Einstellung (bis Issue #40) – wird einmalig ins Cookie übernommen. */
const LEGACY_STORAGE_KEY = "language";

function writeLangCookie(l: Language) {
  document.cookie = `${LANG_COOKIE}=${l}; path=/; max-age=${LANG_COOKIE_MAX_AGE}; samesite=lax`;
}

function readLangCookie(): string | null {
  const match = document.cookie.match(new RegExp(`(?:^|;\\s*)${LANG_COOKIE}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

/**
 * Die Sprache kommt aus der Adresse (/de/…, /en/…, /ru/…): app/<lang>/layout.tsx
 * reicht sie vom Server herein. Dadurch ist schon das ausgelieferte HTML in der
 * richtigen Sprache – kein englisches „Aufblitzen“ mehr.
 */
export function LanguageProvider({ lang, children }: { lang: Language; children: ReactNode }) {
  const router = useRouter();

  // Einmalige Übernahme der alten localStorage-Einstellung ins Cookie. Die
  // aktuelle Seite bleibt bewusst in der Sprache ihrer Adresse; das Cookie
  // wirkt beim nächsten Aufruf ohne Präfix (z. B. explorescenicroutes.com).
  useEffect(() => {
    try {
      const legacy = localStorage.getItem(LEGACY_STORAGE_KEY);
      if (legacy === null) return;
      if (isLanguage(legacy) && !isLanguage(readLangCookie())) writeLangCookie(legacy);
      localStorage.removeItem(LEGACY_STORAGE_KEY);
    } catch {
      /* Speicher gesperrt (Privatmodus o. Ä.) – egal */
    }
  }, []);

  const setLang = useCallback(
    (l: Language, query?: Record<string, string>) => {
      writeLangCookie(l);
      if (l === lang) return;
      const { pathname, search, hash } = window.location;
      const params = new URLSearchParams(search);
      if (query) for (const [key, value] of Object.entries(query)) params.set(key, value);
      const qs = params.toString();
      router.push(switchLocalePath(l, `${pathname}${qs ? `?${qs}` : ""}${hash}`), { scroll: false });
    },
    [lang, router]
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      t: (key) => dictionaries[lang]?.[key] ?? dictionaries.en[key] ?? key,
    }),
    [lang, setLang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
