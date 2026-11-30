import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Download, Github, Shield, Users } from 'lucide-react';
import { ShowcaseHero } from '../components/showcase/ShowcaseHero';
import { BeforeAfterSlider } from '../components/showcase/BeforeAfterSlider';
import { AgiThreatNarrative } from '../components/showcase/AgiThreatNarrative';
import { ThreeParadigmsSection } from '../components/showcase/ThreeParadigmsSection';
import { MediaShowcaseSection } from '../components/showcase/MediaShowcaseSection';
import { HowItWorksPipeline } from '../components/showcase/HowItWorksPipeline';
import { FeedbackEvolutionSection } from '../components/showcase/FeedbackEvolutionSection';
import { PrivacyFirstSection } from '../components/showcase/PrivacyFirstSection';
import { ApkDownloadSection } from '../components/showcase/ApkDownloadSection';
import { ExtensionShowcaseSection } from '../components/showcase/ExtensionShowcaseSection';
import { MagneticButton } from '../components/showcase/MotionPrimitives';
import { useReleaseStats } from '../components/showcase/useReleaseStats';

const GITHUB_RELEASES_URL =
  'https://github.com/imposterbharathkumarburugu15-cpu/ANVESH/releases';

export function AnveshV1ShowcasePage() {
  const { stats, trackDownload } = useReleaseStats();

  const threatRef = useRef<HTMLDivElement>(null);
  const paradigmsRef = useRef<HTMLDivElement>(null);
  const howItWorksRef = useRef<HTMLDivElement>(null);
  const downloadRef = useRef<HTMLDivElement>(null);
  const extensionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const [showFloatingCta, setShowFloatingCta] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowFloatingCta(window.scrollY > 480);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (ref: React.RefObject<HTMLDivElement | null>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div
      className="min-h-screen w-full bg-[#050705] text-white selection:bg-emerald-500/30 selection:text-emerald-200 overflow-x-hidden"
      style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
    >
      {/* Top 60fps Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-500 via-emerald-300 to-emerald-500 origin-left z-50"
      />

      {/* Sleek Floating Glass Pill Navbar */}
      <div className="sticky top-3 z-40 px-4 sm:px-6 pointer-events-none">
        <header className="pointer-events-auto max-w-6xl mx-auto rounded-2xl border border-white/15 bg-[#080E0A]/85 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.6)] px-4 sm:px-5 h-14 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2.5 text-left group cursor-pointer"
          >
            <img
              src="/brand/anvesh_icon.png"
              alt="ANVESH"
              className="w-7 h-7 rounded-lg object-contain"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <span className="font-bold tracking-tight text-white">ANVESH</span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              {stats.latestTag}
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-1 bg-white/[0.04] border border-white/10 rounded-full p-1 text-xs font-medium text-zinc-300">
            <button
              type="button"
              onClick={() => scrollTo(threatRef)}
              className="px-3 py-1.5 rounded-full hover:bg-white/[0.08] hover:text-white transition-colors cursor-pointer"
            >
              Why AI Scams
            </button>
            <button
              type="button"
              onClick={() => scrollTo(paradigmsRef)}
              className="px-3 py-1.5 rounded-full hover:bg-white/[0.08] hover:text-white transition-colors cursor-pointer"
            >
              3 Paradigms
            </button>
            <button
              type="button"
              onClick={() => scrollTo(howItWorksRef)}
              className="px-3 py-1.5 rounded-full hover:bg-white/[0.08] hover:text-white transition-colors cursor-pointer"
            >
              How It Works
            </button>
            <button
              type="button"
              onClick={() => scrollTo(extensionRef)}
              className="px-3 py-1.5 rounded-full hover:bg-white/[0.08] hover:text-white transition-colors cursor-pointer"
            >
              Browser Extension
            </button>
          </nav>

          <div className="flex items-center gap-2.5">
            <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/10 text-xs text-zinc-300">
              <Users className="w-3.5 h-3.5 text-emerald-400" />
              <span className="font-mono font-semibold text-white">
                {stats.totalDownloads.toLocaleString()}
              </span>
            </div>

            <MagneticButton
              onClick={() => scrollTo(downloadRef)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-500 hover:bg-emerald-400 text-[#050705] transition-colors shadow-[0_0_20px_rgba(16,185,129,0.3)] cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Get v1 APK</span>
            </MagneticButton>
          </div>
        </header>
      </div>

      {/* Main Content Flow */}
      <main>
        <ShowcaseHero
          totalDownloads={stats.totalDownloads}
          onScrollToDownload={() => scrollTo(downloadRef)}
          onScrollToHowItWorks={() => scrollTo(howItWorksRef)}
        />

        <BeforeAfterSlider />

        <div ref={threatRef} className="scroll-mt-20">
          <AgiThreatNarrative />
        </div>

        <div ref={paradigmsRef} className="scroll-mt-20">
          <ThreeParadigmsSection />
        </div>

        <MediaShowcaseSection />

        <div ref={howItWorksRef} className="scroll-mt-20">
          <HowItWorksPipeline />
        </div>

        <FeedbackEvolutionSection />

        <PrivacyFirstSection />

        <div ref={downloadRef} className="scroll-mt-20">
          <ApkDownloadSection
            id="apk-download"
            stats={stats}
            onTrackDownload={trackDownload}
          />
        </div>

        <div ref={extensionRef} className="scroll-mt-20">
          <ExtensionShowcaseSection id="chrome-extension" />
        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-white/10 bg-[#050705] py-8 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-400">
          <div className="flex items-center gap-2 text-zinc-300 font-medium">
            <Shield className="w-4 h-4 text-emerald-400" />
            <span>ANVESH v1.0 · AI-Era Scam &amp; Phishing Shield for Android</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={GITHUB_RELEASES_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={trackDownload}
              className="inline-flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>GitHub Releases</span>
            </a>
            <a
              href="/app-release.apk"
              download="anvesh-v1.0-release.apk"
              onClick={trackDownload}
              className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Direct APK ({stats.apkSizeMb} MB)</span>
            </a>
          </div>
        </div>
      </footer>

      {/* Floating Quick-Download Pill when scrolled */}
      <AnimatePresence>
        {showFloatingCta && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            className="fixed bottom-5 right-5 z-50"
          >
            <MagneticButton
              onClick={() => scrollTo(downloadRef)}
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-[#050705] font-bold text-xs shadow-[0_12px_35px_rgba(16,185,129,0.45)] border border-emerald-300/40 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download v1.0 APK</span>
            </MagneticButton>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default AnveshV1ShowcasePage;
