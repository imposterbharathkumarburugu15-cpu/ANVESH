import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CheckCircle2, RefreshCw, ShieldAlert, ThumbsDown, ThumbsUp } from 'lucide-react';
import { SpotlightCard } from './MotionPrimitives';

type FeedbackChoice = 'scam' | 'safe';

export function FeedbackEvolutionSection() {
  const [choice, setChoice] = useState<FeedbackChoice>('scam');

  return (
    <section className="py-16 px-4 sm:px-6 bg-[#050705] border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        <SpotlightCard>
          <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                <RefreshCw className="w-4 h-4" />
                <span>Self-Upgrading Intelligence</span>
              </div>

              <h2
                className="text-3xl sm:text-4xl font-bold tracking-tight text-white"
                style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
              >
                Our model upgrades from every mistake.
              </h2>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                Your feedback is the most important part of ANVESH. Whenever you mark a false alarm
                as <strong className="text-white">Safe</strong> or report a missed{' '}
                <strong className="text-white">Scam</strong>, our model learns from that feedback
                and upgrades its accuracy—while keeping your personal data encrypted and private.
              </p>

              <div className="flex flex-wrap gap-2.5 pt-1 text-xs text-zinc-300">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  Learns from false alarms
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/10">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  Catches brand-new AI scams faster
                </span>
              </div>
            </div>

            {/* Right Interactive Feedback Simulator */}
            <div className="lg:col-span-6 rounded-2xl bg-black/55 border border-white/12 p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-zinc-200">Try the Feedback Loop</span>
                <span className="text-[11px] text-emerald-400 font-medium">
                  1-Tap Model Calibration
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setChoice('scam')}
                  className={`flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    choice === 'scam'
                      ? 'bg-amber-500/20 border-amber-400/60 text-amber-200'
                      : 'bg-white/[0.04] border-white/10 text-zinc-300 hover:border-white/25'
                  }`}
                >
                  <ThumbsDown className="w-3.5 h-3.5" />
                  <span>Report Missed Scam</span>
                </button>

                <button
                  type="button"
                  onClick={() => setChoice('safe')}
                  className={`flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    choice === 'safe'
                      ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-200'
                      : 'bg-white/[0.04] border-white/10 text-zinc-300 hover:border-white/25'
                  }`}
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>Mark False Alarm Safe</span>
                </button>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={choice}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-3"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                      <ShieldAlert className="w-4 h-4 text-emerald-400" />
                      {choice === 'scam'
                        ? 'You flagged a new AI phishing trick'
                        : 'You marked a real bank alert as Safe'}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-[11px] text-zinc-300">
                    <span className="px-2.5 py-1 rounded-md bg-black/50 border border-white/10">
                      Feedback Encrypted
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="px-2.5 py-1 rounded-md bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-semibold">
                      {choice === 'scam'
                        ? 'Model Upgraded · New Scam Blocked'
                        : 'Model Calibrated · Fewer False Alerts'}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
