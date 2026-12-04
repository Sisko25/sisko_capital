'use client';

import React, { useState } from 'react';
import { openProcurementModal } from '@/components/procurement-modal';

type EnvCondition = 'nominal' | 'monsoon' | 'ew-jamming';

interface EnvTelemetrySpec {
  label: string;
  badge: string;
  siskoLatencyMs: number;
  legacyLatencyMs: number;
  siskoLatencyLabel: string;
  legacyLatencyLabel: string;
  siskoNavPct: number;
  legacyNavPct: number;
  siskoSensorPct: number;
  legacySensorPct: number;
  siskoUplinkStatus: string;
  legacyUplinkStatus: string;
  summary: string;
}

const ENV_PROFILES: Record<EnvCondition, EnvTelemetrySpec> = {
  nominal: {
    label: 'Nominal Airspace',
    badge: 'CLEAR LOS // LOW CLUTTER',
    siskoLatencyMs: 4.1,
    legacyLatencyMs: 185,
    siskoLatencyLabel: '4.1 ms (Onboard Edge TPU)',
    legacyLatencyLabel: '185 ms (Ground C2 / Cloud Hop)',
    siskoNavPct: 100,
    legacyNavPct: 98,
    siskoSensorPct: 100,
    legacySensorPct: 92,
    siskoUplinkStatus: 'AES-256 FHSS LOCKED (100%)',
    legacyUplinkStatus: 'STANDARD Ku/C-BAND LINK',
    summary:
      'Even in permissive environments, onboard neuromorphic Edge TPU execution removes cloud/ground round-trip lag by over 40×.',
  },
  monsoon: {
    label: 'Heavy Monsoon + Haze',
    badge: 'ZERO-VISIBILITY CLUTTER',
    siskoLatencyMs: 4.3,
    legacyLatencyMs: 290,
    siskoLatencyLabel: '4.3 ms (120 FPS SAR + LWIR)',
    legacyLatencyLabel: '290 ms (EO Washout / Re-lock)',
    siskoNavPct: 99,
    legacyNavPct: 68,
    siskoSensorPct: 100,
    legacySensorPct: 34,
    siskoUplinkStatus: '3× QUARTZ LIDAR + SAR CLEAR',
    legacyUplinkStatus: 'EO GIMBAL OCCLUDED BY RAIN',
    summary:
      'Tropical downpours and transboundary haze blind optical-only legacy drones. A.V.I.A.R.S. fuses LWIR thermal and X-Band SAR at 120 FPS for uninterrupted target tracking.',
  },
  'ew-jamming': {
    label: '85 dBm EW Jam + GPS Spoof',
    badge: 'CONTESTED SPECTRUM // ZERO GNSS',
    siskoLatencyMs: 4.2,
    legacyLatencyMs: 999,
    siskoLatencyLabel: '4.2 ms (100% Air-Gapped)',
    legacyLatencyLabel: '450+ ms → LINK LOST / ABORT',
    siskoNavPct: 100,
    legacyNavPct: 12,
    siskoSensorPct: 99,
    legacySensorPct: 18,
    siskoUplinkStatus: 'STEREO VIO + HOME-ON-JAM',
    legacyUplinkStatus: 'CRITICAL: GPS SPOOFED / C2 SEVERED',
    summary:
      'Under severe electronic warfare and GNSS spoofing, human-in-the-loop cloud UAVs lose link and abort. SA-1 transitions seamlessly to Dual 3.0 mm Stereo VIO + Home-On-Jam targeting.',
  },
};

export default function SiskoAdvantageSimulator() {
  const [env, setEnv] = useState<EnvCondition>('ew-jamming');
  const [fleetSize, setFleetSize] = useState<number>(60);

  const profile = ENV_PROFILES[env];
  const simultaneousLocks = fleetSize * 64;
  const perimeterCoverageKm2 = Math.round(fleetSize * 28.5);
  const swarmSalvoWaves = Math.max(1, Math.round(fleetSize / 6));

  return (
    <section className="py-16 sm:py-24 lg:py-32 bg-[#07090D] border-t border-white/10">
      <div className="site-container">
        <div className="max-w-3xl mb-10 sm:mb-14 space-y-3">
          <p className="text-[#00ff41] font-mono uppercase tracking-[0.25em] text-xs font-semibold">
            Interactive Sovereign Advantage Lab
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
            Contested Spectrum Stress-Test &amp; Asymmetric Force Multiplier
          </h2>
          <p className="text-white/65 text-sm sm:text-base leading-relaxed">
            Simulate hostile electronic warfare and regional swarm scaling in real time to benchmark
            A.V.I.A.R.S. onboard autonomy against legacy foreign prime platforms.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
          {/* LEFT PANEL — Live GPS-Denied & EW Jamming Stress-Test */}
          <div className="bg-[#11141C] border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#00ff41] font-bold">
                  01 // EW &amp; GPS-DENIED STRESS-TEST
                </span>
                <span className="text-[10px] font-mono uppercase tracking-wider text-sky-400 bg-sky-400/10 border border-sky-400/25 rounded px-2.5 py-1">
                  {profile.badge}
                </span>
              </div>

              {/* Environment Switcher Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-6">
                {(Object.keys(ENV_PROFILES) as EnvCondition[]).map((key) => {
                  const isActive = env === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setEnv(key)}
                      className={`rounded-xl px-3 py-2.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-wider border transition-all text-center ${
                        isActive
                          ? key === 'ew-jamming'
                            ? 'bg-red-500/20 border-red-500/70 text-red-300 font-bold shadow-[0_0_16px_rgba(239,68,68,0.25)]'
                            : 'bg-[#00ff41]/20 border-[#00ff41]/70 text-[#00ff41] font-bold'
                          : 'bg-white/[0.03] border-white/10 text-white/60 hover:text-white'
                      }`}
                    >
                      {ENV_PROFILES[key].label}
                    </button>
                  );
                })}
              </div>

              {/* Live Telemetry Comparison Bars */}
              <div className="space-y-5">
                {/* Latency Metric */}
                <div className="bg-black/45 border border-white/10 rounded-xl p-4 space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-white/60 uppercase">AI Decision Latency</span>
                    <span className="text-[#00ff41] font-bold">{profile.siskoLatencyLabel}</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full bg-[#00ff41] transition-all duration-500 rounded-full"
                      style={{ width: `${Math.min(100, profile.siskoLatencyMs * 3)}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-mono pt-1">
                    <span className="text-white/40">Legacy Cloud UAV:</span>
                    <span className="text-red-400 font-semibold">{profile.legacyLatencyLabel}</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full bg-red-500/80 transition-all duration-500 rounded-full"
                      style={{
                        width: `${Math.min(100, (profile.legacyLatencyMs / 500) * 100)}%`,
                      }}
                    />
                  </div>
                </div>

                {/* GPS-Denied Nav Precision & Sensor Clarity */}
                <div className="grid sm:grid-cols-2 gap-3.5">
                  <div className="bg-black/45 border border-white/10 rounded-xl p-4 space-y-2">
                    <p className="text-[10px] font-mono uppercase tracking-wider text-white/50">
                      Spatial Nav Precision
                    </p>
                    <div className="flex items-baseline justify-between">
                      <span className="text-xl font-bold font-mono text-[#00ff41]">
                        {profile.siskoNavPct}%
                      </span>
                      <span className="text-xs font-mono text-red-400">
                        Legacy: {profile.legacyNavPct}%
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full bg-[#00ff41] transition-all duration-500"
                        style={{ width: `${profile.siskoNavPct}%` }}
                      />
                    </div>
                  </div>

                  <div className="bg-black/45 border border-white/10 rounded-xl p-4 space-y-2">
                    <p className="text-[10px] font-mono uppercase tracking-wider text-white/50">
                      Sensor-Fusion Clarity
                    </p>
                    <div className="flex items-baseline justify-between">
                      <span className="text-xl font-bold font-mono text-[#00ff41]">
                        {profile.siskoSensorPct}%
                      </span>
                      <span className="text-xs font-mono text-red-400">
                        Legacy: {profile.legacySensorPct}%
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full bg-sky-400 transition-all duration-500"
                        style={{ width: `${profile.siskoSensorPct}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-[11px] font-mono">
                  <span className="text-[#00ff41] font-bold">● SISKO: {profile.siskoUplinkStatus}</span>
                  <span className="text-red-400/90">✕ LEGACY: {profile.legacyUplinkStatus}</span>
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-white/65 leading-relaxed mt-5 pt-4 border-t border-white/10">
              {profile.summary}
            </p>
          </div>

          {/* RIGHT PANEL — Asymmetric Swarm Force-Multiplier Calculator */}
          <div className="bg-[#11141C] border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex items-center justify-between gap-2 mb-5">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#00ff41] font-bold">
                  02 // ASYMMETRIC SWARM FORCE MULTIPLIER
                </span>
                <span className="text-[10px] font-mono text-white/55">INTERACTIVE MODEL</span>
              </div>

              <div className="bg-black/45 border border-[#00ff41]/30 rounded-xl p-5 mb-6">
                <div className="flex items-baseline justify-between gap-4 mb-3">
                  <label
                    htmlFor="sa1-swarm-slider"
                    className="text-xs font-mono uppercase tracking-wider text-white/75"
                  >
                    Deployed SA-1 &ldquo;Vanguard&rdquo; Fleet
                  </label>
                  <span className="text-2xl sm:text-3xl font-black font-mono text-[#00ff41]">
                    {fleetSize} <span className="text-xs text-white/70 font-normal">UNITS</span>
                  </span>
                </div>
                <input
                  id="sa1-swarm-slider"
                  type="range"
                  min={10}
                  max={200}
                  step={5}
                  value={fleetSize}
                  onChange={(e) => setFleetSize(Number(e.target.value))}
                  className="w-full accent-[#00ff41] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-mono text-white/40 mt-1.5">
                  <span>10 UNITS (COASTAL CELL)</span>
                  <span>100 UNITS (SQUADRON)</span>
                  <span>200 UNITS (SOVEREIGN DOME)</span>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 mb-5">
                <div className="bg-black/45 border border-white/10 rounded-xl p-4">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-white/50 mb-1">
                    Simultaneous Neural Locks
                  </p>
                  <p className="text-2xl sm:text-3xl font-black font-mono text-white">
                    {simultaneousLocks.toLocaleString()}
                  </p>
                  <p className="text-[11px] font-mono text-sky-400 mt-1">
                    64 targets tracked per airframe
                  </p>
                </div>

                <div className="bg-black/45 border border-white/10 rounded-xl p-4">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-white/50 mb-1">
                    Coastal Mesh Coverage
                  </p>
                  <p className="text-2xl sm:text-3xl font-black font-mono text-[#00ff41]">
                    {perimeterCoverageKm2.toLocaleString()}{' '}
                    <span className="text-xs font-normal text-white/70">km²</span>
                  </p>
                  <p className="text-[11px] font-mono text-white/55 mt-1">
                    Multi-layered overlapping overwatch
                  </p>
                </div>

                <div className="bg-black/45 border border-white/10 rounded-xl p-4">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-white/50 mb-1">
                    Coordinated 6-Ship Waves
                  </p>
                  <p className="text-2xl sm:text-3xl font-black font-mono text-amber-400">
                    {swarmSalvoWaves} WAVES
                  </p>
                  <p className="text-[11px] font-mono text-white/55 mt-1">
                    Autonomous pincer saturation capability
                  </p>
                </div>

                <div className="bg-black/45 border border-white/10 rounded-xl p-4">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-white/50 mb-1">
                    Software OTA Cadence
                  </p>
                  <p className="text-2xl sm:text-3xl font-black font-mono text-white">
                    WEEKLY
                  </p>
                  <p className="text-[11px] font-mono text-[#00ff41] mt-1">
                    vs. 18–36 mo legacy prime cycle
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-white/10">
              <p className="text-xs text-white/65 leading-relaxed">
                Deploy autonomous AI swarms at a fraction of legacy manned platform capital costs.
              </p>
              <button
                type="button"
                onClick={() =>
                  openProcurementModal(`Fleet & Investor Briefing (${fleetSize}× SA-1 Units)`)
                }
                className="shrink-0 rounded-xl bg-[#00ff41] text-black px-5 py-3 text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider hover:bg-white transition-colors"
              >
                Request Fleet Modeling
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
