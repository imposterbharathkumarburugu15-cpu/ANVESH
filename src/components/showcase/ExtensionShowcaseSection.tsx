import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import {
  AlertTriangle,
  Check,
  Copy,
  Download,
  FolderArchive,
  FolderOpen,
  Globe,
  Link2Off,
  Lock,
  Pin,
  ShieldCheck,
} from 'lucide-react';
import { MagneticButton, SpotlightCard } from './MotionPrimitives';

const PROTECTION_HIGHLIGHTS = [
  {
    icon: Lock,
    title: 'Blocks fake bank websites',
    desc: 'Spots look-alike banking & payment pages before you type a single password.',
  },
  {
    icon: Link2Off,
    title: 'Stops dangerous links early',
    desc: 'Checks suspicious links before the page even finishes loading.',
  },
  {
    icon: AlertTriangle,
    title: 'Warns on sketchy login & OTP forms',
    desc: 'Alerts you right away if a page tries to steal your one-time codes or logins.',
  },
];

export function ExtensionShowcaseSection({ id = 'chrome-extension' }: { id?: string }) {
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [activeStep, setActiveStep] = useState<number>(1);
  const [devModeOn, setDevModeOn] = useState<boolean>(false);

  const togglePreviewRef = useRef<HTMLDivElement>(null);
  const isToggleInView = useInView(togglePreviewRef, { once: true, margin: '-60px' });

  useEffect(() => {
    if (!isToggleInView) return;
    const timer = window.setTimeout(() => setDevModeOn(true), 450);
    return () => window.clearTimeout(timer);
  }, [isToggleInView]);

  const handleCopyExtensionsUrl = async () => {
    try {
      await navigator.clipboard.writeText('chrome://extensions');
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      setCopiedUrl(false);
    }
  };

  return (
    <section id={id} className="py-16 px-4 sm:px-6 bg-[#050705] border-t border-white/10">
      <div className="max-w-5xl mx-auto">
        <SpotlightCard>
          <div className="p-6 sm:p-10 space-y-10">
            {/* Header & Primary Download CTA */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-3 max-w-xl">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-xs font-semibold text-emerald-300">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>NeuroShield Guard · v1.0.0 · Manifest V3</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.06] border border-white/15 text-xs font-medium text-zinc-200">
                    <Globe className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Chrome · Edge · Brave</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/35 text-xs font-semibold text-amber-300">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>Early Production Stage</span>
                  </span>
                </div>

                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  Protect Your Browser Too
                </h2>
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                  Add <strong className="text-white font-semibold">NeuroShield Guard</strong> to
                  Chrome, Edge, or Brave for real-time protection on your computer. It blocks fake
                  bank websites, stops dangerous links before pages load, and warns you on
                  suspicious login or OTP forms.
                </p>

                <div className="rounded-xl bg-amber-500/10 border border-amber-500/30 px-3.5 py-2.5 text-xs text-amber-200/95 leading-relaxed">
                  <strong className="font-semibold text-amber-300">Note:</strong> This browser
                  extension is currently in the{' '}
                  <strong className="text-white">starting stage of production</strong> (Developer
                  Mode preview) while Chrome Web Store packaging is in progress.
                </div>
              </div>

              <div className="flex flex-col gap-2.5 shrink-0">
                <MagneticButton
                  href="https://github.com/imposterbharathkumarburugu15-cpu/ANVESH/releases"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#050705] font-semibold text-sm shadow-[0_0_28px_rgba(16,185,129,0.35)] transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Chrome Extension (.zip)</span>
                </MagneticButton>
                <p className="text-[11px] text-zinc-400 text-center">
                  Free · Runs locally in your browser · Takes 60 seconds to add
                </p>
              </div>
            </div>

            {/* 3 Plain-English Protection Highlights */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {PROTECTION_HIGHLIGHTS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: idx * 0.08 }}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-4 flex items-start gap-3"
                  >
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                      <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Interactive 4-Step Developer Mode Install Guide */}
            <div className="pt-6 border-t border-white/10 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    How to Add to Chrome / Edge / Brave (Developer Mode)
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
                    Follow these 4 easy steps — no coding or technical skills needed.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                  {[1, 2, 3, 4].map((stepNum) => (
                    <button
                      key={stepNum}
                      type="button"
                      aria-pressed={activeStep === stepNum}
                      onClick={() => setActiveStep(stepNum)}
                      className={`px-2.5 py-1 rounded-full border transition-colors cursor-pointer ${
                        activeStep === stepNum
                          ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300 font-semibold'
                          : 'bg-white/[0.03] border-white/10 text-zinc-400 hover:text-white'
                      }`}
                    >
                      Step {stepNum}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Step 1: Download & Unzip */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35 }}
                  onClick={() => setActiveStep(1)}
                  className={`rounded-xl border p-5 transition-colors cursor-pointer ${
                    activeStep === 1
                      ? 'border-emerald-500/45 bg-emerald-500/[0.06]'
                      : 'border-white/10 bg-black/40 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center justify-center shrink-0">
                      1
                    </div>
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center gap-2">
                        <FolderArchive className="w-4 h-4 text-emerald-400" />
                        <h4 className="text-sm font-semibold text-white">
                          Step 1 · Download &amp; Unzip
                        </h4>
                      </div>
                      <p className="text-xs text-zinc-300 leading-relaxed">
                        Click <strong className="text-white">Download Chrome Extension (.zip)</strong>{' '}
                        above, then unzip it into a normal folder (Windows: right-click the{' '}
                        <code className="px-1.5 py-0.5 rounded bg-white/10 text-emerald-300 font-mono text-[11px]">
                          .zip
                        </code>{' '}
                        file and choose <strong className="text-white">Extract All</strong>; Mac:
                        double-click it).
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Step 2: Open Extensions Page */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: 0.06 }}
                  onClick={() => setActiveStep(2)}
                  className={`rounded-xl border p-5 transition-colors cursor-pointer ${
                    activeStep === 2
                      ? 'border-emerald-500/45 bg-emerald-500/[0.06]'
                      : 'border-white/10 bg-black/40 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center justify-center shrink-0">
                      2
                    </div>
                    <div className="space-y-2.5 flex-1">
                      <div className="flex items-center gap-2">
                        <Globe className="w-4 h-4 text-emerald-400" />
                        <h4 className="text-sm font-semibold text-white">
                          Step 2 · Open Extensions Page
                        </h4>
                      </div>
                      <p className="text-xs text-zinc-300 leading-relaxed">
                        Copy this address and paste it into your browser&apos;s address bar, then
                        press <strong className="text-white">Enter</strong>:
                      </p>

                      <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-black/60 border border-white/10">
                        <code className="font-mono text-xs text-emerald-300 truncate">
                          chrome://extensions
                        </code>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveStep(2);
                            handleCopyExtensionsUrl();
                          }}
                          className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.08] hover:bg-white/[0.15] text-xs font-medium text-white transition-colors cursor-pointer"
                        >
                          {copiedUrl ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                              <span className="text-emerald-300">Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5 text-zinc-300" />
                              <span>Copy chrome://extensions</span>
                            </>
                          )}
                        </button>
                      </div>

                      <p className="text-[11px] text-zinc-400">
                        Using Edge or Brave? Type{' '}
                        <code className="text-zinc-200 font-mono">edge://extensions</code> or{' '}
                        <code className="text-zinc-200 font-mono">brave://extensions</code> instead.
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Step 3: Turn ON Developer Mode (with animated interactive toggle) */}
                <motion.div
                  ref={togglePreviewRef}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: 0.12 }}
                  onClick={() => setActiveStep(3)}
                  className={`rounded-xl border p-5 transition-colors cursor-pointer ${
                    activeStep === 3
                      ? 'border-emerald-500/45 bg-emerald-500/[0.06]'
                      : 'border-white/10 bg-black/40 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center justify-center shrink-0">
                      3
                    </div>
                    <div className="space-y-3 flex-1">
                      <h4 className="text-sm font-semibold text-white">
                        Step 3 · Turn ON Developer Mode
                      </h4>
                      <p className="text-xs text-zinc-300 leading-relaxed">
                        Look at the <strong className="text-white">top-right corner</strong> of the
                        Extensions page and flip <strong className="text-white">Developer mode</strong>{' '}
                        ON (click the preview below to test it):
                      </p>

                      {/* Mini-preview of top-right Developer mode switch */}
                      <div className="rounded-lg border border-white/10 bg-[#050705] px-3.5 py-2.5 flex items-center justify-between gap-3">
                        <span className="text-[11px] font-mono text-zinc-500">
                          Top-right toolbar
                        </span>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={devModeOn}
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveStep(3);
                            setDevModeOn((prev) => !prev);
                          }}
                          className="inline-flex items-center gap-2.5 cursor-pointer group"
                        >
                          <span
                            className={`text-xs font-medium transition-colors ${
                              devModeOn ? 'text-emerald-300' : 'text-zinc-400'
                            }`}
                          >
                            Developer mode
                          </span>
                          <span
                            aria-hidden="true"
                            className={`relative inline-flex h-5 w-9 items-center rounded-full border transition-colors duration-200 ${
                              devModeOn
                                ? 'bg-emerald-500 border-emerald-400 shadow-[0_0_14px_rgba(16,185,129,0.5)]'
                                : 'bg-zinc-800 border-white/15'
                            }`}
                          >
                            <motion.span
                              layout
                              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                              className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow-sm ${
                                devModeOn ? 'translate-x-4' : 'translate-x-0.5'
                              }`}
                            />
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Step 4: Click "Load unpacked" */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: 0.18 }}
                  onClick={() => setActiveStep(4)}
                  className={`rounded-xl border p-5 transition-colors cursor-pointer ${
                    activeStep === 4
                      ? 'border-emerald-500/45 bg-emerald-500/[0.06]'
                      : 'border-white/10 bg-black/40 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center justify-center shrink-0">
                      4
                    </div>
                    <div className="space-y-3 flex-1">
                      <div className="flex items-center gap-2">
                        <FolderOpen className="w-4 h-4 text-emerald-400" />
                        <h4 className="text-sm font-semibold text-white">
                          Step 4 · Click &ldquo;Load unpacked&rdquo;
                        </h4>
                      </div>
                      <p className="text-xs text-zinc-300 leading-relaxed">
                        Click the <strong className="text-white">Load unpacked</strong> button that
                        appears at the top-left, pick the extracted folder from Step 1, then click
                        the puzzle-piece <strong className="text-white">Extensions</strong> icon in
                        your browser bar to pin{' '}
                        <strong className="text-emerald-300">NeuroShield Guard</strong>.
                      </p>

                      <div className="flex flex-wrap items-center gap-2 pt-0.5">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.06] border border-white/15 text-[11px] font-medium text-zinc-200">
                          <FolderOpen className="w-3 h-3 text-emerald-400" />
                          <span>Load unpacked</span>
                        </span>
                        <span className="text-zinc-500 text-xs">→</span>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/15 border border-emerald-500/30 text-[11px] font-medium text-emerald-300">
                          <Pin className="w-3 h-3" />
                          <span>Pin NeuroShield Guard</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
