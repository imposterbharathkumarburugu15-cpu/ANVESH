import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { AlertOctagon, MoveHorizontal, ShieldCheck } from 'lucide-react';

export function BeforeAfterSlider() {
  const [split, setSplit] = useState(50);
  const trackRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.max(8, Math.min(92, pct)));
  };

  return (
    <section className="py-16 px-4 sm:px-6 bg-[#070B08] border-t border-white/10">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              See The Difference Instantly
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Drag to compare: Without ANVESH vs. With ANVESH
            </h2>
          </div>
          <span className="text-xs text-zinc-400">Drag the handle left or right</span>
        </div>

        <div
          ref={trackRef}
          onPointerMove={(e) => {
            if (e.buttons === 1) updateFromClientX(e.clientX);
          }}
          onPointerDown={(e) => updateFromClientX(e.clientX)}
          className="relative h-[300px] sm:h-[260px] rounded-3xl border border-white/15 overflow-hidden select-none cursor-ew-resize bg-[#060907]"
        >
          {/* RIGHT LAYER: WITH ANVESH (SAFE) */}
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/60 via-[#07110B] to-[#050705] p-6 sm:p-10 flex flex-col justify-between">
            <div className="flex justify-end">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-xs font-semibold text-emerald-300">
                <ShieldCheck className="w-4 h-4" />
                With ANVESH v1.0
              </span>
            </div>

            <div className="ml-auto max-w-md text-right space-y-2.5">
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Scams Blocked Before You Tap
              </h3>
              <div className="space-y-1.5 text-xs sm:text-sm text-emerald-200/90">
                <p>✓ Fake bank links stopped automatically</p>
                <p>✓ AI cloned voice calls flagged instantly</p>
                <p>✓ Dangerous APK installs blocked · ₹0 lost</p>
              </div>
            </div>
          </div>

          {/* LEFT LAYER: WITHOUT ANVESH (DANGER) */}
          <div
            style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
            className="absolute inset-0 bg-gradient-to-br from-red-950/75 via-[#18080A] to-[#090505] p-6 sm:p-10 flex flex-col justify-between"
          >
            <div className="flex justify-start">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/20 border border-red-400/40 text-xs font-semibold text-red-300">
                <AlertOctagon className="w-4 h-4" />
                Without ANVESH
              </span>
            </div>

            <div className="max-w-md space-y-2.5">
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Exposed to AI Scams 24/7
              </h3>
              <div className="space-y-1.5 text-xs sm:text-sm text-red-200/90">
                <p>✕ Fake "Bank KYC" SMS steals your OTP</p>
                <p>✕ AI voice clone tricks you into UPI transfer</p>
                <p>✕ Telegram APK silently reads your bank texts</p>
              </div>
            </div>
          </div>

          {/* DRAG HANDLE */}
          <motion.div
            style={{ left: `${split}%` }}
            className="absolute top-0 bottom-0 w-0.5 bg-white/80 z-20 -translate-x-1/2 pointer-events-none"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-[#050705] shadow-[0_0_25px_rgba(255,255,255,0.5)] flex items-center justify-center">
              <MoveHorizontal className="w-5 h-5" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
