import React from 'react';
import { motion } from 'motion/react';
import { Bot, Globe, Mail, MessageSquare, PhoneOff, QrCode, ShieldAlert, ShieldCheck, Smartphone } from 'lucide-react';
import { SpotlightCard } from './MotionPrimitives';

const PHISHING_TYPES = [
  { icon: Mail, label: 'Email & Gmail Phishing', desc: 'Fake bank, PayPal & boss emails' },
  { icon: MessageSquare, label: 'SMS & WhatsApp Scams', desc: 'Urgent KYC & OTP traps' },
  { icon: QrCode, label: 'QR Code Phishing', desc: 'Fake payment & login QR codes' },
  { icon: PhoneOff, label: 'AI Voice Call Scams', desc: 'Cloned family or bank calls' },
  { icon: Globe, label: 'Fake Websites', desc: 'Look-alike login & payment pages' },
  { icon: Smartphone, label: 'Malicious Apps (.APK)', desc: 'Spyware hidden in downloads' },
];

export function AgiThreatNarrative() {
  return (
    <section className="py-16 px-4 sm:px-6 bg-[#050705] border-t border-white/10">
      <div className="max-w-6xl mx-auto space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl space-y-2.5"
        >
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
            <ShieldAlert className="w-4 h-4" />
            <span>Why ANVESH Matters Now</span>
          </div>
          <h2
            className="text-3xl sm:text-4xl font-bold tracking-tight text-white"
            style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
          >
            Why normal phone protection isn&apos;t enough anymore.
          </h2>
          <p className="text-sm sm:text-base text-zinc-400">
            Scammers use AI tools every day. Here is how ANVESH keeps you one step ahead:
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Card 1: Animated Fake Text */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <SpotlightCard accent="amber" className="h-full">
              <div className="p-6 flex flex-col justify-between h-full space-y-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center">
                      <Bot className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300">
                      AI Scam Texts
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-white">Fake Texts Look 100% Real</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    Old spam had typos. Today AI writes perfect bank &amp; delivery messages to steal
                    your OTPs.
                  </p>
                </div>

                {/* Live Mini Visual */}
                <div className="rounded-xl bg-black/50 border border-white/10 p-3 flex items-center justify-between text-xs">
                  <span className="text-zinc-300 truncate">&quot;Verify KYC now...&quot;</span>
                  <motion.span
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 1.8, repeat: Infinity }}
                    className="shrink-0 px-2 py-0.5 rounded bg-red-500/20 text-red-300 font-semibold text-[10px]"
                  >
                    TRAP
                  </motion.span>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Card 2: Animated AI Voice Waveform */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            <SpotlightCard accent="amber" className="h-full">
              <div className="p-6 flex flex-col justify-between h-full space-y-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center">
                      <PhoneOff className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300">
                      Voice Clones
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-white">Scammers Clone Real Voices</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    AI can copy the voice of your family or bank officer to ask for urgent UPI
                    transfers.
                  </p>
                </div>

                {/* Live Animated Waveform */}
                <div className="rounded-xl bg-black/50 border border-white/10 px-3 py-2.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1 h-5">
                    {[0.4, 0.9, 0.6, 1, 0.5, 0.85, 0.45, 0.95, 0.6, 0.8].map((h, i) => (
                      <motion.span
                        key={i}
                        animate={{ scaleY: [0.35, h, 0.35] }}
                        transition={{
                          duration: 0.9,
                          repeat: Infinity,
                          delay: i * 0.08,
                          ease: 'easeInOut',
                        }}
                        className="w-1 h-full rounded-full bg-amber-400/80 origin-center"
                      />
                    ))}
                  </div>
                  <span className="text-[10px] font-semibold text-amber-300">AI VOICE</span>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Card 3: Instant On-Device Shield */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.16 }}
          >
            <SpotlightCard accent="emerald" className="h-full">
              <div className="p-6 flex flex-col justify-between h-full space-y-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300">
                      ANVESH Shield
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-white">Instant Shield on Your Phone</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    ANVESH spots AI tricks, fake links, and spyware APKs in milliseconds before you
                    ever tap.
                  </p>
                </div>

                {/* Live Shield Pulse */}
                <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 px-3 py-2.5 flex items-center justify-between text-xs">
                  <span className="text-emerald-200 font-medium">Protection Status</span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-300">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    ACTIVE
                  </span>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>

        {/* All Kinds of Phishing Covered */}
        <div className="rounded-2xl bg-[#090D0A] border border-white/10 p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h3 className="text-base sm:text-lg font-bold text-white">
              Stops Every Kind of Phishing — In One App
            </h3>
            <span className="text-xs text-emerald-400 font-medium">
              Email · SMS · WhatsApp · QR · Calls · APKs
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {PHISHING_TYPES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center gap-3 rounded-xl bg-white/[0.03] border border-white/10 px-3.5 py-2.5"
                >
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/15 text-emerald-400 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-white">{item.label}</div>
                    <div className="text-[11px] text-zinc-400">{item.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
