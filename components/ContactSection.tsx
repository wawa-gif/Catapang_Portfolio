'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { FiCheck, FiCopy, FiExternalLink, FiMail } from 'react-icons/fi';
import { P3_MOTION } from '@/lib/design-tokens';
import { PORTFOLIO_IDENTITY } from '@/lib/portfolio-data';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_IDENTITY.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      window.location.href = `mailto:${PORTFOLIO_IDENTITY.email}`;
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto w-full max-w-6xl py-4"
    >
      <div className="mb-8 border-b border-[#00D9FF]/35 pb-4">
        <span className="p3-slant-strip inline-block bg-[#FF304F] px-3.5 py-1 font-mono text-[0.7rem] font-bold uppercase tracking-[0.26em] text-white shadow-[3px_3px_0_#050505]">
          05 // NETWORK INTERFACE
        </span>
        <h2
          id="contact-heading"
          className="p3-title-shadow mt-2.5 font-display text-4xl font-black italic uppercase tracking-tight text-white sm:text-5xl"
        >
          {PORTFOLIO_IDENTITY.contactHeading}
        </h2>
      </div>

      <div className="grid items-stretch gap-7 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Left: Primary Communication Console */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, ease: P3_MOTION.easing }}
          className="p3-card-cut flex flex-col justify-between border-2 border-[#00D9FF] border-r-4 border-t-4 border-r-[#FF304F] border-t-[#FF304F] bg-[#020B24]/92 p-6 shadow-[8px_8px_0_#050505] sm:p-8"
        >
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-[#00D9FF]">
              DIRECT TRANSMISSION // EMAIL &amp; LINKEDIN
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#8CEAFF] sm:text-lg">
              Reach out directly to collaborate on digital systems, editorial websites, or front-end builds.
            </p>
            <p className="mt-4 inline-block border border-[#00D9FF]/50 bg-[#061C54] px-4 py-2 font-mono text-xs font-bold tracking-wider text-white sm:text-sm">
              {PORTFOLIO_IDENTITY.email}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={`mailto:${PORTFOLIO_IDENTITY.email}`}
              className="p3-wedge group inline-flex items-center gap-2 bg-[#FFFFFF] px-6 py-3 font-display text-lg font-black italic uppercase tracking-wider text-[#050505] shadow-[5px_5px_0_#FF304F] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00D9FF]"
            >
              <FiMail size={17} className="text-[#FF304F]" />
              <span>SEND EMAIL</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="p3-slant-strip inline-flex items-center gap-2 border-2 border-[#00D9FF] bg-[#061C54] px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-white shadow-[4px_4px_0_#050505] transition hover:bg-[#0055FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00D9FF]"
            >
              {copied ? <FiCheck size={15} className="text-[#00D9FF]" /> : <FiCopy size={15} />}
              <span>{copied ? 'COPIED TO CLIPBOARD' : 'COPY EMAIL'}</span>
            </button>

            <a
              href={PORTFOLIO_IDENTITY.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="p3-slant-strip inline-flex items-center gap-2 border border-white/60 bg-[#020B24] px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-white transition hover:border-[#00D9FF] hover:text-[#00D9FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00D9FF]"
            >
              <span>LINKEDIN</span>
              <FiExternalLink size={14} />
            </a>
          </div>

          <AnimatePresence>
            {copied && (
              <motion.div
                role="status"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                className="p3-slant-strip mt-4 inline-block border border-[#050505] bg-[#FFFFFF] px-4 py-1.5 font-mono text-xs font-extrabold uppercase tracking-wider text-[#050505]"
              >
                EMAIL COPIED // {PORTFOLIO_IDENTITY.email}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Right: Crisp White Availability & Info Card */}
        <motion.aside
          initial={prefersReducedMotion ? false : { opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.08, ease: P3_MOTION.easing }}
          className="p3-card-cut flex flex-col justify-between border-r-4 border-t-4 border-[#050505] border-r-[#FF304F] border-t-[#FF304F] bg-[#FFFFFF] p-6 text-[#050505] shadow-[6px_6px_0_#050505] sm:p-7"
        >
          <div>
            <div className="flex items-center justify-between border-b-2 border-[#050505] pb-3">
              <p className="font-mono text-xs font-extrabold uppercase tracking-[0.24em] text-[#FF304F]">
                STATUS // CHANNELS
              </p>
              <span className="bg-[#050505] px-2 py-0.5 font-mono text-[0.65rem] font-bold text-white">
                ACTIVE
              </span>
            </div>

            <div className="mt-5 space-y-4 text-sm">
              <div>
                <span className="font-mono text-[0.65rem] font-extrabold uppercase tracking-widest text-[#050505]/65">
                  AVAILABILITY
                </span>
                <p className="mt-0.5 font-semibold">{PORTFOLIO_IDENTITY.availability}</p>
              </div>
              <div>
                <span className="font-mono text-[0.65rem] font-extrabold uppercase tracking-widest text-[#050505]/65">
                  CURRENT FOCUS
                </span>
                <p className="mt-0.5 font-semibold">{PORTFOLIO_IDENTITY.currentFocusBadge}</p>
              </div>
              <div>
                <span className="font-mono text-[0.65rem] font-extrabold uppercase tracking-widest text-[#050505]/65">
                  LOCATION
                </span>
                <p className="mt-0.5 font-semibold">{PORTFOLIO_IDENTITY.location}</p>
              </div>
            </div>
          </div>

          <div className="mt-6 border-t-2 border-[#050505] pt-4 font-mono text-[0.68rem] font-bold uppercase tracking-[0.2em] text-[#050505]/75">
            {PORTFOLIO_IDENTITY.fullName} // {PORTFOLIO_IDENTITY.monogram}
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
