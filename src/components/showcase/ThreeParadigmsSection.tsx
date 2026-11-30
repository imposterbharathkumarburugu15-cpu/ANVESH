import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Compass, Dna, Radar, ShieldCheck, Zap } from 'lucide-react';
import { SpotlightCard } from './MotionPrimitives';

const PARADIGMS = [
  {
    id: 'deception',
    num: '01',
    title: 'Active Deception & Trap Canaries',
    plainSubtitle: 'Catches scammers red-handed using smart fake bait',
    icon: Radar,
    description:
      'Instead of waiting for an attack, ANVESH places smart fake bait ("canary traps"). The moment a scammer or spyware touches it, ANVESH catches them and shuts them down.',
    visualLeft: 'Scammer touches fake Canary Trap',
    visualRight: 'Trap Triggered · Attacker Blocked',
    badge: 'Paradigm 1 · Active Defense',
  },
  {
    id: 'intent',
    num: '02',
    title: 'Safe Intent Verification',
    plainSubtitle: 'Checks if a link really matches the brand it claims',
    icon: Compass,
    description:
      'If a text says "Your Bank" or "Amazon" but the link secretly goes to a scammer server, ANVESH spots the lie immediately and gives you the real official website.',
    visualLeft: 'fake-bank-verify.link (Impostor)',
    visualRight: 'Safe Redirect -> officialbank.com',
    badge: 'Paradigm 2 · Link Truth Check',
  },
  {
    id: 'dna',
    num: '03',
    title: 'Adversarial DNA Fingerprinting',
    plainSubtitle: 'Stops AI scams even when reworded 1,000 times',
    icon: Dna,
    description:
      'AI bots rewrite scam messages endlessly to dodge normal filters. ANVESH reads the hidden "DNA" pattern behind the scam, so changing the words never fools your phone.',
    visualLeft: '3 Different AI Scam Rewrites',
    visualRight: 'Same Scam DNA Matched -> Blocked',
    badge: 'Paradigm 3 · Pattern DNA',
  },
];

export function ThreeParadigmsSection() {
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = window.setInterval(() => {
      setSelected((prev) => (prev + 1) % PARADIGMS.length);
    }, 4200);
    return () => window.clearInterval(t);
  }, [paused]);

  const active = PARADIGMS[selected];
  const ActiveIcon = active.icon;

  return (
    <section className="py-16 px-4 sm:px-6 bg-[#050705] border-t border-white/10">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
            <ShieldCheck className="w-4 h-4" />
            <span>Our 3 Core Paradigms</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Three smart layers protecting your phone.
          </h2>
          <p className="text-sm sm:text-base text-zinc-400">
            Click any layer below to see how ANVESH catches AI scams in real time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Interactive Selector Stack */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {PARADIGMS.map((p, idx) => {
              const Icon = p.icon;
              const isSelected = idx === selected;
              return (
                <motion.button
                  key={p.id}
                  type="button"
                  whileTap={{ scale: 0.985 }}
                  onClick={() => {
                    setSelected(idx);
                    setPaused(true);
                  }}
                  className={`relative text-left rounded-2xl p-4 border transition-colors cursor-pointer overflow-hidden ${
                    isSelected
                      ? 'bg-emerald-500/10 border-emerald-400/60'
                      : 'bg-[#090D0A] border-white/10 hover:border-white/25'
                  }`}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="paradigm-active-strip"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-400"
                    />
                  )}
                  <div className="flex items-center gap-3.5 pl-1">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-emerald-400 text-[#050705]'
                          : 'bg-white/[0.06] text-emerald-400'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[11px] font-mono text-emerald-400 font-semibold">
                        PARADIGM {p.num}
                      </div>
                      <div className="text-sm sm:text-base font-semibold text-white">{p.title}</div>
                      <div className="text-xs text-zinc-400">{p.plainSubtitle}</div>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Right: Live Animated Paradigm Stage */}
          <div className="lg:col-span-7">
            <SpotlightCard className="h-full">
              <div className="p-6 sm:p-8 h-full flex flex-col justify-between space-y-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300">
                        {active.badge}
                      </span>
                      <ActiveIcon className="w-6 h-6 text-emerald-400" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-2xl font-bold text-white">{active.title}</h3>
                      <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                        {active.description}
                      </p>
                    </div>

                    {/* Animated Action Flow Visual */}
                    <div className="rounded-2xl bg-black/50 border border-white/10 p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
                      <div className="px-3.5 py-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs font-medium text-amber-300 text-center sm:text-left">
                        {active.visualLeft}
                      </div>

                      <motion.div
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                        className="flex items-center gap-1 text-emerald-400"
                      >
                        <Zap className="w-4 h-4" />
                        <ArrowRight className="w-4 h-4" />
                      </motion.div>

                      <div className="px-3.5 py-2 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-xs font-semibold text-emerald-300 text-center sm:text-right">
                        {active.visualRight}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
