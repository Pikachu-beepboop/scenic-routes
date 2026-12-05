// Übersetzungen – eine Datei pro Sprache:
//   en.ts  Englisch (Referenz: legt alle Keys fest)
//   de.ts  Deutsch
//   ru.ts  Russisch
//
// ANLEITUNG – Neuer Text:
//   Key in ALLEN DREI Dateien im passenden Abschnitt (gleiche Stelle,
//   gleiche Reihenfolge) ergänzen und im JSX mit t("mein.key") verwenden.
//   Fehlt ein Key in de.ts/ru.ts oder ist dort einer zu viel, meldet
//   TypeScript einen Fehler (satisfies Dictionary).
//
// Konvention für Keys: bereich.unterbereich.name (z.B. "nav.explore")
// Abschnitte in allen Dateien: Gemeinsam → Homepage → Explore → Route-Detail →
// Plan → Trip → My Trips → About → Login → Kontakt → Profil.

import { en } from "./en";
import { de } from "./de";
import { ru } from "./ru";

export type TranslationKey = keyof typeof en;
export type Dictionary = Record<TranslationKey, string>;
export type Language = "en" | "de" | "ru";

export const dictionaries: Record<Language, Dictionary> = { en, de, ru };
