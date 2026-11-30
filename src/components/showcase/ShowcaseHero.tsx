import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import {
  ArrowDown,
  BatteryCharging,
  CheckCircle2,
  Download,
  MailWarning,
  MessageSquareWarning,
  PhoneCall,
  PhoneIncoming,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
  Wifi,
} from 'lucide-react';
import { MagneticButton, NeuralCanvas } from './MotionPrimitives';

interface ShowcaseHeroProps {
  totalDownloads: number;
  onScrollToDownload: () => void;
  onScrollToHowItWorks: () => void;
}

type DemoPhase = 'incoming' | 'scanning' | 'blocked';

interface ScamScenario {
  id: 'email' | 'sms' | 'voice' | 'apk';
  tabLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  appTitle: string;
  sender: string;
  preview: string;
  dangerNote: string;
  blockedHeadline: string;
  blockedDetail: string;
}

const SCENARIOS: ScamScenario[] = [
  {
    id: 'email',
    tabLabel: 'Email Phishing',
    icon: MailWarning,
    appTitle: 'Gmail',
    sender: 'security@paypa1-support.com',
    preview: 'Urgent: Unusual sign-in detected. Verify your password now or your account closes today.',
    dangerNote: 'Fake look-alike sender + phishing login',
    blockedHeadline: 'Email Phishing Blocked',
    blockedDetail: 'Fake sender & look-alike login page stopped before you clicked.',
  },
  {
    id: 'sms',
    tabLabel: 'SMS & WhatsApp',
    icon: MessageSquareWarning,
    appTitle: 'Messages',
    sender: 'HDFC-ALERT',
    preview: 'Your account will be blocked in 10 mins! Tap bit.ly/kyc-now & share OTP 4829.',
    dangerNote: 'Fake bank link + OTP trap',
    blockedHeadline: 'Scam Link & OTP Blocked',
    blockedDetail: 'ANVESH stopped the fake website before it could open. ₹0 lost.',
  },
  {
    id: 'voice',
    tabLabel: 'AI Voice Call',
    icon: PhoneIncoming,
    appTitle: 'Incoming Call',
    sender: 'Unknown (+91 98••• 412)',
    preview: '"Mom, I lost my wallet! Send ₹15,000 to this UPI ID right now!"',
    dangerNote: 'AI-cloned voice detected',
    blockedHeadline: 'Fake AI Voice Call Flagged',
    blockedDetail: 'Synthetic voice patterns caught in real time. Payment halted.',
  },
  {
    id: 'apk',
    tabLabel: 'Fake App (.APK)',
    icon: Smartphone,
    appTitle: 'Package Installer',
    sender: 'Free_Reward_v2.apk',
    preview: 'This app requests permission to read all your SMS, OTPs & bank notifications.',
    dangerNote: 'Hidden banking spyware',
    blockedHeadline: 'Dangerous App Blocked',
    blockedDetail: 'Spyware caught inside the APK file. Installation stopped.',
  },
];

export function ShowcaseHero({
  totalDownloads,
  onScrollToDownload,
  onScrollToHowItWorks,
}: ShowcaseHeroProps) {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [phase, setPhase] = useState<DemoPhase>('incoming');
  const [cycleKey, setCycleKey] = useState(0);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-180, 180], [7, -7]), { stiffness: 180, damping: 22 });
  const rotateY = useSpring(useTransform(mouseX, [-180, 180], [-9, 9]), { stiffness: 180, damping: 22 });

  const scenario = SCENARIOS[scenarioIdx];

  useEffect(() => {
    setPhase('incoming');
    const scanTimer = window.setTimeout(() => setPhase('scanning'), 1200);
    const blockTimer = window.setTimeout(() => setPhase('blocked'), 2400);
    const nextTimer = window.setTimeout(() => {
      setScenarioIdx((prev) => (prev + 1) % SCENARIOS.length);
    }, 6200);

    return () => {
      window.clearTimeout(scanTimer);
      window.clearTimeout(blockTimer);
      window.clearTimeout(nextTimer);
    };
  }, [scenarioIdx, cycleKey]);

  const Icon = scenario.icon;

  return (
    <section className="relative min-h-[88vh] flex items-center overflow-hidden bg-[#050705] py-10 lg:py-16 px-4 sm:px-6">
      <NeuralCanvas className="absolute inset-0 opacity-75" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_68%_45%,rgba(16,185,129,0.14),transparent_48%),radial-gradient(circle_at_center,transparent_0%,rgba(5,7,5,0.94)_84%)]" />

      <div className="relative z-10 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: End-User Value Proposition */}
        <div className="lg:col-span-6 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="flex flex-wrap items-center gap-2.5"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/12 border border-emerald-500/30 text-xs font-semibold text-emerald-300">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>ANVESH v1.0 · Superintelligence Era Defense</span>
            </span>

            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/10 text-xs font-medium text-zinc-200">
              <Users className="w-3.5 h-3.5 text-emerald-400" />
              <span className="font-mono font-bold text-white">{totalDownloads.toLocaleString()}</span>
              <span className="text-zinc-400">Downloads</span>
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight leading-[1.06] text-white"
            style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
          >
            Outsmart Superintelligence.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-emerald-400 to-teal-300">
              Before It Outsmarts You.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-xl"
          >
            ANVESH guards your Android and browser in real time—stopping email phishing, fake
            SMS and WhatsApp links, cloned voice calls, QR traps, and rogue APKs before a single
            tap costs you.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="flex flex-wrap items-center gap-4 pt-1"
          >
            <MagneticButton
              onClick={onScrollToDownload}
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-[#050705] font-bold text-sm shadow-[0_0_36px_rgba(16,185,129,0.45)] transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download v1.0 APK (Free)</span>
            </MagneticButton>

            <button
              type="button"
              onClick={onScrollToHowItWorks}
              className="inline-flex items-center gap-2 px-5 py-4 rounded-2xl border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] text-sm font-medium text-zinc-200 transition-colors cursor-pointer"
            >
              <span>See How It Works</span>
              <ArrowDown className="w-4 h-4 text-emerald-400" />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-zinc-400 pt-1"
          >
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              Works Offline on Android
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              Zero Ads · Zero Tracking
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              28.86 MB Signed APK
            </span>
          </motion.div>
        </div>

        {/* Right: Realistic Flagship Android Phone Frame */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            mouseX.set(e.clientX - (rect.left + rect.width / 2));
            mouseY.set(e.clientY - (rect.top + rect.height / 2));
          }}
          onMouseLeave={() => {
            mouseX.set(0);
            mouseY.set(0);
          }}
          style={{ perspective: 1100 }}
          className="lg:col-span-6 flex flex-col items-center relative"
        >
          {/* Ambient Animated Emerald Aura */}
          <motion.div
            animate={{ scale: [1, 1.08, 1], opacity: [0.25, 0.42, 0.25] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-emerald-500/25 blur-3xl"
          />

          {/* Interactive Scenario Pills */}
          <div className="relative z-10 flex flex-wrap justify-center gap-2 mb-4">
            {SCENARIOS.map((item, idx) => {
              const active = idx === scenarioIdx;
              const ItemIcon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setScenarioIdx(idx);
                    setCycleKey((k) => k + 1);
                  }}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                    active ? 'text-[#050705] font-semibold' : 'text-zinc-300 hover:text-white bg-white/[0.06] border border-white/10'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="hero-scenario-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-emerald-400"
                    />
                  )}
                  <ItemIcon className="relative z-10 w-3.5 h-3.5" />
                  <span className="relative z-10">{item.tabLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Realistic Android Device */}
          <motion.div
            style={{ rotateX, rotateY }}
            className="relative z-10 w-full max-w-[345px] rounded-[42px] border-[3px] border-zinc-700/80 bg-gradient-to-b from-zinc-900 to-[#060907] p-2.5 shadow-[0_32px_95px_rgba(0,0,0,0.92)] will-change-transform"
          >
            {/* Inner Screen */}
            <div className="relative rounded-[32px] bg-[#070B08] border border-white/10 p-4 min-h-[385px] flex flex-col justify-between overflow-hidden">
              {/* Realistic Android Status Bar */}
              <div className="flex items-center justify-between text-[11px] text-zinc-300 px-1">
                <span className="font-semibold">22:38</span>
                <div className="w-16 h-3.5 rounded-full bg-black border border-white/10" />
                <div className="flex items-center gap-1.5 text-zinc-300">
                  <Wifi className="w-3 h-3" />
                  <BatteryCharging className="w-3.5 h-3.5 text-emerald-400" />
                </div>
              </div>

              {/* App Header Bar inside Phone */}
              <div className="mt-3 flex items-center justify-between px-3 py-2 rounded-xl bg-white/[0.04] border border-white/10">
                <span className="text-xs font-semibold text-white">{scenario.appTitle}</span>
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  ANVESH ON
                </span>
              </div>

              {/* Sweeping Laser Scan Beam */}
              <AnimatePresence>
                {phase === 'scanning' && (
                  <motion.div
                    initial={{ top: '12%', opacity: 0 }}
                    animate={{ top: '92%', opacity: [0, 1, 1, 0] }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.05, ease: 'easeInOut' }}
                    className="pointer-events-none absolute left-0 right-0 h-14 z-20 bg-gradient-to-b from-transparent via-emerald-400/35 to-transparent border-b-2 border-emerald-400"
                  />
                )}
              </AnimatePresence>

              {/* Dynamic Screen Content */}
              <div className="my-auto py-3">
                <AnimatePresence mode="wait">
                  {phase !== 'blocked' ? (
                    <motion.div
                      key={`${scenario.id}-msg`}
                      initial={{ opacity: 0, y: 14, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.94 }}
                      transition={{ duration: 0.28 }}
                      className={`rounded-2xl border p-4 space-y-3 ${
                        phase === 'scanning'
                          ? 'border-amber-400/70 bg-amber-500/10'
                          : 'border-white/15 bg-white/[0.05]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs font-semibold text-white">
                          <div className="w-7 h-7 rounded-full bg-amber-500/20 text-amber-300 flex items-center justify-center">
                            <Icon className="w-3.5 h-3.5" />
                          </div>
                          <span>{scenario.sender}</span>
                        </div>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-semibold">
                          {phase === 'scanning' ? 'Checking...' : 'Just now'}
                        </span>
                      </div>

                      <div className="rounded-xl bg-black/45 p-3 text-xs sm:text-[13px] text-zinc-200 leading-relaxed border border-white/5">
                        {scenario.preview}
                      </div>

                      {scenario.id === 'voice' && (
                        <div className="flex items-center justify-center gap-3 pt-1">
                          <span className="px-3 py-1 rounded-full bg-red-500/20 text-red-300 text-[11px] font-medium inline-flex items-center gap-1">
                            <PhoneCall className="w-3 h-3" /> Suspected AI Voice
                          </span>
                        </div>
                      )}

                      <div className="flex items-center gap-1.5 text-[11px] text-amber-300 font-medium">
                        <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                        <span>{scenario.dangerNote}</span>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={`${scenario.id}-blocked`}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                      className="rounded-2xl border border-emerald-400/60 bg-gradient-to-b from-emerald-500/20 to-emerald-950/30 p-5 text-center space-y-2.5 shadow-[0_0_30px_rgba(16,185,129,0.2)]"
                    >
                      <motion.div
                        initial={{ scale: 0.4, rotate: -15 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 380, damping: 16 }}
                        className="w-14 h-14 rounded-2xl bg-emerald-500/25 border border-emerald-400/50 flex items-center justify-center mx-auto"
                      >
                        <ShieldCheck className="w-8 h-8 text-emerald-300" />
                      </motion.div>
                      <div className="text-[11px] font-bold uppercase tracking-widest text-emerald-300">
                        Threat Blocked
                      </div>
                      <h3 className="text-base font-bold text-white">
                        {scenario.blockedHeadline}
                      </h3>
                      <p className="text-xs text-zinc-200 leading-relaxed">
                        {scenario.blockedDetail}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Bottom Interactive Replay Bar */}
              <div className="flex items-center justify-between pt-2.5 border-t border-white/10 text-[11px]">
                <button
                  type="button"
                  onClick={() => setCycleKey((k) => k + 1)}
                  className="text-zinc-300 hover:text-emerald-300 font-medium transition-colors cursor-pointer"
                >
                  ↻ Replay Scam Test
                </button>
                <span className="text-emerald-400 font-semibold">
                  {phase === 'incoming' && '1. Scam Arrives'}
                  {phase === 'scanning' && '2. Scanning...'}
                  {phase === 'blocked' && '3. Protected!'}
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
