'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { FiArrowUp, FiCheck, FiCopy, FiExternalLink, FiMail } from 'react-icons/fi';
import { EraId, portfolioIdentity } from '@/lib/portfolio-data';

export default function Era5Contact({
  onWalkToEra,
  isDark,
}: {
  onWalkToEra?: (era: EraId) => void;
  isDark: boolean;
}) {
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
    <footer id="p5-contact" className="relative w-full px-4 py-4 sm:px-6 sm:py-6 lg:px-10">
      <div className="mx-auto w-full max-w-6xl">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-6 sm:mb-8"
        >
          <span
            className={`p5-jagged-btn inline-block px-4 py-1.5 font-mono text-[0.7rem] font-extrabold uppercase tracking-[0.26em] ${
              isDark
                ? 'bg-[#08080a] text-white shadow-[4px_4px_0_#ffffff]'
                : 'bg-[#08080a] text-white shadow-[4px_4px_0_#e60012]'
            }`}
          >
            05 // CONTACT · {isDark ? 'METAVERSE' : 'SHIBUYA DAY'}
          </span>
          <h2
            className={`mt-4 font-display text-5xl font-black italic uppercase tracking-tight sm:text-6xl ${
              isDark
                ? 'text-white drop-shadow-[4px_4px_0_#08080a]'
                : 'text-[#0a0a0c] drop-shadow-[3px_3px_0_#ffffff]'
            }`}
          >
            {portfolioIdentity.contactHeading}
          </h2>
        </motion.div>

        <div className="grid items-stretch gap-7 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Left: Direct Contact Main Panel */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className={`p5-jagged p5-slash-shadow border-[3px] p-7 sm:p-9 ${
              isDark
                ? 'border-white bg-[#08080a] text-white'
                : 'border-[#08080a] bg-[#141418] text-white'
            }`}
          >
            <p className="font-mono text-xs font-bold uppercase tracking-[0.26em] text-[#ff3b4e]">
              DIRECT CONTACT
            </p>
            <p className="mt-3 font-serif text-base leading-relaxed text-neutral-200 sm:text-lg">
              Reach out for creative web development, front-end interfaces, or collaborative builds.
            </p>
            <p className="mt-4 inline-block border border-white/30 bg-white/10 px-4 py-2 font-mono text-xs tracking-wider text-white sm:text-sm">
              {portfolioIdentity.email}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${portfolioIdentity.email}`}
                className="p5-jagged-btn inline-flex items-center gap-2 bg-[#e60012] px-6 py-3 font-display text-lg font-black italic uppercase tracking-wider text-white shadow-[4px_4px_0_#ffffff] transition hover:-translate-y-0.5 hover:bg-white hover:text-[#08080a]"
              >
                <FiMail size={17} />
                <span>SEND EMAIL</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="p5-jagged-btn inline-flex items-center gap-2 border-2 border-white bg-transparent px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-white transition hover:bg-white hover:text-[#08080a]"
              >
                {copied ? <FiCheck size={15} className="text-[#ffe600]" /> : <FiCopy size={15} />}
                <span>{copied ? 'COPIED TO CLIPBOARD' : 'COPY EMAIL'}</span>
              </button>

              <a
                href={portfolioIdentity.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="p5-jagged-btn inline-flex items-center gap-2 border-2 border-white/60 bg-white/10 px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-white transition hover:border-white hover:bg-white hover:text-[#08080a]"
              >
                <span>LINKEDIN</span>
                <FiExternalLink size={14} />
              </a>

              <button
                type="button"
                onClick={() => onWalkToEra?.('p1')}
                aria-label="Walk back to Home"
                className="p5-jagged-btn inline-flex items-center gap-1.5 border border-white/40 px-3.5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-neutral-300 transition hover:border-white hover:text-white"
              >
                <FiArrowUp size={14} />
                <span>HOME</span>
              </button>
            </div>

            <AnimatePresence>
              {copied && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  className="p5-jagged-btn mt-5 inline-block bg-white px-4 py-1.5 font-mono text-xs font-black uppercase tracking-widest text-[#08080a]"
                >
                  ADDRESS ACQUIRED // {portfolioIdentity.email}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Right: Crisp White Availability Plaque */}
          <motion.aside
            initial={prefersReducedMotion ? false : { opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="p5-jagged p5-slash-shadow flex flex-col justify-between border-[3px] border-[#08080a] bg-white p-7 text-[#08080a] sm:p-8"
          >
            <div>
              <div className="flex items-center justify-between border-b-[3px] border-[#08080a] pb-3">
                <span className="font-display text-2xl font-black italic uppercase tracking-wide">
                  AVAILABILITY
                </span>
                <span className="bg-[#e60012] px-2.5 py-0.5 font-mono text-[0.65rem] font-extrabold text-white">
                  OPEN
                </span>
              </div>

              <div className="mt-5 space-y-4 text-sm">
                <div>
                  <span className="font-mono text-[0.65rem] font-extrabold uppercase tracking-widest text-[#e60012]">
                    STATUS
                  </span>
                  <p className="mt-0.5 font-serif text-base font-semibold">
                    {portfolioIdentity.availabilityPills[0]}
                  </p>
                </div>
                <div>
                  <span className="font-mono text-[0.65rem] font-extrabold uppercase tracking-widest text-[#e60012]">
                    CURRENT FOCUS
                  </span>
                  <p className="mt-0.5 font-serif text-base font-semibold">
                    {portfolioIdentity.availabilityPills[1]}
                  </p>
                </div>
                <div>
                  <span className="font-mono text-[0.65rem] font-extrabold uppercase tracking-widest text-[#e60012]">
                    LOCATION
                  </span>
                  <p className="mt-0.5 font-serif text-base font-semibold">
                    {portfolioIdentity.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t-2 border-[#08080a] pt-4 font-mono text-xs font-bold uppercase tracking-[0.2em]">
              {portfolioIdentity.fullName} // PORTFOLIO
            </div>
          </motion.aside>
        </div>
      </div>
    </footer>
  );
}
