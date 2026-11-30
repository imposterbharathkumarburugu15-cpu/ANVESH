import React from 'react';
import { motion } from 'motion/react';
import { EyeOff, Lock, ShieldCheck, ArrowRight } from 'lucide-react';
import { SpotlightCard } from './MotionPrimitives';

const PRIVACY_PILLARS = [
  {
    icon: EyeOff,
    title: 'We Never Read Your Private Data',
    desc: 'Your personal chats, OTPs, bank numbers, and passwords are never read, sold, or stored in plain text.',
  },
  {
    icon: Lock,
    title: 'Encrypted & Masked On Your Phone',
    desc: 'Before our AI checks any threat, ANVESH scrubs and encrypts sensitive personal details right on your device.',
  },
  {
    icon: ShieldCheck,
    title: 'Zero Data Breach Risk',
    desc: 'Because your raw personal data never leaves your phone, there is nothing for hackers to steal. Privacy comes first.',
  },
];

export function PrivacyFirstSection() {
  return (
    <section className="py-16 px-4 sm:px-6 bg-[#070B08] border-t border-white/10">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="max-w-2xl space-y-2.5">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
            <Lock className="w-4 h-4" />
            <span>Privacy Is First · Zero Data Breach</span>
          </div>
          <h2
            className="text-3xl sm:text-4xl font-bold tracking-tight text-white"
            style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
          >
            Our machines never read your private data.
          </h2>
          <p className="text-sm sm:text-base text-zinc-400">
            ANVESH masks and encrypts your personal information on your own phone first—only
            encrypted threat signals are ever analyzed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PRIVACY_PILLARS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
              >
                <SpotlightCard className="h-full">
                  <div className="p-6 space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

        {/* Live Encryption & Masking Visual Strip */}
        <div className="rounded-2xl bg-[#090D0A] border border-emerald-500/25 p-5 flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="w-full lg:w-auto flex-1 rounded-xl bg-black/55 border border-white/10 px-4 py-3 text-xs">
            <div className="text-[10px] uppercase tracking-wider text-zinc-400 mb-1">
              On Your Phone (Private)
            </div>
            <div className="font-mono text-zinc-200">
              &quot;Your OTP is <span className="text-amber-300 font-semibold">482910</span> for A/C{' '}
              <span className="text-amber-300 font-semibold">XXXX-9182</span>&quot;
            </div>
          </div>

          <motion.div
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="flex items-center gap-2 text-emerald-400 text-xs font-semibold shrink-0"
          >
            <Lock className="w-4 h-4" />
            <span>Masked &amp; Encrypted</span>
            <ArrowRight className="w-4 h-4" />
          </motion.div>

          <div className="w-full lg:w-auto flex-1 rounded-xl bg-emerald-500/10 border border-emerald-500/30 px-4 py-3 text-xs">
            <div className="text-[10px] uppercase tracking-wider text-emerald-300 mb-1">
              What Our Model Sees (Encrypted)
            </div>
            <div className="font-mono text-emerald-200">
              &quot;Your OTP is [REDACTED] for A/C [ENCRYPTED_HASH]&quot;
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
