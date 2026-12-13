'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { EraId } from '@/lib/portfolio-data';

const CODENAMES: Record<EraId, string> = {
  p1: 'I // ST. HERMELIN',
  p2: 'II // SEVEN SISTERS',
  p3: 'III // GEKKOUKAN',
  p4: 'IV // YASOGAMI',
  p5: 'V // SHUJIN',
};

function P1BoyWithEarring() {
  return (
    <svg viewBox="0 0 420 680" className="h-full w-auto" aria-hidden="true">
      {/* Subtle Philemon butterfly accent */}
      <path
        d="M84,126 C72,110 54,106 50,120 C48,132 64,136 78,130 C64,136 56,148 66,154 C74,158 80,144 84,134 C88,144 94,158 102,154 C112,148 104,136 90,130 C104,136 120,132 118,120 C114,106 96,110 84,126 Z"
        fill="#38f2c8"
        fillOpacity="0.28"
        stroke="#38f2c8"
        strokeWidth="1.8"
      />

      {/* Body & St. Hermelin High-Collar Uniform */}
      <g fill="#1c1538" stroke="#38f2c8" strokeWidth="2.4" strokeLinejoin="round">
        {/* Swept 90s parted hair + side bangs */}
        <path d="M168,144 C156,104 190,72 232,76 C268,80 288,108 280,148 L292,164 L274,166 L266,192 L248,186 L242,146 L216,130 L196,154 L182,190 L164,186 Z" />
        {/* Head & Jawline */}
        <path d="M180,142 C180,186 196,214 224,218 C252,214 268,186 268,144 L242,132 L214,126 Z" />
        {/* High Collar + Torso + Arms */}
        <path d="M196,214 L248,214 L256,238 L318,266 L346,408 L322,676 L112,676 L102,438 L124,274 L184,238 Z" />
        {/* Inner Uniform Placket & Crest Accent */}
        <line x1="224" y1="242" x2="222" y2="490" stroke="#9aa8d6" strokeWidth="2" />
      </g>

      {/* Iconic Phosphor-Teal Pierced Earring Spark */}
      <polygon points="178,186 186,198 178,210 170,198" fill="#38f2c8" />
      <circle cx="178" cy="198" r="14" fill="#38f2c8" fillOpacity="0.18" />
    </svg>
  );
}

function P2Tatsuya() {
  return (
    <svg viewBox="0 0 420 680" className="h-full w-auto" aria-hidden="true">
      {/* Body & Seven Sisters Uniform */}
      <g fill="#2e0b1a" stroke="#e6b84c" strokeWidth="2.4" strokeLinejoin="round">
        {/* Swept layered hair */}
        <path d="M174,148 C162,102 198,68 242,74 C278,78 296,108 286,152 L298,172 L276,174 L268,196 L248,154 L224,132 L198,156 L186,192 L166,184 Z" />
        {/* Profile / Three-quarter Face */}
        <path d="M184,144 C184,186 202,216 230,218 C256,214 272,188 272,146 L244,132 L212,128 Z" />
        {/* Jacket + Left Arm Raised Holding Lighter */}
        <path d="M202,216 L254,218 L266,242 L334,274 L356,435 L332,676 L124,676 L122,425 L92,356 L78,274 L106,268 L130,322 L156,246 L192,238 Z" />
        {/* Collar Trim */}
        <polyline points="196,222 228,256 260,224" fill="none" stroke="#c41e3a" strokeWidth="3.5" />
      </g>

      {/* Sleek Gold Lighter + Warm Flame Glint */}
      <rect
        x="72"
        y="246"
        width="18"
        height="26"
        rx="2"
        fill="#1a0710"
        stroke="#e6b84c"
        strokeWidth="2"
      />
      <path
        d="M81,244 C73,234 76,216 83,206 C90,218 92,234 81,244 Z"
        fill="#ffd25a"
      />
      <circle cx="82" cy="224" r="22" fill="#ff5e2b" fillOpacity="0.22" />
    </svg>
  );
}

function P3Makoto() {
  return (
    <svg viewBox="0 0 420 680" className="h-full w-auto" aria-hidden="true">
      {/* Luminous Electric Cyan Silhouette (P3R Title Screen Style) */}
      <g fill="#2ceeff" fillOpacity="0.92">
        {/* Iconic Asymmetrical Bangs & Swept Hair */}
        <path d="M170,152 C156,104 190,68 236,72 C276,76 296,108 286,154 L298,170 L276,174 L264,202 L248,176 L232,146 L204,198 L184,188 L174,196 L158,174 Z" />
        {/* Head & Neck */}
        <path d="M184,144 C184,186 202,216 230,218 C256,214 272,186 272,144 L236,128 L206,130 Z" />
        {/* Leaning Gekkoukan Blazer Silhouette */}
        <path d="M200,216 L254,218 L270,248 L334,282 L352,448 L322,676 L118,676 L104,458 L136,274 L188,242 Z" />
        {/* Trailing Coat Tail */}
        <polygon points="118,430 76,558 134,515" fillOpacity="0.82" />
      </g>

      {/* Crisp White Rim / Collar Accents */}
      <polyline
        points="200,224 228,272 258,224"
        fill="none"
        stroke="#ffffff"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Sleek Neck Headphones */}
      <path
        d="M192,216 C192,248 264,248 264,216"
        fill="none"
        stroke="#04158a"
        strokeWidth="5"
      />
      <ellipse cx="192" cy="224" rx="11" ry="15" fill="#ffffff" stroke="#04158a" strokeWidth="3" />
      <ellipse cx="264" cy="224" rx="11" ry="15" fill="#ffffff" stroke="#04158a" strokeWidth="3" />

      {/* Unmistakable Crimson SEES Armband */}
      <polygon points="282,312 332,324 328,354 276,342" fill="#e60012" />
      <line x1="280" y1="328" x2="330" y2="340" stroke="#ffffff" strokeWidth="2.2" />
    </svg>
  );
}

function P4YuNarukami() {
  return (
    <svg viewBox="0 0 420 680" className="h-full w-auto" aria-hidden="true">
      {/* Bold Stark Jet-Black Pop-Art Silhouette over Midnight Channel Gold */}
      <g fill="#0a0a0c">
        {/* Classic Parted Bowl-Cut Hair */}
        <path d="M168,148 C158,96 196,68 238,72 C278,76 296,108 286,152 L292,168 L272,172 L262,190 L248,148 L224,132 L202,152 L188,188 L166,180 Z" />
        {/* Head & Neck */}
        <path d="M182,144 C182,188 202,216 230,218 C258,214 274,186 274,144 L236,128 L206,130 Z" />
        {/* Yasogami High-Collar Gakuran Jacket */}
        <path d="M198,214 L256,216 L272,244 L340,278 L354,460 L328,676 L112,676 L98,448 L128,274 L186,240 Z" />
      </g>

      {/* Crisp White Collar Trim */}
      <polyline
        points="204,218 228,248 254,218"
        fill="none"
        stroke="#ffffff"
        strokeWidth="3.5"
      />
      <line x1="228" y1="248" x2="228" y2="470" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="2" />

      {/* Iconic Gleaming Square Glasses */}
      <g stroke="#ffffff" strokeWidth="2.8" fill="rgba(255,230,0,0.2)">
        <rect x="190" y="148" width="28" height="17" rx="2" />
        <rect x="228" y="148" width="28" height="17" rx="2" />
        <line x1="218" y1="155" x2="228" y2="155" />
      </g>
      {/* Diagonal Lens Glint */}
      <line x1="196" y1="162" x2="208" y2="150" stroke="#ffffff" strokeWidth="2.5" />
      <line x1="234" y1="162" x2="246" y2="150" stroke="#ffffff" strokeWidth="2.5" />
    </svg>
  );
}

function P5Joker() {
  return (
    <svg viewBox="0 0 420 680" className="h-full w-auto" aria-hidden="true">
      {/* Dramatic Phantom Thief Jet-Black Silhouette with Crisp White Comic Outline */}
      <g fill="#08080a" stroke="#ffffff" strokeWidth="2.8" strokeLinejoin="round">
        {/* Messy Curly Hair */}
        <path d="M162,150 C148,112 172,72 224,70 C274,68 302,102 290,148 L306,162 L286,174 L274,198 L256,168 L236,138 L206,166 L186,196 L166,184 Z" />
        {/* Head */}
        <path d="M180,146 C180,188 198,216 228,218 C256,214 272,188 272,146 L236,130 L204,132 Z" />
        {/* Dynamic Billowing Phantom Thief Tailcoat */}
        <path d="M196,216 L256,218 L278,248 L368,284 L392,438 L352,462 L322,386 L348,676 L88,676 L112,482 L44,586 L24,520 L108,358 L128,266 L186,238 Z" />
      </g>

      {/* Stark White Scalloped Domino Mask */}
      <path
        d="M184,150 L216,158 L226,152 L236,158 L266,150 L262,172 L236,170 L226,178 L216,170 L188,172 Z"
        fill="#ffffff"
        stroke="#08080a"
        strokeWidth="2"
      />
      <ellipse cx="204" cy="162" rx="7" ry="4" fill="#08080a" />
      <ellipse cx="246" cy="162" rx="7" ry="4" fill="#08080a" />

      {/* Signature Crimson Phantom Gloves */}
      <path
        d="M352,436 L388,412 L404,448 L374,478 L348,460 Z"
        fill="#e60012"
        stroke="#ffffff"
        strokeWidth="2.2"
      />
      <path
        d="M104,360 L72,414 L96,432 L126,382 Z"
        fill="#e60012"
        stroke="#ffffff"
        strokeWidth="2.2"
      />
    </svg>
  );
}

export default function PersonaSilhouettes({ activeEra }: { activeEra: EraId }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="pointer-events-none fixed bottom-0 right-2 hidden h-[72vh] max-h-[680px] select-none md:block lg:right-10">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeEra}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 0.42, y: 0, scale: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -14, scale: 0.98 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex h-full items-end justify-end"
          style={{
            WebkitMaskImage: 'linear-gradient(to top, transparent 0%, black 16%, black 100%)',
            maskImage: 'linear-gradient(to top, transparent 0%, black 16%, black 100%)',
          }}
        >
          {activeEra === 'p1' && <P1BoyWithEarring />}
          {activeEra === 'p2' && <P2Tatsuya />}
          {activeEra === 'p3' && <P3Makoto />}
          {activeEra === 'p4' && <P4YuNarukami />}
          {activeEra === 'p5' && <P5Joker />}
        </motion.div>
      </AnimatePresence>

      {/* Subtle Era Protagonist Codename Tag */}
      <span
        className={`absolute bottom-4 right-3 font-mono text-[0.65rem] font-bold uppercase tracking-[0.26em] opacity-55 ${
          activeEra === 'p4' ? 'text-[#0a0a0c]' : 'text-white'
        }`}
      >
        {CODENAMES[activeEra]}
      </span>
    </div>
  );
}
