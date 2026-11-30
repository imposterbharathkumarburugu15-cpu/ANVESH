import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Activity,
  Check,
  Copy,
  Download,
  ExternalLink,
  Github,
  KeyRound,
  ShieldCheck,
  Smartphone,
  UserPlus,
  Users,
} from 'lucide-react';
import { MagneticButton, SpotlightCard } from './MotionPrimitives';
import type { ReleaseStats } from './useReleaseStats';

const GITHUB_RELEASES_URL =
  'https://github.com/imposterbharathkumarburugu15-cpu/ANVESH/releases';

interface ApkSetupStep {
  num: number;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  short: string;
  detailTitle: string;
  detailBody: string;
  tip?: string;
}

const APK_SETUP_STEPS: ApkSetupStep[] = [
  {
    num: 1,
    icon: Smartphone,
    title: 'Download & Install APK',
    short: 'Tap the APK file & allow "Install unknown apps" when Android asks.',
    detailTitle: 'Install ANVESH v1.0 on Android',
    detailBody:
      'Download the signed APK above, open it from your Downloads notification, and tap "Allow from this source" if Android prompts you.',
    tip: '100% signed release · Zero ads or trackers',
  },
  {
    num: 2,
    icon: UserPlus,
    title: 'Create Your ANVESH Account',
    short: 'Use Google Sign-In—or create an ANVESH account if Google is unavailable.',
    detailTitle: 'Sign In or Create a Free Account',
    detailBody:
      'Open the ANVESH app and tap "Continue with Google". If Google Sign-In is not possible on your phone, simply tap "Create ANVESH Account" with your email & password.',
    tip: 'Works with Google OR standard ANVESH email account',
  },
  {
    num: 3,
    icon: KeyRound,
    title: 'Give All Protection Permissions',
    short: 'Allow Notifications, SMS/Call Screening & Display Over Apps.',
    detailTitle: 'Turn On Required Permissions',
    detailBody:
      'Tap "Allow" for Notifications, SMS & Call Screening, and Overlay Access. ANVESH needs these permissions so it can inspect incoming scam texts, AI voice calls, and fake links.',
    tip: 'All scanning stays private on your phone',
  },
  {
    num: 4,
    icon: Activity,
    title: 'Monitoring Starts 24/7',
    short: 'Tap "Activate Shield"—live scam & phishing protection begins immediately.',
    detailTitle: 'Real-Time Monitoring Is Live!',
    detailBody:
      'Once permissions are granted, ANVESH automatically starts monitoring incoming messages, links, calls, and downloaded APKs in the background.',
    tip: 'You are protected automatically · ₹0 lost',
  },
];

export function ApkDownloadSection({
  id = 'apk-download',
  stats,
  onTrackDownload,
}: {
  id?: string;
  stats: ReleaseStats;
  onTrackDownload: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const [activeStep, setActiveStep] = useState<number>(1);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(GITHUB_RELEASES_URL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const currentStep = APK_SETUP_STEPS.find((s) => s.num === activeStep) || APK_SETUP_STEPS[0];
  const CurrentIcon = currentStep.icon;

  return (
    <section id={id} className="py-16 px-4 sm:px-6 bg-[#050705] border-t border-white/10">
      <div className="max-w-5xl mx-auto">
        <SpotlightCard>
          <div className="p-6 sm:p-10 space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-3 max-w-xl">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-xs font-semibold text-emerald-300">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>ANVESH {stats.latestTag} · Ready for Android</span>
                  </span>

                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.06] border border-white/15 text-xs font-medium text-white">
                    <Users className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="font-mono font-bold text-emerald-300">
                      {stats.totalDownloads.toLocaleString()}
                    </span>
                    <span className="text-zinc-300">Total Downloads</span>
                  </span>
                </div>

                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  Download ANVESH v1.0 APK
                </h2>
                <p className="text-sm sm:text-base text-zinc-300">
                  Get the official v1.0 Android release directly from GitHub Releases or use the
                  instant APK download mirror below.
                </p>

                <div className="flex flex-wrap gap-2 pt-1 text-xs text-zinc-300">
                  <span className="px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/10">
                    GitHub Downloads: {stats.githubDownloads.toLocaleString()}
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/10">
                    Direct Mirror: {stats.directDownloads.toLocaleString()}
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/10">
                    {stats.apkSizeMb} MB Signed APK
                  </span>
                </div>
              </div>

              {/* Download CTAs */}
              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                <div onClick={onTrackDownload}>
                  <MagneticButton
                    href={GITHUB_RELEASES_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#050705] font-semibold text-sm shadow-[0_0_28px_rgba(16,185,129,0.35)] transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>Download on GitHub Releases</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </MagneticButton>
                </div>

                <div onClick={onTrackDownload}>
                  <MagneticButton
                    href="/app-release.apk"
                    download="anvesh-v1.0-release.apk"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] text-white font-medium text-sm transition-colors"
                  >
                    <Download className="w-4 h-4 text-emerald-400" />
                    <span>Direct APK Download ({stats.apkSizeMb} MB)</span>
                  </MagneticButton>
                </div>
              </div>
            </div>

            {/* Copyable GitHub Releases Bar */}
            <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-black/50 border border-white/10 text-xs">
              <span className="font-mono text-zinc-400 truncate">{GITHUB_RELEASES_URL}</span>
              <button
                type="button"
                onClick={handleCopy}
                className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-zinc-200 transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-300">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>
            </div>

            {/* Interactive 4-Step APK Setup & Permissions Guide */}
            <div className="pt-4 border-t border-white/10 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-lg font-bold text-white">
                    How to Set Up the APK on Your Phone
                  </h3>
                  <p className="text-xs text-zinc-400">
                    Click any step below to see what to do after downloading.
                  </p>
                </div>
                <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 self-start sm:self-auto">
                  4 Quick Steps · ~1 Minute
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                {/* Step Selector Cards */}
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {APK_SETUP_STEPS.map((step) => {
                    const isSelected = activeStep === step.num;
                    const Icon = step.icon;
                    return (
                      <motion.button
                        key={step.num}
                        type="button"
                        aria-pressed={isSelected}
                        whileTap={{ scale: 0.985 }}
                        onClick={() => setActiveStep(step.num)}
                        className={`relative text-left rounded-2xl p-4 border transition-colors cursor-pointer overflow-hidden ${
                          isSelected
                            ? 'bg-emerald-500/12 border-emerald-400/60'
                            : 'bg-black/40 border-white/10 hover:border-white/25'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div
                            className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                              isSelected
                                ? 'bg-emerald-400 text-[#050705]'
                                : 'bg-white/[0.06] text-emerald-400'
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                          <span className="text-[11px] font-mono font-semibold text-zinc-400">
                            STEP 0{step.num}
                          </span>
                        </div>
                        <h4 className="text-sm font-semibold text-white">{step.title}</h4>
                        <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{step.short}</p>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Live Interactive Step Preview */}
                <div className="lg:col-span-5 rounded-2xl bg-black/55 border border-white/12 p-5 flex flex-col justify-between">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentStep.num}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-500/35 text-emerald-300 flex items-center justify-center">
                          <CurrentIcon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-[10px] font-mono uppercase tracking-wider text-emerald-400">
                            Step 0{currentStep.num} Guide
                          </div>
                          <h4 className="text-sm font-bold text-white">{currentStep.detailTitle}</h4>
                        </div>
                      </div>

                      <p className="text-xs sm:text-[13px] text-zinc-300 leading-relaxed">
                        {currentStep.detailBody}
                      </p>

                      {/* Contextual Mini Visual for Steps 2, 3, 4 */}
                      {currentStep.num === 2 && (
                        <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3 space-y-2 text-[11px]">
                          <div className="px-3 py-1.5 rounded-lg bg-white text-[#050705] font-semibold text-center">
                            Continue with Google
                          </div>
                          <div className="px-3 py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-semibold text-center">
                            Or Create ANVESH Account (Email)
                          </div>
                        </div>
                      )}

                      {currentStep.num === 3 && (
                        <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3 space-y-1.5 text-[11px]">
                          {['Notifications Access', 'SMS & Call Screening', 'Overlay Shield'].map(
                            (perm) => (
                              <div key={perm} className="flex items-center justify-between text-zinc-200">
                                <span>{perm}</span>
                                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold text-[10px]">
                                  ALLOWED ✓
                                </span>
                              </div>
                            )
                          )}
                        </div>
                      )}

                      {currentStep.num === 4 && (
                        <div className="rounded-xl bg-emerald-500/15 border border-emerald-400/40 p-3 flex items-center justify-between text-xs">
                          <span className="font-semibold text-white">24/7 Shield Monitoring</span>
                          <span className="inline-flex items-center gap-1.5 text-emerald-300 font-bold">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                            LIVE
                          </span>
                        </div>
                      )}

                      {currentStep.tip && (
                        <div className="pt-2 border-t border-white/10 text-[11px] text-emerald-300 font-medium">
                          ✓ {currentStep.tip}
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
