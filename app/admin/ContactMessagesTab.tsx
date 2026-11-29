'use client';

// NEU: Admin-Tab "Messages" – Nachrichten aus dem Kontaktformular (/contact).
// Lesen/Bearbeiten/Löschen erlaubt die Datenbank nur Admins (RLS mit is_admin()).
// Antworten läuft über dein E-Mail-Programm (Button "Reply" öffnet mailto:).

import { useCallback, useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';

export type ContactMessage = {
  id: string;
  created_at: string;
  name: string;
  email: string;
  topic: 'general' | 'feedback' | 'privacy' | 'legal';
  message: string;
  lang: string | null;
  user_id: string | null;
  status: 'new' | 'done';
  handled_at: string | null;
};

const TOPIC_LABEL: Record<ContactMessage['topic'], string> = {
  general: 'General',
  feedback: 'Feedback',
  privacy: 'Privacy',
  legal: 'Legal / DSA',
};

const TOPIC_STYLE: Record<ContactMessage['topic'], string> = {
  general: 'bg-gray-100 text-gray-600',
  feedback: 'bg-sky-50 text-sky-700',
  privacy: 'bg-amber-50 text-amber-700',
  legal: 'bg-red-50 text-red-700',
};

/** Anzahl offener Nachrichten – für das Badge am Tab. */
export function useNewMessageCount(enabled: boolean, refreshKey = 0) {
  const [count, setCount] = useState<number | null>(null);
  useEffect(() => {
    if (!enabled) return;
    let active = true;
    supabase
      .from('contact_messages')
      .select('id', { count: 'exact', head: true })
      .eq('status', 'new')
      .then(({ count: c, error }) => {
        if (active && !error) setCount(c ?? 0);
      });
    return () => {
      active = false;
    };
  }, [enabled, refreshKey]);
  return count;
}

export default function ContactMessagesTab({ onChanged }: { onChanged?: () => void }) {
  const [items, setItems] = useState<ContactMessage[] | null>(null);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState<'new' | 'all'>('new');
  const [busyId, setBusyId] = useState<string | null>(null);

  const load = useCallback(async () => {
    let query = supabase
      .from('contact_messages')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(200);
    if (filter === 'new') query = query.eq('status', 'new');
    const { data, error: err } = await query;
    if (err) {
      setError(err.message);
      setItems([]);
      return;
    }
    setError('');
    setItems((data ?? []) as ContactMessage[]);
  }, [filter]);

  useEffect(() => {
    load();
  }, [load]);

  async function setStatus(msg: ContactMessage, status: 'new' | 'done') {
    setBusyId(msg.id);
    const { error: err } = await supabase
      .from('contact_messages')
      .update({ status, handled_at: status === 'done' ? new Date().toISOString() : null })
      .eq('id', msg.id);
    setBusyId(null);
    if (err) return setError(err.message);
    await load();
    onChanged?.();
  }

  async function remove(msg: ContactMessage) {
    if (!window.confirm(`Delete the message from ${msg.name}? This cannot be undone.`)) return;
    setBusyId(msg.id);
    const { error: err } = await supabase.from('contact_messages').delete().eq('id', msg.id);
    setBusyId(null);
    if (err) return setError(err.message);
    await load();
    onChanged?.();
  }

  function replyHref(msg: ContactMessage) {
    const subject = encodeURIComponent(`Re: Your message to Explore Scenic Routes`);
    const quoted = msg.message
      .split('\n')
      .map((l) => `> ${l}`)
      .join('\n');
    const body = encodeURIComponent(`\n\n---\n${msg.name} wrote on ${new Date(msg.created_at).toLocaleString('de-DE')}:\n${quoted}`);
    return `mailto:${msg.email}?subject=${subject}&body=${body}`;
  }

  return (
    <main className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold mb-2 text-gray-900">Messages</h1>
      <p className="text-gray-400 mb-8">
        Nachrichten aus dem Kontaktformular (/contact). Bitte zügig beantworten – das Formular ist der zweite
        Kontaktweg im Impressum.
      </p>

      <div className="flex gap-2 mb-6">
        {(['new', 'all'] as const).map((f) => (
          <button
            key={f}
            onClick={() => {
              if (f === filter) return;
              setItems(null); // Ladeanzeige beim Wechsel des Filters
              setFilter(f);
            }}
            className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide transition-colors ${
              filter === f ? 'bg-[#003e4d] text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
            }`}
          >
            {f === 'new' ? 'Open' : 'All'}
          </button>
        ))}
        <button onClick={load} className="ml-auto text-sm text-gray-500 hover:text-black transition">
          ↻ Refresh
        </button>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600 mb-6">
          Fehler: {error}
          <p className="mt-2 text-xs text-red-400">
            Falls die Tabelle fehlt: Migration 20261129200000_contact_messages.sql im Supabase SQL Editor ausführen.
          </p>
        </div>
      )}

      {items === null && <p className="text-gray-400">Loading…</p>}

      {items && items.length === 0 && !error && (
        <div className="rounded-2xl border border-gray-100 p-10 text-center text-gray-400">
          {filter === 'new' ? 'Keine offenen Nachrichten. 🎉' : 'Noch keine Nachrichten.'}
        </div>
      )}

      <div className="flex flex-col gap-4">
        {items?.map((msg) => (
          <article
            key={msg.id}
            className={`rounded-2xl border p-5 ${msg.status === 'new' ? 'border-[#003e4d]/30 bg-white' : 'border-gray-100 bg-gray-50'}`}
          >
            <header className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-3">
              <span className="font-bold text-gray-900">{msg.name}</span>
              <a href={`mailto:${msg.email}`} className="text-sm text-[#003e4d] hover:underline">
                {msg.email}
              </a>
              <span className={`text-[11px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full ${TOPIC_STYLE[msg.topic]}`}>
                {TOPIC_LABEL[msg.topic]}
              </span>
              {msg.lang && <span className="text-[11px] font-bold uppercase text-gray-400">{msg.lang}</span>}
              {msg.user_id && <span className="text-[11px] text-gray-400">registered user</span>}
              <span className="ml-auto text-xs text-gray-400">{new Date(msg.created_at).toLocaleString('de-DE')}</span>
            </header>

            <p className="whitespace-pre-wrap text-sm text-gray-700 leading-relaxed">{msg.message}</p>

            <footer className="flex flex-wrap items-center gap-3 mt-4">
              <a
                href={replyHref(msg)}
                className="px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wide bg-[#003e4d] text-white hover:opacity-90"
              >
                Reply
              </a>
              {msg.status === 'new' ? (
                <button
                  disabled={busyId === msg.id}
                  onClick={() => setStatus(msg, 'done')}
                  className="px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wide bg-emerald-50 text-emerald-700 hover:bg-emerald-100 disabled:opacity-50"
                >
                  ✓ Mark done
                </button>
              ) : (
                <button
                  disabled={busyId === msg.id}
                  onClick={() => setStatus(msg, 'new')}
                  className="px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wide bg-gray-100 text-gray-600 hover:bg-gray-200 disabled:opacity-50"
                >
                  Reopen
                </button>
              )}
              {msg.handled_at && (
                <span className="text-xs text-gray-400">done {new Date(msg.handled_at).toLocaleDateString('de-DE')}</span>
              )}
              <button
                disabled={busyId === msg.id}
                onClick={() => remove(msg)}
                className="ml-auto text-xs text-gray-400 hover:text-red-600 disabled:opacity-50"
              >
                Delete
              </button>
            </footer>
          </article>
        ))}
      </div>
    </main>
  );
}