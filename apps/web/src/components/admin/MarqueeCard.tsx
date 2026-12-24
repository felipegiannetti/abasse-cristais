'use client';

import { motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { fmt, locales, type Locale } from '@/i18n/config';
import { useI18n } from '@/i18n/provider';
import { defaultMarquee, type MarqueeMap } from '@/i18n/templates';
import { IconSparkle } from './AdminIcons';

const LOCALE_LABEL: Record<Locale, string> = { en: 'English', pt: 'Português', es: 'Español' };
const MAX_ITEMS = 24;
const MAX_ITEM_LEN = 40;

interface Props {
  marquee: MarqueeMap;
  lang: Locale;
  onLangChange: (lang: Locale) => void;
  onChange: (next: MarqueeMap) => void;
  disabled?: boolean;
}

/** "Ametista\nQuartzo Rosa\n\n" <-> ['Ametista', 'Quartzo Rosa'] — blank lines are just not-yet-finished typing. */
const toText = (items: string[]) => items.join('\n');
const toLines = (text: string) =>
  text
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean);

export function MarqueeCard({ marquee, lang, onLangChange, onChange, disabled }: Props) {
  const { m } = useI18n();
  const t = m.admin.settingsPage.marquee;
  const fallback = useMemo(() => defaultMarquee(lang), [lang]);
  const overridden = marquee[lang];
  const text = useMemo(() => toText(overridden ?? []), [overridden]);
  const [tooMany, setTooMany] = useState(false);

  function setText(value: string) {
    const lines = toLines(value);
    setTooMany(lines.length > MAX_ITEMS);
    const items = lines.slice(0, MAX_ITEMS).map((s) => s.slice(0, MAX_ITEM_LEN));
    const next = { ...marquee };
    if (items.length > 0) next[lang] = items;
    else delete next[lang];
    onChange(next);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="glass-strong gold-border rounded-3xl p-7 sm:p-9"
    >
      <div className="flex items-center gap-4">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gold-400 text-navy-950">
          <IconSparkle className="h-7 w-7" />
        </span>
        <div>
          <h2 className="font-display text-xl font-semibold text-pearl">{t.title}</h2>
        </div>
      </div>
      <p className="mt-5 text-sm leading-relaxed text-pearl/60">{t.help}</p>

      <div role="tablist" aria-label={t.languageLabel} className="mt-6 flex gap-2">
        {locales.map((l) => {
          const dirty = (marquee[l] ?? []).length > 0;
          return (
            <button
              key={l}
              type="button"
              role="tab"
              aria-selected={l === lang}
              onClick={() => onLangChange(l)}
              className={`relative rounded-lg border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                l === lang ? 'border-gold-400 bg-gold-400/15 text-gold-300' : 'border-white/12 text-pearl/70 hover:border-gold-400/50 hover:text-pearl'
              }`}
            >
              {LOCALE_LABEL[l]}
              {dirty && <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-gold-400" aria-hidden="true" />}
            </button>
          );
        })}
      </div>

      <div className="mt-6">
        <div className="flex items-baseline justify-between gap-3">
          <label htmlFor="marquee-items" className="label !mb-1">{t.itemsLabel}</label>
          {overridden && (
            <button
              type="button"
              onClick={() => setText('')}
              disabled={disabled}
              className="text-xs font-medium text-gold-300 hover:text-gold-200 disabled:opacity-40"
            >
              {t.reset}
            </button>
          )}
        </div>
        <textarea
          id="marquee-items"
          className="field min-h-36 resize-y"
          value={text}
          placeholder={fallback.join('\n')}
          disabled={disabled}
          onChange={(e) => setText(e.target.value)}
        />
        {tooMany && <p className="mt-1.5 text-xs text-red-300">{fmt(t.tooMany, { max: MAX_ITEMS })}</p>}

        <div className="mt-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-pearl/35">{t.previewLabel}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {(overridden ?? fallback).map((item, i) => (
              <span key={`${item}-${i}`} className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-sm text-pearl/80">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
