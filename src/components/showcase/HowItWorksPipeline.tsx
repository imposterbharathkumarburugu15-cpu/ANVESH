import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BellRing, ShieldBan, ShieldCheck, Sparkles } from 'lucide-react';
import { SpotlightCard } from './MotionPrimitives';

const STEPS = [
  {
    num: '01',
    icon: BellRing,
    title: 'Watches Incoming Messages & Calls',
    short: 'Checks texts, links, voice notes, and downloaded APK files automatically.',
    exampleTitle: 'Example: Fake Delivery or Bank SMS',
    exampleBody:
      'You get a message saying "Pay ₹20 for customs or your parcel returns." Most people rush and tap.',
    badge: 'Step 1 · Always Watching',
  },
  {
    num: '02',
    icon: Sparkles,
    title: 'Spots AI Tricks in Milliseconds',
    short: 'Finds hidden fake links, urgent OTP traps, cloned voices, and spyware apps.',
    exampleTitle: 'Example: Hidden Spyware & Cloned Audio',
    exampleBody:
      'ANVESH checks the real destination behind shortened links, checks voice patterns, and inspects APK permissions.',
    badge: 'Step 2 · Instant Check',
  },
  {
    num: '03',
    icon: ShieldBan,
    title: 'Blocks Scams Before You Lose Money',
    short: 'Stops dangerous taps, warns you in simple words, and keeps your OTPs & UPI safe.',
    exampleTitle: 'Result: You Stay Protected',
    exampleBody:
      'Instead of getting tricked, you see a clear warning explaining WHY it is a scam—and your money stays untouched.',
    badge: 'Step 3 · Zero Loss',
  },
];

export function HowItWorksPipeline() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % STEPS.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = STEPS[active];

  return (
    <section className="py-16 px-4 sm:px-6 bg-[#070B08] border-t border-white/10">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
              <span>How ANVESH Works</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              3 simple steps to keep you safe.
            </h2>
          </div>
          <p className="text-xs text-zinc-400">Click any step to preview how it protects you.</p>
        </div>

        {/* 3 Interactive Step Cards with Animated Progress Beam */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {STEPS.map((step, idx) => {
            const isSelected = idx === active;
            const Icon = step.icon;
            return (
              <motion.button
                key={step.num}
                type="button"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.985 }}
                onClick={() => {
                  setActive(idx);
                  setPaused(true);
                }}
                className={`relative text-left rounded-2xl p-5 border transition-colors cursor-pointer overflow-hidden ${
                  isSelected
                    ? 'bg-emerald-500/10 border-emerald-400/60'
                    : 'bg-[#090D0A] border-white/10 hover:border-white/25'
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="how-active-bar"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="absolute top-0 left-0 right-0 h-1 bg-emerald-400"
                  />
                )}

                <div className="flex items-center justify-between mb-3">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                      isSelected
                        ? 'bg-emerald-400 text-[#050705]'
                        : 'bg-white/[0.06] text-emerald-400'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-mono font-semibold text-zinc-400">
                    STEP {step.num}
                  </span>
                </div>

                <h3 className="text-base font-semibold text-white mb-1.5">{step.title}</h3>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{step.short}</p>
              </motion.button>
            );
          })}
        </div>

        {/* Live Plain-English Example Strip */}
        <SpotlightCard>
          <div className="p-5 sm:p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.num}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                    {current.badge}
                  </span>
                  <h4 className="text-base font-semibold text-white">{current.exampleTitle}</h4>
                  <p className="text-sm text-zinc-300">{current.exampleBody}</p>
                </div>
                <div className="shrink-0 text-xs font-medium px-3 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300">
                  Automatic · Zero Tech Skills Needed
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
