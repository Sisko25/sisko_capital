import Image from 'next/image'
import Link from 'next/link'

export default function AboutPage() {
  return (
    <>
      {/* Hero Banner */}
      <section
        className="relative bg-black min-h-[380px] sm:min-h-[480px] lg:min-h-[560px]"
        style={{
          backgroundImage: "url('/images/about-hero.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-black/60 to-black/30" />
        <div className="relative z-10 site-container flex flex-col justify-end min-h-[380px] sm:min-h-[480px] lg:min-h-[560px] pb-10 sm:pb-14 lg:pb-18 pt-16">
          <p className="text-[#00ff41] uppercase tracking-[0.25em] text-xs font-semibold mb-4 sm:mb-6">Who We Are</p>
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white leading-[1.2] max-w-3xl tracking-tight">
            Pioneering the future of autonomous aerial intelligence.
          </h1>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-16 sm:py-24 lg:py-36 bg-[#0a0a0a]">
        <div className="site-container">
          <div className="grid md:grid-cols-2 gap-10 sm:gap-12 lg:gap-16 items-start">
            {/* Our Mission */}
            <div className="space-y-4 sm:space-y-6">
              <p className="text-[#00ff41] uppercase tracking-[0.2em] text-xs font-semibold">Our Mission</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-white leading-snug tracking-tight">
                Protecting Singapore through innovation.
              </h2>
              <p className="text-white/70 text-sm sm:text-base leading-relaxed pt-1">
                Sisko Aerospace LLP is a Singapore-based defense technology company dedicated to
                developing advanced AI-powered detection and reconnaissance systems. Founded with the
                vision of strengthening Singapore&apos;s national defense capabilities, we combine
                cutting-edge artificial intelligence with autonomous aerial platforms to deliver
                next-generation surveillance and threat detection solutions.
              </p>
            </div>

            {/* Our Vision */}
            <div className="space-y-4 sm:space-y-6">
              <p className="text-[#00ff41] uppercase tracking-[0.2em] text-xs font-semibold">Our Vision</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-white leading-snug tracking-tight">
                A smarter, safer nation.
              </h2>
              <p className="text-white/70 text-sm sm:text-base leading-relaxed pt-1">
                We envision a future where autonomous AI systems work alongside Singapore&apos;s
                armed forces to provide real-time situational awareness across land, sea, and air.
                Our flagship platform, A.V.I.A.R.S, represents a paradigm shift in how nations
                approach reconnaissance — moving from reactive surveillance to predictive,
                AI-driven intelligence that anticipates threats before they materialize.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Subtle Divider */}
      <div className="site-container">
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      {/* Core Values */}
      <section className="py-16 sm:py-24 lg:py-36 bg-[#0a0a0a]">
        <div className="site-container">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 lg:mb-20 space-y-3 sm:space-y-4">
            <p className="text-[#00ff41] uppercase tracking-[0.2em] text-xs font-semibold">Core Values</p>
            <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">What drives us forward.</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
            {[
              {
                number: '01',
                title: 'Innovation First',
                description:
                  'We push the boundaries of what AI can achieve in defense applications. Every system we build is designed to outperform legacy solutions by orders of magnitude.',
              },
              {
                number: '02',
                title: 'National Security',
                description:
                  "Singapore's safety is our north star. We develop technology specifically optimized for the unique geographic and strategic challenges our nation faces.",
              },
              {
                number: '03',
                title: 'Operational Excellence',
                description:
                  'From edge computing to real-time sensor fusion, every component of our systems is engineered for reliability under the most demanding operational conditions.',
              },
            ].map((value) => (
              <div
                key={value.number}
                className="bg-[#141414] border border-white/10 p-6 sm:p-10 lg:p-12 rounded-xl hover:border-[#00ff41]/40 transition-all duration-300 group"
              >
                <span className="text-3xl sm:text-4xl font-mono font-bold text-[#00ff41]/40 group-hover:text-[#00ff41] transition-colors duration-300">
                  {value.number}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-white mt-3 sm:mt-4 mb-4 sm:mb-5">{value.title}</h3>
                <p className="text-white/65 text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vertical Integration Architecture & Execution Roadmap */}
      <section className="py-16 sm:py-24 lg:py-32 bg-[#07090D] border-t border-white/10">
        <div className="site-container space-y-16 sm:space-y-20">
          {/* Vertical Integration Stack */}
          <div>
            <div className="max-w-3xl mb-10 sm:mb-12 space-y-3">
              <p className="text-[#00ff41] font-mono uppercase tracking-[0.22em] text-xs font-semibold">
                Full-Stack Defense Architecture
              </p>
              <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
                Three vertically integrated layers—zero foreign dependencies.
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
              {[
                {
                  layer: 'LAYER 01 // SOFTWARE CORE',
                  title: 'A.V.I.A.R.S. Neural Autonomy Engine',
                  metric: '< 5 ms Edge TPU | 120 FPS Fusion',
                  description:
                    'Proprietary sovereign vision, SAR/LWIR sensor fusion, GPS-denied stereo VIO, and autonomous kinetic terminal guidance executing completely air-gapped onboard.',
                  href: '/aviars',
                },
                {
                  layer: 'LAYER 02 // AIRFRAME',
                  title: 'SA-1 "Vanguard" Stealth Micro-UAV',
                  metric: '160 × 180 × 42 mm | 2-Manifold B-Rep',
                  description:
                    'Low-observable serrated ducted quad-rotor carbon monocoque engineered for whisper-quiet urban flight and zero-drag internal kinetic payload deployment.',
                  href: '/vanguard',
                },
                {
                  layer: 'LAYER 03 // INFRASTRUCTURE',
                  title: 'Coastal Autonomous Drone Hives',
                  metric: '7 Island Nodes | 360° Strait Dome',
                  description:
                    'Weather-sealed coastal launch hives and SAF airbase squadrons around Singapore delivering instantaneous pincer scrambles across land, air, and strait.',
                  href: '/singapore',
                },
              ].map((stack) => (
                <Link
                  key={stack.layer}
                  href={stack.href}
                  className="group bg-[#11141C] border border-white/10 hover:border-[#00ff41]/50 rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 shadow-2xl"
                >
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#00ff41] font-bold block mb-3">
                      {stack.layer}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-[#00ff41] transition-colors">
                      {stack.title}
                    </h3>
                    <p className="text-xs font-mono text-sky-400 mb-3">{stack.metric}</p>
                    <p className="text-xs sm:text-sm text-white/65 leading-relaxed">
                      {stack.description}
                    </p>
                  </div>
                  <span className="mt-5 pt-4 border-t border-white/10 text-[10px] font-mono uppercase tracking-wider text-white/55 group-hover:text-[#00ff41] transition-colors">
                    Inspect Layer Telemetry →
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Investor Execution Roadmap */}
          <div>
            <div className="max-w-3xl mb-10 sm:mb-12 space-y-3">
              <p className="text-[#00ff41] font-mono uppercase tracking-[0.22em] text-xs font-semibold">
                Execution Roadmap
              </p>
              <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
                From sovereign R&amp;D foundation to island-wide autonomous readiness.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {[
                {
                  phase: 'PHASE 01 // Q1 2026',
                  status: 'COMPLETED',
                  title: 'Sovereign Foundation & A.V.I.A.R.S. Core',
                  detail:
                    'Incorporated in Singapore with 100% air-gapped neural TPU vision pipelines, multi-spectral fusion stack, and quantum-safe AES-256 FHSS encryption.',
                },
                {
                  phase: 'PHASE 02 // Q2–Q3 2026',
                  status: 'VERIFIED',
                  title: 'SA-1 Watertight CAD & Airframe Digital Twin',
                  detail:
                    'Completed 2-manifold ISO-10303-21 STEP & glTF engineering verification across 7 structural assemblies including serrated acoustic ducts and flush ventral bay.',
                },
                {
                  phase: 'PHASE 03 // Q4 2026',
                  status: 'ACTIVE FLIGHT TEST',
                  title: 'GPS-Denied VIO & Multi-Drone Swarm Trials',
                  detail:
                    'Live field validation of 3-ship V-formation cooperative tracking, 64-target simultaneous classification, and simulated littoral interdiction vectors.',
                },
                {
                  phase: 'PHASE 04 // 2027+',
                  status: 'DEPLOYMENT HORIZON',
                  title: 'Sovereign Coastal Hive Perimeter Integration',
                  detail:
                    'Scalable production of automated coastal hive nodes shielding maritime choke points, critical petrochemical complexes, and contested urban airspace.',
                },
              ].map((m) => (
                <div
                  key={m.phase}
                  className="bg-[#11141C] border border-white/10 rounded-xl p-5 sm:p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[10px] font-mono text-white/50">{m.phase}</span>
                      <span
                        className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded ${
                          m.status === 'COMPLETED' || m.status === 'VERIFIED'
                            ? 'bg-[#00ff41]/15 text-[#00ff41] border border-[#00ff41]/30'
                            : m.status === 'ACTIVE FLIGHT TEST'
                            ? 'bg-sky-400/15 text-sky-300 border border-sky-400/30'
                            : 'bg-white/5 text-white/60 border border-white/15'
                        }`}
                      >
                        {m.status}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-white mb-2">{m.title}</h3>
                    <p className="text-xs sm:text-sm text-white/65 leading-relaxed">{m.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 sm:py-24 lg:py-32 bg-[#141414] border-y border-white/10">
        <div className="site-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 md:gap-10 text-center">
            {[
              { stat: '2026', label: 'Founded' },
              { stat: 'SG', label: 'Headquarters' },
              { stat: 'AVIARS', label: 'Flagship Platform' },
              { stat: '24/7', label: 'Operational Readiness' },
            ].map((item) => (
              <div key={item.label} className="space-y-1.5 p-3 sm:p-0">
                <p className="text-2xl sm:text-4xl font-extrabold text-[#00ff41] font-mono tracking-tight">{item.stat}</p>
                <p className="text-[11px] sm:text-xs uppercase tracking-widest text-white/50 font-medium">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 lg:py-36 bg-[#0a0a0a] text-center">
        <div className="site-container space-y-5 sm:space-y-6">
          <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
            Explore our flagship platform.
          </h2>
          <p className="text-white/60 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Learn how A.V.I.A.R.S is redefining autonomous aerial reconnaissance with real-time
            AI-powered detection, sensor fusion, and edge computing.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-stretch sm:items-center gap-4 sm:gap-6 pt-4 sm:pt-6 max-w-md sm:max-w-none mx-auto">
            <Link
              href="/aviars"
              className="w-full sm:w-auto text-center bg-[#00ff41] text-black px-8 sm:px-10 py-4 font-bold uppercase tracking-wider text-xs rounded hover:bg-white transition-colors"
            >
              About AVIARS
            </Link>
            <Link
              href="/why-sisko"
              className="w-full sm:w-auto text-center border border-white/30 text-white px-8 sm:px-10 py-4 font-bold uppercase tracking-wider text-xs rounded hover:bg-white hover:text-black transition-colors"
            >
              Why Sisko Aerospace?
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
