'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { FiArrowUp, FiCheck, FiCopy, FiExternalLink, FiMail } from 'react-icons/fi';
import { portfolioIdentity } from '@/lib/portfolio-data';

export default function P3ContactFooter() {
  const [copied, setCopied] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioIdentity.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback: open mail client if clipboard is restricted
      window.location.href = `mailto:${portfolioIdentity.email}`;
    }
  };

  return (
    <footer id="contact" className="scroll-mt-24 px-4 pb-16 pt-10 sm:px-6 lg:px-10">
      <div className="mx-auto w-full max-w-7xl">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="p3-panel p3-clip-card relative overflow-hidden p-6 sm:p-10"
        >
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <span className="p3-clip-slant-both inline-block bg-[var(--p3-crimson)] px-3.5 py-1 font-mono text-[0.7rem] font-bold uppercase tracking-[0.26em] text-white shadow-[3px_3px_0_var(--p3-black)]">
                04 // SYSTEM TRANSMISSION
              </span>
              <h2 className="p3-outline-title mt-3 font-display text-4xl font-black italic uppercase tracking-tight text-white sm:text-5xl">
                {portfolioIdentity.contactHeading}
              </h2>
              <p className="mt-2 font-mono text-xs tracking-wider text-p3-muted sm:text-sm">
                {portfolioIdentity.email}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${portfolioIdentity.email}`}
                className="p3-wedge inline-flex items-center gap-2 bg-[var(--p3-white)] px-6 py-3 font-display text-lg font-black italic uppercase tracking-wider text-[var(--p3-crimson)] shadow-[4px_4px_0px_var(--p3-black)] transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--p3-accent)]"
              >
                <FiMail size={17} className="text-[var(--p3-black)]" />
                <span className="p3-slash-text">SEND TRANSMISSION</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="p3-clip-slant-both inline-flex items-center gap-2 border border-[var(--p3-border)] bg-[var(--p3-surface-2)] px-4 py-3 font-mono text-xs font-bold uppercase tracking-wider text-p3-ink transition hover:border-[var(--p3-accent)] hover:text-p3-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--p3-accent)]"
              >
                {copied ? <FiCheck size={15} className="text-p3-accent" /> : <FiCopy size={15} />}
                <span>{copied ? 'COPIED TO CLIPBOARD' : 'COPY EMAIL'}</span>
              </button>

              <a
                href={portfolioIdentity.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="p3-clip-slant-both inline-flex items-center gap-2 border border-[var(--p3-border)] bg-black/30 px-4 py-3 font-mono text-xs font-bold uppercase tracking-wider text-p3-ink transition hover:border-[var(--p3-accent)] hover:text-p3-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--p3-accent)]"
              >
                <span>LINKEDIN</span>
                <FiExternalLink size={14} />
              </a>

              <a
                href="#home"
                aria-label="Return to top"
                className="p3-clip-slant-both inline-flex items-center gap-1.5 border border-[var(--p3-border)] bg-black/30 px-4 py-3 font-mono text-xs font-bold uppercase tracking-wider text-p3-muted transition hover:border-[var(--p3-accent)] hover:text-p3-accent"
              >
                <FiArrowUp size={14} />
                <span>TOP</span>
              </a>
            </div>
          </div>

          <AnimatePresence>
            {copied && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                className="p3-clip-slant-both mt-4 inline-block bg-[var(--p3-accent)] px-4 py-1 font-mono text-xs font-bold uppercase tracking-widest text-[var(--p3-selection-ink)]"
              >
                ADDRESS RECORDED // {portfolioIdentity.email}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Signature Strip */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 px-1 font-mono text-[0.68rem] uppercase tracking-[0.26em] text-p3-muted/80">
          <span>MEMENTO MORI // {portfolioIdentity.fullName}</span>
          <span>{portfolioIdentity.location}</span>
        </div>
      </div>
    </footer>
  );
}
