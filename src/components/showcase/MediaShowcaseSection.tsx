import React from 'react';
import { motion } from 'motion/react';
import { Eye, Lock, Shield } from 'lucide-react';
import { SpotlightCard } from './MotionPrimitives';

const MEDIA_ITEMS = [
  {
    src: '/media/anvesh-agi-shield.jpg',
    alt: 'ANVESH AGI-Era Cyber Defense Shield',
    badge: 'AGI & Superintelligence Defense',
    icon: Shield,
    title: 'Deflects Autonomous AI Attacks',
    caption:
      'Stops AI-crafted phishing emails, fake bank links, cloned voice calls, and rotating mirror sites like MovieRulz before they reach you.',
  },
  {
    src: '/media/anvesh-privacy-vault.jpg',
    alt: 'ANVESH On-Device Privacy Vault',
    badge: 'Privacy Is First',
    icon: Lock,
    title: 'Encrypted On Your Device First',
    caption:
      'Your OTPs, passwords, and personal messages are masked and encrypted locally—our machines never read your private data.',
  },
];

export function MediaShowcaseSection() {
  return (
    <section className="py-16 px-4 sm:px-6 bg-[#070B08] border-t border-white/10">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
            <Eye className="w-4 h-4" />
            <span>Inside ANVESH v1.0</span>
          </div>
          <h2
            className="text-3xl sm:text-4xl font-bold tracking-tight text-white"
            style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
          >
            Built to stop superintelligent threats—and keep your privacy locked.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MEDIA_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.src}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
              >
                <SpotlightCard className="h-full">
                  <div className="flex flex-col h-full">
                    <div className="relative aspect-video w-full overflow-hidden border-b border-white/10 bg-black">
                      <img
                        src={item.src}
                        alt={item.alt}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#050705]/85 border border-emerald-500/35 text-[11px] font-semibold text-emerald-300 backdrop-blur-md">
                        <Icon className="w-3.5 h-3.5" />
                        <span>{item.badge}</span>
                      </span>
                    </div>
                    <div className="p-6 space-y-2">
                      <h3 className="text-lg font-bold text-white">{item.title}</h3>
                      <p className="text-sm text-zinc-400 leading-relaxed">{item.caption}</p>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
