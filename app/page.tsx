import React, { Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import HomeCommandHero from '@/components/home-command-hero';

export default function Home() {
  const killChainStages = [
    {
      step: '01',
      phase: 'SENSE',
      title: '120 FPS Multi-Spectral Ingestion',
      metric: '4K SAPPHIRE + 3× QUARTZ LIDAR',
      detail:
        'Synchronized optical, LWIR thermal (8–14 μm), solid-state LiDAR, and X-Band SAR sensors penetrate heavy monsoon rain, maritime haze, and camouflage at 120 frames per second.',
      href: '/vanguard',
    },
    {
      step: '02',
      phase: 'FUSE',
      title: 'GPS-Denied Stereo VIO Navigation',
      metric: '0% EXTERNAL CLOUD DEPENDENCY',
      detail:
        'Dual 3.0 mm stereo visual inertial odometry and passive RF direction-finding lock centimeter-level spatial state even under severe 85 dBm EW jamming and GNSS spoofing.',
      href: '/aviars',
    },
    {
      step: '03',
      phase: 'DECIDE',
      title: 'Neuromorphic Edge TPU Classification',
      metric: '< 5 MS INFERENCE // 64 TARGETS',
      detail:
        'A.V.I.A.R.S. runs 100% onboard an 18W air-gapped Edge TPU inside the dorsal monocoque, prioritizing up to 64 simultaneous land, air, and naval tracks in under 5 milliseconds.',
      href: '/aviars',
    },
    {
      step: '04',
      phase: 'INTERDICT',
      title: 'Zero-Drag Ventral Kinetic Takedown',
      metric: '0% DRAG PENALTY // CEP 0.12M',
      detail:
        'From persistent passive ISR overwatch, the flush ventral bay deploys precision AGM-M1 micro-munitions with computed wave-crest and ballistic lead compensation.',
      href: '/singapore',
    },
  ];

  return (
    <div>
      {/* SECTION 1 — Happy New Year 2027 Hero Banner (RSAF F-35B + 2× SA-1 Vanguard over Singapore) */}
      <section
        className="hero-banner relative bg-black flex flex-col justify-between items-center text-center min-h-[calc(100svh-4rem)] sm:min-h-[calc(100svh-5rem)] lg:min-h-[calc(100vh-6rem)] overflow-hidden"
        style={{
          backgroundImage: "url('/images/hero-new-year-2027.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Balanced gradient scrim so the RSAF F-35B, 2× SA-1 Vanguard drones & Marina Bay fireworks shine through */}
        <div className="hero-banner-overlay absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-black/75" />

        {/* Top subtle tactical badge */}
        <div className="relative z-10 pt-6 sm:pt-10 px-4">
          <div className="inline-flex items-center gap-2.5 rounded-full bg-black/55 backdrop-blur-md border border-amber-400/30 px-4 py-1.5">
            <span className="w-2 h-2 rounded-full bg-[#00ff41] animate-pulse shrink-0" />
            <span className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.2em] text-amber-300 font-semibold">
              RSAF F-35B × 2× SA-1 &ldquo;Vanguard&rdquo; // Singapore
            </span>
          </div>
        </div>

        {/* Hero Central Content — Clean Celebratory New Year Overlay (matching Deepavali hero structure) */}
        <div className="hero-banner-content relative z-10 site-container py-8 sm:py-12 flex justify-center text-center">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-7 max-w-4xl mx-auto text-center bg-black/45 backdrop-blur-md px-6 py-6 sm:px-10 sm:py-8 rounded-2xl border border-amber-400/25 shadow-[0_0_60px_rgba(0,0,0,0.65)]">
            <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-2xl bg-amber-500/15 border border-amber-400/40 flex items-center justify-center shrink-0 shadow-[0_0_35px_rgba(251,191,36,0.3)] backdrop-blur-md">
              <svg
                viewBox="0 0 64 64"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-11 h-11 sm:w-14 sm:h-14 md:w-16 md:h-16 drop-shadow-[0_0_12px_rgba(251,191,36,0.75)]"
                aria-hidden="true"
              >
                <path
                  d="M32 6L35.8 24.2L54 28L35.8 31.8L32 50L28.2 31.8L10 28L28.2 24.2L32 6Z"
                  fill="url(#nyStarGold)"
                />
                <path
                  d="M50 10L51.6 16.4L58 18L51.6 19.6L50 26L48.4 19.6L42 18L48.4 16.4L50 10Z"
                  fill="#00ff41"
                />
                <path
                  d="M15 41L16.3 46.2L21.5 47.5L16.3 48.8L15 54L13.7 48.8L8.5 47.5L13.7 46.2L15 41Z"
                  fill="#fde68a"
                />
                <circle cx="48" cy="46" r="2.2" fill="#fbbf24" />
                <circle cx="17" cy="14" r="2" fill="#fbbf24" />
                <defs>
                  <linearGradient id="nyStarGold" x1="32" y1="6" x2="32" y2="50" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#fef08a" />
                    <stop offset="0.5" stopColor="#fbbf24" />
                    <stop offset="1" stopColor="#f59e0b" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <div className="text-center sm:text-left">
              <p className="text-xs sm:text-sm uppercase tracking-[0.25em] sm:tracking-[0.32em] text-amber-400 font-bold mb-1.5 sm:mb-2">
                Welcome 2027 • Sisko Aerospace
              </p>
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.8)]">
                Happy New Year
              </h1>
              <p className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.2em] text-white/80 mt-2">
                Sovereign Skies Ahead // Majulah Singapura
              </p>
            </div>
          </div>
        </div>

        {/* Scroll Chevron - Positioned safely at bottom */}
        <div className="relative z-10 pb-8 sm:pb-12 flex flex-col items-center justify-center text-center mx-auto">
          <p className="text-[11px] sm:text-xs text-white/85 uppercase tracking-[0.25em] font-semibold mb-2.5 sm:mb-3 drop-shadow">
            Scroll for More
          </p>
          <svg
            width="24"
            height="24"
            viewBox="0 0 30 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="mx-auto"
            style={{ animation: 'bounce-chevron 2s infinite' }}
          >
            <path d="M7.35 9L15 16.417L22.65 9L25 11.2834L15 21L5 11.2834L7.35 9Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* SECTION 1B — Live 3D SA-1 Swarm & Kinetic Intercept Command Stage */}
      <Suspense
        fallback={
          <div className="w-full min-h-[calc(100svh-4rem)] sm:min-h-[calc(100svh-5rem)] lg:min-h-[calc(100vh-6rem)] bg-[#05070B] border-b border-white/10" />
        }
      >
        <HomeCommandHero />
      </Suspense>

      {/* SECTION 2 — Statement Block */}
      <section className="statement-block py-20 sm:py-28 lg:py-44 bg-black text-center">
        <div className="site-container">
          <p className="statement-block-label text-[#00ff41] uppercase tracking-[0.25em] text-xs font-semibold mb-4 sm:mb-6">
            Who We Are
          </p>
          <h2 className="statement-block-heading text-white font-bold max-w-4xl mx-auto mb-8 sm:mb-12 text-2xl sm:text-4xl md:text-5xl leading-tight">
            Defining the future of aerial intelligence.
          </h2>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-4 sm:gap-8 md:gap-12 pt-2 sm:pt-4">
            <Link
              href="/about"
              className="text-xs sm:text-sm uppercase tracking-widest text-white/75 hover:text-[#00ff41] transition-colors border-b border-white/20 pb-1.5 hover:border-[#00ff41]"
            >
              About Us
            </Link>
            <Link
              href="/aviars"
              className="text-xs sm:text-sm uppercase tracking-widest text-white/75 hover:text-[#00ff41] transition-colors border-b border-white/20 pb-1.5 hover:border-[#00ff41]"
            >
              About A.V.I.A.R.S
            </Link>
            <Link
              href="/vanguard"
              className="text-xs sm:text-sm uppercase tracking-widest text-white/75 hover:text-[#00ff41] transition-colors border-b border-white/20 pb-1.5 hover:border-[#00ff41]"
            >
              SA-1 &ldquo;Vanguard&rdquo;
            </Link>
            <Link
              href="/why-sisko"
              className="text-xs sm:text-sm uppercase tracking-widest text-white/75 hover:text-[#00ff41] transition-colors border-b border-white/20 pb-1.5 hover:border-[#00ff41]"
            >
              Why Sisko Aerospace?
            </Link>
            <Link
              href="/singapore"
              className="text-xs sm:text-sm uppercase tracking-widest text-white/75 hover:text-[#00ff41] transition-colors border-b border-white/20 pb-1.5 hover:border-[#00ff41]"
            >
              Why AVIARS for Singapore
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 2B — Autonomous Kill-Chain Storytelling Architecture */}
      <section className="py-16 sm:py-24 lg:py-32 bg-[#080A0F] border-t border-white/10">
        <div className="site-container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10 sm:mb-14">
            <div className="max-w-3xl space-y-3">
              <p className="text-[#00ff41] uppercase tracking-[0.25em] text-xs font-semibold font-mono">
                End-to-End Autonomous Kill Chain
              </p>
              <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
                01 Sense → 02 Fuse → 03 Decide → 04 Interdict
              </h2>
            </div>
            <p className="text-xs font-mono uppercase tracking-wider text-white/55">
              CLOSED-LOOP AUTONOMY EXECUTED ONBOARD IN &lt; 5 MS
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 sm:gap-6">
            {killChainStages.map((stage) => (
              <Link
                key={stage.step}
                href={stage.href}
                className="group bg-[#11141C] border border-white/10 hover:border-[#00ff41]/55 rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 shadow-2xl"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded bg-[#00ff41]/15 text-[#00ff41] border border-[#00ff41]/35">
                      {stage.step} // {stage.phase}
                    </span>
                    <span className="text-[10px] font-mono text-white/40 group-hover:text-[#00ff41] transition-colors">
                      LIVE TELEMETRY →
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-[#00ff41] transition-colors">
                    {stage.title}
                  </h3>
                  <p className="text-[11px] font-mono text-sky-400 uppercase tracking-wider mb-3">
                    {stage.metric}
                  </p>
                  <p className="text-xs sm:text-sm text-white/65 leading-relaxed">
                    {stage.detail}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 — Feature Carousel (5 horizontal cards) */}
      <section className="py-20 sm:py-28 lg:py-36 bg-[#141414] overflow-hidden border-y border-white/10">
        <div className="site-container mb-8 sm:mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-[#00ff41] uppercase tracking-[0.25em] text-xs font-semibold mb-2 sm:mb-3">
              Capabilities &amp; Platforms
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
              Mission Focus Areas
            </h2>
          </div>
          <p className="text-xs font-mono uppercase tracking-widest text-white/45 lg:hidden">
            Swipe to explore →
          </p>
        </div>
        <div className="flex overflow-x-auto gap-5 sm:gap-7 lg:gap-10 px-5 sm:px-8 lg:px-10 pb-4 snap-x snap-mandatory hide-scrollbar">
          {[
            { category: 'Tactical Stealth Micro-UAV', title: 'SA-1 "Vanguard"', image: '/images/card-drone-future.jpg', href: '/vanguard' },
            { category: 'AVIARS Platform', title: 'AI-Powered Detection', image: '/images/card-ai-detection.jpg', href: '/aviars' },
            { category: 'Edge Computing', title: 'Real-Time Sensor Fusion', image: '/images/card-sensor-fusion.jpg', href: '/aviars' },
            { category: 'Regional Defense', title: "Singapore's Next-Gen Defense", image: '/images/card-singapore-defense.jpg', href: '/singapore' },
            { category: 'Mission Solutions', title: 'Why Sisko Aerospace?', image: '/images/card-why-sisko.jpg', href: '/why-sisko' },
          ].map((card, i) => (
            <Link
              key={i}
              href={card.href}
              className="flex-none w-[82vw] max-w-[330px] sm:w-[350px] sm:max-w-none lg:w-[calc(33.333%-1.75rem)] lg:min-w-[360px] h-[350px] sm:h-[420px] relative rounded-xl overflow-hidden block snap-start border border-white/10 group hover:border-[#00ff41]/50 transition-all duration-300 shadow-2xl"
            >
              <Image
                src={card.image}
                alt={card.title}
                fill
                sizes="(max-width: 640px) 85vw, (max-width: 1024px) 50vw, 33vw"
                style={{ objectFit: 'cover' }}
                className="transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 z-[1]"
                style={{
                  background:
                    'linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 60%, transparent 100%)',
                }}
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 lg:p-10 z-[2]">
                <p className="text-[#00ff41] text-xs sm:text-sm uppercase tracking-[0.15em] font-semibold mb-2">
                  {card.category}
                </p>
                <h3 className="text-white text-xl sm:text-2xl font-bold mb-4 leading-snug">
                  {card.title}
                </h3>
                <span className="text-white/85 text-xs uppercase tracking-[0.1em] inline-flex items-center gap-2 font-semibold">
                  Learn More
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 15 23"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M8.99388 11.6127L0.48224 20.1243L3.24954 22.8916L11.7612 14.38L14.3801 11.761L11.6129 8.99371L2.61914 0L0.00017293 2.61897L8.99388 11.6127Z"
                      fill="#00ff41"
                    />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 4 — CTA Banner */}
      <section className="py-20 sm:py-28 lg:py-44 bg-[#0a0a0a] text-center">
        <div className="site-container">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white mb-8 sm:mb-12 max-w-3xl mx-auto leading-tight">
            Ready to deploy next-generation aerial intelligence?
          </h2>
          <div className="flex flex-col sm:flex-row justify-center items-stretch sm:items-center gap-4 sm:gap-6 pt-2 sm:pt-4 max-w-md sm:max-w-none mx-auto">
            <Link
              href="/aviars"
              className="w-full sm:w-auto text-center bg-[#00ff41] text-black px-8 sm:px-10 py-4 font-bold uppercase tracking-widest text-xs rounded hover:bg-white transition-all shadow-lg hover:shadow-[0_0_24px_rgba(0,255,65,0.4)]"
            >
              Platform Telemetry
            </Link>
            <a
              href="mailto:sisko@duck.com?subject=Procurement%20Inquiry"
              className="w-full sm:w-auto text-center border border-white/40 text-white px-8 sm:px-10 py-4 font-bold uppercase tracking-widest text-xs rounded hover:bg-white hover:text-black transition-all"
            >
              Procurement Inquiry
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
