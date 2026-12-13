'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { FiCheck, FiCopy, FiExternalLink, FiMail } from 'react-icons/fi';
import { portfolioIdentity } from '@/lib/portfolio-data';

export default function P3ContactFooter({ compact = false }: { compact?: boolean }) {
  const [copied, setCopied] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioIdentity.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${portfolioIdentity.email}`;
    }
  };

  return (
    <section
      id="contact"
      className={compact ? 'relative py-2' : 'scroll-mt-24 px-4 pb-16 pt-10 sm:px-6 lg:px-10'}
    >
      <div className="mx-auto w-full max-w-5xl">
        <div className="mb-7 border-b border-[var(--p3-border)] pb-4">
          <span className="p3-clip-slant-both inline-block bg-[var(--p3-crimson)] px-3.5 py-1 font-mono text-[0.7rem] font-bold uppercase tracking-[0.26em] text-white shadow-[3px_3px_0_var(--p3-black)]">
            04 // SYSTEM TRANSMISSION
          </span>
          <h2 className="p3-outline-title mt-2.5 font-display text-4xl font-black italic uppercase tracking-tight text-white sm:text-5xl">
            {portfolioIdentity.contactHeading}
          </h2>
        </div>

        <div className="grid items-stretch gap-6 lg:grid-cols-[1.12fr_0.88fr]">
          {/* Left: Primary Transmission Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="p3-panel p3-clip-card relative flex flex-col justify-between overflow-hidden border-r-4 border-t-4 border-r-[var(--p3-crimson)] border-t-[var(--p3-crimson)] p-6 sm:p-8"
          >
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-p3-accent">
                DIRECT LINK // EMAIL &amp; SOCIAL
              </p>
              <p className="mt-3 font-serif text-base leading-relaxed text-white/95 sm:text-lg">
                Reach out for creative web development, front-end interfaces, or collaborative builds.
              </p>
              <p className="mt-3 inline-block border border-[var(--p3-border)] bg-black/45 px-3.5 py-1.5 font-mono text-xs tracking-wider text-p3-accent sm:text-sm">
                {portfolioIdentity.email}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <div className="relative inline-block">
                <span
                  aria-hidden="true"
                  className="p3-shard-magenta absolute -inset-1 translate-x-1 translate-y-1 bg-[var(--p3-magenta)]"
                />
                <a
                  href={`mailto:${portfolioIdentity.email}`}
                  className="p3-wedge relative inline-flex items-center gap-2 bg-[var(--p3-white)] px-6 py-3 font-display text-lg font-black italic uppercase tracking-wider text-[var(--p3-black)] transition hover:-translate-y-0.5"
                >
                  <FiMail size={17} className="text-[var(--p3-crimson)]" />
                  <span>SEND TRANSMISSION</span>
                </a>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="p3-clip-slant-both inline-flex items-center gap-2 border border-[var(--p3-border)] bg-[var(--p3-surface-2)] px-4 py-3 font-mono text-xs font-bold uppercase tracking-wider text-white transition hover:border-[var(--p3-white)] hover:text-p3-accent"
              >
                {copied ? <FiCheck size={15} className="text-p3-accent" /> : <FiCopy size={15} />}
                <span>{copied ? 'COPIED TO CLIPBOARD' : 'COPY EMAIL'}</span>
              </button>

              <a
                href={portfolioIdentity.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="p3-clip-slant-both inline-flex items-center gap-2 border border-[var(--p3-border)] bg-black/40 px-4 py-3 font-mono text-xs font-bold uppercase tracking-wider text-white transition hover:border-[var(--p3-white)] hover:text-p3-accent"
              >
                <span>LINKEDIN</span>
                <FiExternalLink size={14} />
              </a>
            </div>

            <AnimatePresence>
              {copied && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  className="p3-white-box mt-4 inline-block px-4 py-1 font-mono text-xs font-extrabold uppercase tracking-widest"
                >
                  ADDRESS RECORDED // {portfolioIdentity.email}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Right: Stark White Availability & Channels Card */}
          <motion.aside
            initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="p3-white-box p3-clip-card flex flex-col justify-between border-r-4 border-t-4 border-r-[var(--p3-crimson)] border-t-[var(--p3-crimson)] p-6 sm:p-7"
          >
            <div>
              <div className="flex items-center justify-between border-b-2 border-[var(--p3-black)] pb-3">
                <p className="font-mono text-xs font-extrabold uppercase tracking-[0.24em] text-[var(--p3-crimson)]">
                  CHANNELS // AVAILABILITY
                </p>
                <span className="bg-[var(--p3-black)] px-2 py-0.5 font-mono text-[0.65rem] font-bold text-white">
                  ONLINE
                </span>
              </div>

              <div className="mt-5 space-y-4 text-sm">
                <div>
                  <span className="font-mono text-[0.65rem] font-extrabold uppercase tracking-widest opacity-70">
                    AVAILABILITY
                  </span>
                  <p className="mt-0.5 font-serif font-semibold">
                    {portfolioIdentity.availabilityPills[0]}
                  </p>
                </div>
                <div>
                  <span className="font-mono text-[0.65rem] font-extrabold uppercase tracking-widest opacity-70">
                    CURRENT FOCUS
                  </span>
                  <p className="mt-0.5 font-serif font-semibold">
                    {portfolioIdentity.availabilityPills[1]}
                  </p>
                </div>
                <div>
                  <span className="font-mono text-[0.65rem] font-extrabold uppercase tracking-widest opacity-70">
                    LOCATION
                  </span>
                  <p className="mt-0.5 font-serif font-semibold">{portfolioIdentity.location}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t-2 border-[var(--p3-black)] pt-4 font-mono text-[0.68rem] font-bold uppercase tracking-[0.2em] opacity-80">
              MEMENTO MORI // {portfolioIdentity.fullName}
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
