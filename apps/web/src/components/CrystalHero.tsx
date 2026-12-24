'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import { site } from '@/content/site';
import { useI18n } from '@/i18n/provider';
import { generalMessage } from '@/lib/whatsapp';
import { ArrowIcon, GlobeIcon, WhatsAppIcon } from './icons';
import { WhatsAppLink } from '@/components/WhatsAppLink';

export function CrystalHero() {
  const { m, href } = useI18n();
  const h = m.home.hero;

  return (
    <section className="relative min-h-[100svh] select-none overflow-hidden bg-navy-950">
      {/* A real crystal cluster, not an illustration — the brand should look like it sells the real thing. */}
      <Image
        src="/hero-crystal.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-[65%_center]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-950/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/10 to-navy-950/50" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-5 py-28 sm:px-8">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="eyebrow"
          >
            {m.common.tagline}
          </motion.p>

          <h1 className="mt-5 font-display text-[clamp(2.7rem,min(11.5vw,11svh),5.4rem)] font-medium leading-[0.98] tracking-tight text-pearl">
            {[h.line1, h.line2].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.12em]">
                <motion.span
                  className="block"
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.25 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
            <span className="block overflow-hidden pb-[0.14em]">
              <motion.span
                className="text-shimmer block italic"
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                {h.line3}
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.75 }}
            className="mt-5 max-w-lg text-base leading-relaxed text-pearl/70 sm:text-lg"
          >
            {h.text}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9 }}
            className="mt-7 flex flex-wrap gap-3"
          >
            <Link href={href('/products')} className="btn btn-primary">
              {h.explore} <ArrowIcon />
            </Link>
            <WhatsAppLink message={generalMessage(m)} source="HERO" className="btn btn-ghost">
              <WhatsAppIcon className="h-4 w-4" /> {h.whatsapp}
            </WhatsAppLink>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 1.1 }}
            className="mt-5 flex items-center gap-2 text-sm text-pearl/60"
          >
            <GlobeIcon className="h-4 w-4 text-gold-300" /> {m.shipping.short}
          </motion.p>
        </div>
      </div>
      <span className="sr-only">{site.name}</span>
    </section>
  );
}
