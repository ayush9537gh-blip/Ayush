import { useState } from 'react';

export function renderPhysicsChemDiagram(key?: string): React.ReactNode | null {
  switch (key) {
    /* Physics */
    case 'si-errors':
      return <SiErrorsDiagram />;
    case 'newton-collisions':
      return <NewtonCollisionsDiagram />;
    case 'kepler-gravitation':
      return <KeplerGravitationDiagram />;
    case 'thermal-phase':
      return <ThermalPhaseDiagram />;
    case 'sound-doppler':
      return <SoundDopplerDiagram />;
    case 'optics-ray':
      return <OpticsRayDiagram />;
    case 'electrostatics-dipole':
      return <ElectrostaticsDipoleDiagram />;
    case 'magnetism-field':
      return <MagnetismFieldDiagram />;
    case 'em-spectrum':
      return <EmSpectrumDiagram />;
    case 'semiconductor-pn':
      return <SemiconductorPnDiagram />;
    /* Chemistry */
    case 'mole-map':
      return <MoleMapDiagram />;
    case 'stoichiometry-flow':
      return <StoichiometryFlowDiagram />;
    case 'separation-chromatography':
      return <ChromatographyDiagram />;
    case 'redox-cell':
      return <RedoxCellDiagram />;
    case 'sblock-trends':
      return <SBlockTrendsDiagram />;
    case 'pblock-allotropes':
      return <CarbonAllotropesDiagram />;
    case 'gas-laws-pv':
      return <GasLawsPvDiagram />;
    case 'adsorption-colloids':
      return <AdsorptionColloidsDiagram />;
    case 'nuclear-decay':
      return <NuclearDecayDiagram />;
    case 'organic-isomerism':
      return <OrganicEffectsDiagram />;
    case 'hydrocarbons-ring':
      return <HydrocarbonsRingDiagram />;
    case 'soap-micelle':
      return <SoapMicelleDiagram />;
    default:
      return null;
  }
}

const stageCls = 'rounded-xl bg-[#0B1222] border border-slate-800/70 p-2';
const btnCls = (active: boolean, activeColor = 'bg-sky-600 text-white') =>
  `px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
    active ? activeColor : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700'
  }`;

/* ==================== PHYSICS DIAGRAMS ==================== */

function SiErrorsDiagram() {
  const [rErr, setRErr] = useState(2);
  const sphereVolErr = 3 * rErr;
  const areaErr = 2 * rErr;
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className={`md:col-span-3 ${stageCls}`}>
        <svg viewBox="0 0 320 180" className="w-full h-44">
          <text x="160" y="20" fontSize="11" fill="#CBD5E1" textAnchor="middle" fontWeight="600">Error Propagation: Sphere (r ± Δr)</text>
          <circle cx="80" cy="95" r={42} fill="#38BDF8" fillOpacity="0.18" stroke="#38BDF8" strokeWidth="2" />
          <circle cx="80" cy="95" r={42 + rErr * 2} fill="none" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="80" y1="95" x2="122" y2="95" stroke="#F8FAFC" strokeWidth="1.8" />
          <text x="100" y="89" fontSize="9.5" fill="#F8FAFC" textAnchor="middle">r</text>
          <text x="80" y="160" fontSize="9.5" fill="#F59E0B" textAnchor="middle">±Δr/r = {rErr}%</text>

          {/* Bars */}
          <text x="168" y="60" fontSize="10" fill="#94A3B8">Radius (r¹)</text>
          <rect x="168" y="66" width={rErr * 10} height="16" rx="4" fill="#38BDF8" />
          <text x={174 + rErr * 10} y="78" fontSize="10" fill="#38BDF8" fontWeight="600">{rErr}%</text>

          <text x="168" y="100" fontSize="10" fill="#94A3B8">Area (4πr²)</text>
          <rect x="168" y="106" width={areaErr * 7} height="16" rx="4" fill="#A78BFA" />
          <text x={174 + areaErr * 7} y="118" fontSize="10" fill="#A78BFA" fontWeight="600">{areaErr}%</text>

          <text x="168" y="140" fontSize="10" fill="#94A3B8">Volume (4/3 πr³)</text>
          <rect x="168" y="146" width={Math.min(110, sphereVolErr * 6)} height="16" rx="4" fill="#F59E0B" />
          <text x={174 + Math.min(110, sphereVolErr * 6)} y="158" fontSize="10" fill="#F59E0B" fontWeight="600">{sphereVolErr}%</text>
        </svg>
      </div>
      <div className="md:col-span-2 space-y-3 text-xs">
        <p className="font-semibold text-sky-600 dark:text-sky-400">Power Rule: Δ(rⁿ)/rⁿ = n · (Δr/r)</p>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
          Even a tiny uncertainty in radius multiplies by 3 when computing volume! Always keep final answers to the least significant figures.
        </p>
        <label className="block space-y-1">
          <span className="flex justify-between"><span>Radius % error (Δr/r)</span><span className="font-mono tabular-nums">{rErr}%</span></span>
          <input type="range" min={1} max={5} step={0.5} value={rErr} onChange={(e) => setRErr(Number(e.target.value))} className="w-full accent-amber-500" />
        </label>
      </div>
    </div>
  );
}

function NewtonCollisionsDiagram() {
  const [mode, setMode] = useState<'elastic' | 'inelastic'>('elastic');
  const [m1, setM1] = useState(2);
  const m2 = 2;
  const u1 = 6;
  const v1 = mode === 'elastic' ? ((m1 - m2) * u1) / (m1 + m2) : (m1 * u1) / (m1 + m2);
  const v2 = mode === 'elastic' ? (2 * m1 * u1) / (m1 + m2) : (m1 * u1) / (m1 + m2);
  const pBefore = m1 * u1;
  const pAfter = m1 * v1 + m2 * v2;
  const keBefore = 0.5 * m1 * u1 * u1;
  const keAfter = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2;

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className={`md:col-span-3 ${stageCls}`}>
        <svg viewBox="0 0 320 185" className="w-full h-44">
          <text x="160" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">
            {mode === 'elastic' ? 'Head-on Elastic Collision (e = 1)' : 'Perfectly Inelastic Collision (e = 0)'}
          </text>
          {/* Before */}
          <text x="20" y="45" fontSize="9.5" fill="#94A3B8">Before:</text>
          <line x1="20" y1="78" x2="300" y2="78" stroke="#334155" strokeWidth="1.5" />
          <circle cx="90" cy="62" r="14" fill="#38BDF8" />
          <text x="90" y="65" fontSize="9.5" fill="#060913" textAnchor="middle" fontWeight="bold">{m1}kg</text>
          <line x1="106" y1="62" x2="152" y2="62" stroke="#F59E0B" strokeWidth="2.4" />
          <polygon points="152,57 162,62 152,67" fill="#F59E0B" />
          <text x="132" y="54" fontSize="9" fill="#F59E0B" textAnchor="middle">u₁={u1}m/s</text>
          <circle cx="220" cy="62" r="14" fill="#A78BFA" />
          <text x="220" y="65" fontSize="9.5" fill="#060913" textAnchor="middle" fontWeight="bold">{m2}kg</text>
          <text x="220" y="42" fontSize="8.5" fill="#94A3B8" textAnchor="middle">u₂ = 0</text>

          {/* After */}
          <text x="20" y="112" fontSize="9.5" fill="#94A3B8">After:</text>
          <line x1="20" y1="145" x2="300" y2="145" stroke="#334155" strokeWidth="1.5" />
          {mode === 'elastic' ? (
            <>
              <circle cx="110" cy="129" r="14" fill="#38BDF8" />
              <text x="110" y="132" fontSize="9.5" fill="#060913" textAnchor="middle" fontWeight="bold">{m1}kg</text>
              <text x="110" y="108" fontSize="8.5" fill="#38BDF8" textAnchor="middle">v₁={v1.toFixed(1)}</text>
              <circle cx="220" cy="129" r="14" fill="#A78BFA" />
              <text x="220" y="132" fontSize="9.5" fill="#060913" textAnchor="middle" fontWeight="bold">{m2}kg</text>
              <line x1="236" y1="129" x2="276" y2="129" stroke="#34D399" strokeWidth="2.4" />
              <polygon points="276,124 286,129 276,134" fill="#34D399" />
              <text x="260" y="121" fontSize="8.5" fill="#34D399" textAnchor="middle">v₂={v2.toFixed(1)}</text>
            </>
          ) : (
            <>
              <rect x="148" y="115" width="54" height="28" rx="14" fill="#6366F1" stroke="#34D399" strokeWidth="1.8" />
              <text x="175" y="132" fontSize="9.5" fill="#FFFFFF" textAnchor="middle" fontWeight="bold">{m1 + m2}kg</text>
              <line x1="204" y1="129" x2="254" y2="129" stroke="#34D399" strokeWidth="2.4" />
              <polygon points="254,124 264,129 254,134" fill="#34D399" />
              <text x="234" y="120" fontSize="8.5" fill="#34D399" textAnchor="middle">v={v1.toFixed(1)}m/s</text>
            </>
          )}
          <text x="160" y="170" fontSize="9.5" fill="#CBD5E1" textAnchor="middle">
            p: {pBefore.toFixed(0)} → {pAfter.toFixed(0)} kg·m/s   |   KE: {keBefore.toFixed(0)} → {keAfter.toFixed(0)} J
          </text>
        </svg>
      </div>
      <div className="md:col-span-2 space-y-3 text-xs">
        <div className="flex gap-1.5">
          <button type="button" onClick={() => setMode('elastic')} className={btnCls(mode === 'elastic')}>Elastic (e=1)</button>
          <button type="button" onClick={() => setMode('inelastic')} className={btnCls(mode === 'inelastic')}>Inelastic (e=0)</button>
        </div>
        <label className="block space-y-1">
          <span className="flex justify-between"><span>Incoming mass m₁</span><span className="font-mono tabular-nums">{m1} kg</span></span>
          <input type="range" min={1} max={6} step={1} value={m1} onChange={(e) => setM1(Number(e.target.value))} className="w-full accent-sky-500" />
        </label>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
          Linear momentum is <strong>always conserved</strong>. Kinetic energy is conserved only in elastic collisions.
        </p>
      </div>
    </div>
  );
}

function KeplerGravitationDiagram() {
  const [alt, setAlt] = useState(0);
  const Re = 6400;
  const gAlt = 9.8 * Math.pow(Re / (Re + alt), 2);
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className={`md:col-span-3 ${stageCls}`}>
        <svg viewBox="0 0 320 185" className="w-full h-44">
          <text x="160" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">Kepler’s Elliptical Orbit &amp; Equal Areas</text>
          <ellipse cx="160" cy="95" rx="115" ry="62" fill="none" stroke="#38BDF8" strokeWidth="2" />
          {/* Equal area wedges */}
          <path d="M 105 95 L 48 80 A 115 62 0 0 0 58 118 Z" fill="#F59E0B" fillOpacity="0.32" stroke="#F59E0B" strokeWidth="1" />
          <path d="M 105 95 L 270 79 A 115 62 0 0 1 273 103 Z" fill="#34D399" fillOpacity="0.32" stroke="#34D399" strokeWidth="1" />
          <circle cx="105" cy="95" r="13" fill="#F59E0B" />
          <text x="105" y="98" fontSize="8.5" fill="#060913" textAnchor="middle" fontWeight="bold">Sun</text>
          <circle cx="48" cy="80" r="5" fill="#38BDF8" />
          <circle cx="270" cy="79" r="5" fill="#38BDF8" />
          <text x="72" y="138" fontSize="8.5" fill="#F59E0B" textAnchor="middle">Perihelion (Fast)</text>
          <text x="236" y="128" fontSize="8.5" fill="#34D399" textAnchor="middle">Aphelion (Slow)</text>
          <text x="160" y="175" fontSize="9.5" fill="#94A3B8" textAnchor="middle">A₁ = A₂ in equal time Δt   ·   T² ∝ r³</text>
        </svg>
      </div>
      <div className="md:col-span-2 space-y-3 text-xs">
        <p className="font-mono text-sm font-semibold text-amber-500 tabular-nums">g(h) = {gAlt.toFixed(2)} m/s²</p>
        <label className="block space-y-1">
          <span className="flex justify-between"><span>Altitude h above Earth</span><span className="font-mono tabular-nums">{alt} km</span></span>
          <input type="range" min={0} max={6400} step={200} value={alt} onChange={(e) => setAlt(Number(e.target.value))} className="w-full accent-sky-500" />
        </label>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
          At h = Rₑ (6400 km), gravity drops to <strong>g/4 ≈ 2.45 m/s²</strong>. Escape speed from Earth surface is 11.2 km/s.
        </p>
      </div>
    </div>
  );
}

function ThermalPhaseDiagram() {
  const [c, setC] = useState(37);
  const f = (c * 9) / 5 + 32;
  const k = c + 273.15;
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className={`md:col-span-3 ${stageCls}`}>
        <svg viewBox="0 0 320 185" className="w-full h-44">
          <text x="160" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">Heating &amp; Phase Change Curve (H₂O)</text>
          <line x1="36" y1="152" x2="296" y2="152" stroke="#475569" strokeWidth="1.5" />
          <line x1="36" y1="28" x2="36" y2="152" stroke="#475569" strokeWidth="1.5" />
          <polyline points="42,144 74,116 128,116 198,64 256,64 292,38" fill="none" stroke="#F59E0B" strokeWidth="2.8" />
          <text x="54" y="139" fontSize="8.5" fill="#38BDF8">Ice</text>
          <text x="101" y="109" fontSize="8.5" fill="#38BDF8" textAnchor="middle">Melting (0°C)</text>
          <text x="163" y="96" fontSize="8.5" fill="#34D399" textAnchor="middle">Water</text>
          <text x="227" y="57" fontSize="8.5" fill="#F87171" textAnchor="middle">Boiling (100°C)</text>
          <text x="278" y="34" fontSize="8.5" fill="#A78BFA" textAnchor="middle">Steam</text>
          <text x="166" y="170" fontSize="9.5" fill="#94A3B8" textAnchor="middle">Heat Supplied Q (Flat plateaus = Latent Heat mL)</text>
          <text x="16" y="90" fontSize="9" fill="#94A3B8" textAnchor="middle" transform="rotate(-90 16 90)">Temp (°C)</text>
        </svg>
      </div>
      <div className="md:col-span-2 space-y-3 text-xs">
        <div className="grid grid-cols-3 gap-1.5 font-mono tabular-nums text-center">
          <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800/80"><p className="text-[10px] text-slate-500">°C</p><p className="font-bold text-sky-500">{c}°</p></div>
          <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800/80"><p className="text-[10px] text-slate-500">°F</p><p className="font-bold text-amber-500">{f.toFixed(1)}°</p></div>
          <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800/80"><p className="text-[10px] text-slate-500">K</p><p className="font-bold text-violet-500">{k.toFixed(1)}</p></div>
        </div>
        <label className="block space-y-1">
          <span className="flex justify-between"><span>Celsius Scale</span><span className="font-mono tabular-nums">{c} °C</span></span>
          <input type="range" min={-40} max={120} step={1} value={c} onChange={(e) => setC(Number(e.target.value))} className="w-full accent-amber-500" />
        </label>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">−40°C = −40°F! During phase change, temperature stays constant.</p>
      </div>
    </div>
  );
}

function SoundDopplerDiagram() {
  const [vs, setVs] = useState(0);
  const v = 340;
  const f0 = 500;
  const fApp = f0 * (v / (v - vs));
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className={`md:col-span-3 ${stageCls}`}>
        <svg viewBox="0 0 320 185" className="w-full h-44">
          <text x="160" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">Longitudinal Wavefronts &amp; Doppler Shift</text>
          {[1, 2, 3, 4].map((i) => (
            <circle key={i} cx={160 - (vs / 100) * i * 16 + (vs > 0 ? 18 : 0)} cy="95" r={i * 18} fill="none" stroke={vs > 0 ? '#38BDF8' : '#A78BFA'} strokeWidth="1.6" strokeOpacity={1 - i * 0.16} />
          ))}
          <circle cx={160 + (vs > 0 ? 22 : 0)} cy="95" r="7" fill="#F59E0B" />
          <text x="48" y="160" fontSize="9" fill="#94A3B8" textAnchor="middle">Behind (λ longer)</text>
          <text x="272" y="160" fontSize="9" fill="#34D399" textAnchor="middle">Ahead (λ shorter)</text>
          <text x="160" y="176" fontSize="9" fill="#CBD5E1" textAnchor="middle">v_s = {vs} m/s  →  Observer hears {fApp.toFixed(0)} Hz (f₀ = 500 Hz)</text>
        </svg>
      </div>
      <div className="md:col-span-2 space-y-3 text-xs">
        <p className="font-semibold text-sky-600 dark:text-sky-400 tabular-nums">Apparent f = {fApp.toFixed(1)} Hz</p>
        <label className="block space-y-1">
          <span className="flex justify-between"><span>Source speed toward listener</span><span className="font-mono tabular-nums">{vs} m/s</span></span>
          <input type="range" min={-80} max={120} step={10} value={vs} onChange={(e) => setVs(Number(e.target.value))} className="w-full accent-sky-500" />
        </label>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
          Positive speed compresses wavefronts (higher pitch); negative speed stretches them (lower pitch).
        </p>
      </div>
    </div>
  );
}

function OpticsRayDiagram() {
  const [inc, setInc] = useState(32);
  const n1 = 1.5; // glass
  const n2 = 1.0; // air
  const critical = (Math.asin(n2 / n1) * 180) / Math.PI;
  const sinR = (n1 * Math.sin((inc * Math.PI) / 180)) / n2;
  const tir = sinR >= 1;
  const refDeg = tir ? inc : (Math.asin(sinR) * 180) / Math.PI;

  const ox = 160;
  const oy = 95;
  const len = 72;
  const iRad = (inc * Math.PI) / 180;
  const rRad = (refDeg * Math.PI) / 180;

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className={`md:col-span-3 ${stageCls}`}>
        <svg viewBox="0 0 320 185" className="w-full h-44">
          <rect x="16" y="95" width="288" height="75" fill="#1E293B" fillOpacity="0.65" />
          <line x1="16" y1="95" x2="304" y2="95" stroke="#94A3B8" strokeWidth="1.5" />
          <line x1={ox} y1="22" x2={ox} y2="170" stroke="#64748B" strokeWidth="1" strokeDasharray="4 3" />
          <text x="26" y="160" fontSize="9" fill="#94A3B8">Glass (n = 1.5)</text>
          <text x="26" y="34" fontSize="9" fill="#94A3B8">Air (n = 1.0)</text>
          {/* Incident ray from bottom-left */}
          <line x1={ox - len * Math.sin(iRad)} y1={oy + len * Math.cos(iRad)} x2={ox} y2={oy} stroke="#F59E0B" strokeWidth="2.8" />
          {/* Refracted or Reflected */}
          {tir ? (
            <line x1={ox} y1={oy} x2={ox + len * Math.sin(rRad)} y2={oy + len * Math.cos(rRad)} stroke="#EF4444" strokeWidth="2.8" />
          ) : (
            <line x1={ox} y1={oy} x2={ox + len * Math.sin(rRad)} y2={oy - len * Math.cos(rRad)} stroke="#38BDF8" strokeWidth="2.8" />
          )}
          <text x="160" y="16" fontSize="10" fill={tir ? '#F87171' : '#38BDF8'} textAnchor="middle" fontWeight="600">
            {tir ? 'TOTAL INTERNAL REFLECTION (i > i_c)' : `Refracted angle r = ${refDeg.toFixed(1)}°`}
          </text>
        </svg>
      </div>
      <div className="md:col-span-2 space-y-3 text-xs">
        <p className="font-mono text-sm font-semibold text-amber-500 tabular-nums">i_c = {critical.toFixed(1)}°</p>
        <label className="block space-y-1">
          <span className="flex justify-between"><span>Angle of incidence (i)</span><span className="font-mono tabular-nums">{inc}°</span></span>
          <input type="range" min={10} max={70} step={2} value={inc} onChange={(e) => setInc(Number(e.target.value))} className="w-full accent-amber-500" />
        </label>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
          Optical fibres trap light using TIR whenever light travels from denser to rarer medium with i &gt; i_c.
        </p>
      </div>
    </div>
  );
}

function ElectrostaticsDipoleDiagram() {
  const [view, setView] = useState<'dipole' | 'gauss'>('dipole');
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className={`md:col-span-3 ${stageCls}`}>
        <svg viewBox="0 0 320 185" className="w-full h-44">
          {view === 'dipole' ? (
            <>
              <text x="160" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">Electric Dipole Field Lines (+q → −q)</text>
              <line x1="90" y1="95" x2="230" y2="95" stroke="#38BDF8" strokeWidth="1.8" />
              <path d="M 90 95 Q 160 28 230 95" fill="none" stroke="#38BDF8" strokeWidth="1.8" />
              <path d="M 90 95 Q 160 162 230 95" fill="none" stroke="#38BDF8" strokeWidth="1.8" />
              <path d="M 90 95 Q 160 56 230 95" fill="none" stroke="#A78BFA" strokeWidth="1.5" />
              <path d="M 90 95 Q 160 134 230 95" fill="none" stroke="#A78BFA" strokeWidth="1.5" />
              <circle cx="90" cy="95" r="14" fill="#EF4444" />
              <text x="90" y="99" fontSize="11" fill="#FFFFFF" textAnchor="middle" fontWeight="bold">+q</text>
              <circle cx="230" cy="95" r="14" fill="#3B82F6" />
              <text x="230" y="99" fontSize="11" fill="#FFFFFF" textAnchor="middle" fontWeight="bold">−q</text>
              <text x="160" y="172" fontSize="9.5" fill="#94A3B8" textAnchor="middle">p = q · 2l   (points from −q to +q)</text>
            </>
          ) : (
            <>
              <text x="160" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">Gauss’s Law: Closed Spherical Surface</text>
              <circle cx="160" cy="95" r="52" fill="#38BDF8" fillOpacity="0.12" stroke="#38BDF8" strokeWidth="2" strokeDasharray="5 4" />
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
                const rad = (deg * Math.PI) / 180;
                return <line key={deg} x1={160 + 18 * Math.cos(rad)} y1={95 + 18 * Math.sin(rad)} x2={160 + 68 * Math.cos(rad)} y2={95 + 68 * Math.sin(rad)} stroke="#F59E0B" strokeWidth="1.8" />;
              })}
              <circle cx="160" cy="95" r="14" fill="#EF4444" />
              <text x="160" y="99" fontSize="10" fill="#FFFFFF" textAnchor="middle" fontWeight="bold">+Q</text>
              <text x="160" y="172" fontSize="9.5" fill="#F59E0B" textAnchor="middle">Total Flux Φ = Q_enclosed / ε₀</text>
            </>
          )}
        </svg>
      </div>
      <div className="md:col-span-2 space-y-3 text-xs">
        <div className="flex gap-1.5">
          <button type="button" onClick={() => setView('dipole')} className={btnCls(view === 'dipole')}>Electric Dipole</button>
          <button type="button" onClick={() => setView('gauss')} className={btnCls(view === 'gauss')}>Gauss’s Law</button>
        </div>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
          {view === 'dipole'
            ? 'Field lines emerge from +q and terminate on −q, never intersecting each other.'
            : 'Electric flux through any closed surface depends solely on the net charge enclosed inside it.'}
        </p>
      </div>
    </div>
  );
}

function MagnetismFieldDiagram() {
  const [dip, setDip] = useState(45);
  const bTotal = 0.5;
  const bh = bTotal * Math.cos((dip * Math.PI) / 180);
  const bv = bTotal * Math.sin((dip * Math.PI) / 180);
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className={`md:col-span-3 ${stageCls}`}>
        <svg viewBox="0 0 320 185" className="w-full h-44">
          <text x="160" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">Bar Magnet Closed Field Loops</text>
          <path d="M 105 95 C 95 25, 225 25, 215 95" fill="none" stroke="#38BDF8" strokeWidth="1.8" />
          <path d="M 105 95 C 95 165, 225 165, 215 95" fill="none" stroke="#38BDF8" strokeWidth="1.8" />
          <path d="M 110 95 C 125 48, 195 48, 210 95" fill="none" stroke="#A78BFA" strokeWidth="1.5" />
          <path d="M 110 95 C 125 142, 195 142, 210 95" fill="none" stroke="#A78BFA" strokeWidth="1.5" />
          <rect x="98" y="80" width="62" height="30" rx="4" fill="#EF4444" />
          <rect x="160" y="80" width="62" height="30" rx="4" fill="#3B82F6" />
          <text x="129" y="99" fontSize="12" fill="#FFFFFF" textAnchor="middle" fontWeight="bold">N</text>
          <text x="191" y="99" fontSize="12" fill="#FFFFFF" textAnchor="middle" fontWeight="bold">S</text>
          <text x="160" y="172" fontSize="9" fill="#94A3B8" textAnchor="middle">Outside: N → S  |  Inside: S → N (Closed loops; no monopoles)</text>
        </svg>
      </div>
      <div className="md:col-span-2 space-y-3 text-xs">
        <div className="font-mono tabular-nums space-y-1">
          <div className="flex justify-between"><span className="text-sky-500">Horizontal B_H</span><span>{bh.toFixed(3)} G</span></div>
          <div className="flex justify-between"><span className="text-amber-500">Vertical B_V</span><span>{bv.toFixed(3)} G</span></div>
        </div>
        <label className="block space-y-1">
          <span className="flex justify-between"><span>Dip angle (δ)</span><span className="font-mono tabular-nums">{dip}°</span></span>
          <input type="range" min={0} max={90} step={5} value={dip} onChange={(e) => setDip(Number(e.target.value))} className="w-full accent-sky-500" />
        </label>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">At δ = 45°, B_H = B_V (tan δ = B_V / B_H = 1).</p>
      </div>
    </div>
  );
}

function EmSpectrumDiagram() {
  const bands = [
    { name: 'Radio', wl: '> 0.1 m', use: 'AM/FM, TV, Wi-Fi', color: '#3B82F6' },
    { name: 'Micro', wl: '1 mm–0.1 m', use: 'Radar, ovens, satcom', color: '#6366F1' },
    { name: 'IR', wl: '700 nm–1 mm', use: 'Remote, thermal cam', color: '#EF4444' },
    { name: 'Visible', wl: '400–700 nm', use: 'Human vision (VIBGYOR)', color: '#F59E0B' },
    { name: 'UV', wl: '1–400 nm', use: 'Sterilization, Vitamin D', color: '#A78BFA' },
    { name: 'X-Ray', wl: '1 pm–1 nm', use: 'Bone imaging', color: '#22D3EE' },
    { name: 'Gamma', wl: '< 1 pm', use: 'Nuclear therapy', color: '#34D399' },
  ];
  const [idx, setIdx] = useState(3);
  const b = bands[idx];
  return (
    <div className="space-y-3">
      <div className={stageCls}>
        <svg viewBox="0 0 360 110" className="w-full h-28">
          <text x="180" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">Electromagnetic Spectrum (c = λν = 3 × 10⁸ m/s)</text>
          {bands.map((band, i) => (
            <g key={band.name} onClick={() => setIdx(i)} className="cursor-pointer">
              <rect x={14 + i * 48} y="34" width="44" height="36" rx="6" fill={band.color} opacity={idx === i ? 1 : 0.42} stroke={idx === i ? '#FFFFFF' : 'none'} strokeWidth="2" />
              <text x={36 + i * 48} y="56" fontSize="8.5" fill="#060913" textAnchor="middle" fontWeight="bold">{band.name}</text>
            </g>
          ))}
          <text x="20" y="92" fontSize="9" fill="#94A3B8">← Longest λ, Lowest E</text>
          <text x="340" y="92" fontSize="9" fill="#94A3B8" textAnchor="end">Shortest λ, Highest E →</text>
        </svg>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div>
          <span className="font-semibold text-amber-600 dark:text-amber-400">{b.name} Waves</span>
          <span className="text-slate-500 mx-2">·</span>
          <span className="font-mono">{b.wl}</span>
          <span className="text-slate-500 mx-2">·</span>
          <span className="text-slate-600 dark:text-slate-300">{b.use}</span>
        </div>
        <span className="text-[11px] text-slate-500">Tap a band above</span>
      </div>
    </div>
  );
}

function SemiconductorPnDiagram() {
  const [bias, setBias] = useState<'forward' | 'reverse'>('forward');
  const depW = bias === 'forward' ? 22 : 64;
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className={`md:col-span-3 ${stageCls}`}>
        <svg viewBox="0 0 320 185" className="w-full h-44">
          <text x="160" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">
            p–n Junction Diode ({bias === 'forward' ? 'Forward Bias: Conducts' : 'Reverse Bias: Blocks'})
          </text>
          <rect x="44" y="54" width={116 - depW / 2} height="74" rx="6" fill="#A78BFA" fillOpacity="0.45" stroke="#A78BFA" strokeWidth="1.5" />
          <rect x={160 - depW / 2} y="54" width={depW} height="74" fill="#F59E0B" fillOpacity="0.28" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="4 2" />
          <rect x={160 + depW / 2} y="54" width={116 - depW / 2} height="74" rx="6" fill="#38BDF8" fillOpacity="0.45" stroke="#38BDF8" strokeWidth="1.5" />
          <text x="78" y="96" fontSize="11" fill="#FFFFFF" textAnchor="middle" fontWeight="bold">p-type (h⁺)</text>
          <text x="242" y="96" fontSize="11" fill="#FFFFFF" textAnchor="middle" fontWeight="bold">n-type (e⁻)</text>
          <text x="160" y="148" fontSize="9.5" fill="#F59E0B" textAnchor="middle">
            Depletion zone: {bias === 'forward' ? 'Narrow (Barrier lowered)' : 'Wide (Barrier raised)'}
          </text>
          <text x="160" y="170" fontSize="9" fill="#94A3B8" textAnchor="middle">
            {bias === 'forward' ? '+ to p, − to n  →  I flows above ~0.7 V (Si)' : '− to p, + to n  →  Tiny leakage µA current only'}
          </text>
        </svg>
      </div>
      <div className="md:col-span-2 space-y-3 text-xs">
        <div className="flex gap-1.5">
          <button type="button" onClick={() => setBias('forward')} className={btnCls(bias === 'forward', 'bg-emerald-600 text-white')}>Forward Bias</button>
          <button type="button" onClick={() => setBias('reverse')} className={btnCls(bias === 'reverse', 'bg-rose-600 text-white')}>Reverse Bias</button>
        </div>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
          Doping Si with Group 13 (B, Al) creates p-type holes; Group 15 (P, As) creates n-type free electrons.
        </p>
      </div>
    </div>
  );
}

/* ==================== CHEMISTRY DIAGRAMS ==================== */

function MoleMapDiagram() {
  const [moles, setMoles] = useState(1);
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className={`md:col-span-3 ${stageCls}`}>
        <svg viewBox="0 0 320 185" className="w-full h-44">
          <text x="160" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">The Mole Concept Hub (For H₂O, M = 18 g/mol)</text>
          <line x1="160" y1="92" x2="64" y2="92" stroke="#A78BFA" strokeWidth="2" />
          <line x1="160" y1="92" x2="256" y2="92" stroke="#38BDF8" strokeWidth="2" />
          <line x1="160" y1="92" x2="160" y2="152" stroke="#34D399" strokeWidth="2" />
          <circle cx="160" cy="92" r="32" fill="#7C3AED" />
          <text x="160" y="88" fontSize="10" fill="#FFFFFF" textAnchor="middle" fontWeight="bold">{moles} mol</text>
          <text x="160" y="102" fontSize="8.5" fill="#E9D5FF" textAnchor="middle">(n)</text>

          <rect x="12" y="70" width="90" height="44" rx="8" fill="#1E1B4B" stroke="#A78BFA" />
          <text x="57" y="89" fontSize="9.5" fill="#C4B5FD" textAnchor="middle" fontWeight="bold">Mass (g)</text>
          <text x="57" y="103" fontSize="9.5" fill="#FFFFFF" textAnchor="middle">{(moles * 18).toFixed(0)} g</text>

          <rect x="218" y="70" width="90" height="44" rx="8" fill="#0C4A6E" stroke="#38BDF8" />
          <text x="263" y="89" fontSize="9.5" fill="#7DD3FC" textAnchor="middle" fontWeight="bold">Particles</text>
          <text x="263" y="103" fontSize="8.5" fill="#FFFFFF" textAnchor="middle">{(moles * 6.022).toFixed(2)}×10²³</text>

          <rect x="108" y="138" width="104" height="36" rx="8" fill="#064E3B" stroke="#34D399" />
          <text x="160" y="153" fontSize="8.5" fill="#6EE7B7" textAnchor="middle" fontWeight="bold">STP Gas Volume</text>
          <text x="160" y="166" fontSize="9.5" fill="#FFFFFF" textAnchor="middle">{(moles * 22.4).toFixed(1)} L</text>
        </svg>
      </div>
      <div className="md:col-span-2 space-y-3 text-xs">
        <label className="block space-y-1">
          <span className="flex justify-between"><span>Moles (n)</span><span className="font-mono tabular-nums">{moles} mol</span></span>
          <input type="range" min={0.5} max={5} step={0.5} value={moles} onChange={(e) => setMoles(Number(e.target.value))} className="w-full accent-violet-500" />
        </label>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
          Avogadro’s number N_A = 6.022 × 10²³ mol⁻¹ links lab grams to invisible atoms and STP gas litres (22.4 L/mol).
        </p>
      </div>
    </div>
  );
}

function StoichiometryFlowDiagram() {
  return (
    <div className={stageCls}>
      <svg viewBox="0 0 380 130" className="w-full h-36">
        <text x="190" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">Empirical Formula &amp; Stoichiometry Workflow</text>
        {[
          { x: 16, title: '% Composition', sub: 'Given mass %', color: '#A78BFA' },
          { x: 108, title: '÷ Atomic Mass', sub: 'Find moles', color: '#38BDF8' },
          { x: 200, title: '÷ Smallest', sub: 'Simple ratio', color: '#F59E0B' },
          { x: 292, title: 'Emp. Formula', sub: '× n → Molecular', color: '#34D399' },
        ].map((step, i) => (
          <g key={step.title}>
            <rect x={step.x} y="42" width="76" height="58" rx="8" fill="#1E293B" stroke={step.color} strokeWidth="2" />
            <text x={step.x + 38} y="66" fontSize="8.8" fill={step.color} textAnchor="middle" fontWeight="bold">{step.title}</text>
            <text x={step.x + 38} y="82" fontSize="8" fill="#CBD5E1" textAnchor="middle">{step.sub}</text>
            {i < 3 && <text x={step.x + 84} y="75" fontSize="14" fill="#64748B" textAnchor="middle">→</text>}
          </g>
        ))}
        <text x="190" y="118" fontSize="9" fill="#94A3B8" textAnchor="middle">n = Molar Mass / Empirical Formula Mass   ·   e.g. CH₂O × 6 = C₆H₁₂O₆ (Glucose)</text>
      </svg>
    </div>
  );
}

function ChromatographyDiagram() {
  const [spot, setSpot] = useState(55);
  const solvent = 100;
  const rf = spot / solvent;
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className={`md:col-span-3 ${stageCls}`}>
        <svg viewBox="0 0 320 185" className="w-full h-44">
          <text x="160" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">Thin Layer Chromatography (TLC) Plate</text>
          <rect x="115" y="30" width="90" height="134" rx="4" fill="#F8FAFC" />
          <line x1="115" y1="44" x2="205" y2="44" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="212" y="47" fontSize="8.5" fill="#38BDF8">Solvent front</text>
          <line x1="115" y1="144" x2="205" y2="144" stroke="#475569" strokeWidth="1.2" />
          <text x="212" y="147" fontSize="8.5" fill="#94A3B8">Baseline</text>
          <circle cx="160" cy={144 - spot} r="9" fill="#A78BFA" />
          <text x="108" y={147 - spot} fontSize="8.5" fill="#A78BFA" textAnchor="end">Sample</text>
          <text x="160" y="177" fontSize="9.5" fill="#F59E0B" textAnchor="middle">R_f = {spot} / {solvent} = {rf.toFixed(2)}</text>
        </svg>
      </div>
      <div className="md:col-span-2 space-y-3 text-xs">
        <p className="font-mono text-sm font-semibold text-violet-500 tabular-nums">R_f = {rf.toFixed(2)}</p>
        <label className="block space-y-1">
          <span className="flex justify-between"><span>Solute distance</span><span className="font-mono tabular-nums">{spot} mm</span></span>
          <input type="range" min={10} max={95} step={5} value={spot} onChange={(e) => setSpot(Number(e.target.value))} className="w-full accent-violet-500" />
        </label>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
          R_f (Retention Factor) is always between 0 and 1. Higher polarity attraction to stationary phase lowers R_f.
        </p>
      </div>
    </div>
  );
}

function RedoxCellDiagram() {
  return (
    <div className={stageCls}>
      <svg viewBox="0 0 380 185" className="w-full h-44">
        <text x="190" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">Galvanic Redox Cell: Electron Flow (Anode → Cathode)</text>
        {/* Wires */}
        <polyline points="92,62 92,38 288,38 288,62" fill="none" stroke="#F59E0B" strokeWidth="2.5" />
        <text x="190" y="33" fontSize="9" fill="#F59E0B" textAnchor="middle" fontWeight="bold">e⁻ flow →→→</text>
        {/* Beakers */}
        <rect x="44" y="88" width="96" height="72" rx="6" fill="#38BDF8" fillOpacity="0.18" stroke="#64748B" strokeWidth="1.5" />
        <rect x="240" y="88" width="96" height="72" rx="6" fill="#3B82F6" fillOpacity="0.3" stroke="#64748B" strokeWidth="1.5" />
        {/* Electrodes */}
        <rect x="82" y="62" width="20" height="78" rx="3" fill="#94A3B8" />
        <rect x="278" y="62" width="20" height="78" rx="3" fill="#EA580C" />
        {/* Salt Bridge */}
        <path d="M 122 118 L 122 68 L 258 68 L 258 118" fill="none" stroke="#34D399" strokeWidth="10" strokeLinecap="round" strokeOpacity="0.6" />
        <text x="190" y="62" fontSize="8.5" fill="#34D399" textAnchor="middle" fontWeight="bold">Salt Bridge (KCl)</text>
        <text x="92" y="152" fontSize="9" fill="#E2E8F0" textAnchor="middle">Zn → Zn²⁺ + 2e⁻</text>
        <text x="288" y="152" fontSize="9" fill="#E2E8F0" textAnchor="middle">Cu²⁺ + 2e⁻ → Cu</text>
        <text x="92" y="175" fontSize="9.5" fill="#F59E0B" textAnchor="middle" fontWeight="bold">Anode (−) Oxidation</text>
        <text x="288" y="175" fontSize="9.5" fill="#38BDF8" textAnchor="middle" fontWeight="bold">Cathode (+) Reduction</text>
      </svg>
    </div>
  );
}

function SBlockTrendsDiagram() {
  const flames = [
    { el: 'Li', col: '#DC2626', label: 'Crimson red', grp: 'Group 1' },
    { el: 'Na', col: '#FACC15', label: 'Golden yellow', grp: 'Group 1' },
    { el: 'K', col: '#C084FC', label: 'Pale violet', grp: 'Group 1' },
    { el: 'Ca', col: '#F97316', label: 'Brick red', grp: 'Group 2' },
    { el: 'Sr', col: '#EF4444', label: 'Crimson', grp: 'Group 2' },
    { el: 'Ba', col: '#4ADE80', label: 'Apple green', grp: 'Group 2' },
  ];
  return (
    <div className={stageCls}>
      <svg viewBox="0 0 380 140" className="w-full h-36">
        <text x="190" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">s-Block Characteristic Flame Test Colours</text>
        {flames.map((f, i) => (
          <g key={f.el}>
            <ellipse cx={36 + i * 60} cy="72" rx="18" ry="28" fill={f.col} opacity="0.88" />
            <text x={36 + i * 60} y="76" fontSize="12" fill="#060913" textAnchor="middle" fontWeight="bold">{f.el}</text>
            <text x={36 + i * 60} y="114" fontSize="8" fill="#E2E8F0" textAnchor="middle">{f.label}</text>
            <text x={36 + i * 60} y="126" fontSize="7.5" fill="#94A3B8" textAnchor="middle">{f.grp}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

function CarbonAllotropesDiagram() {
  const [type, setType] = useState<'diamond' | 'graphite'>('diamond');
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className={`md:col-span-3 ${stageCls}`}>
        <svg viewBox="0 0 320 175" className="w-full h-40">
          <text x="160" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">
            {type === 'diamond' ? 'Diamond: 3D Tetrahedral (sp³)' : 'Graphite: Layered Hexagonal Sheets (sp²)'}
          </text>
          {type === 'diamond' ? (
            <>
              <line x1="160" y1="88" x2="108" y2="52" stroke="#38BDF8" strokeWidth="2.5" />
              <line x1="160" y1="88" x2="212" y2="52" stroke="#38BDF8" strokeWidth="2.5" />
              <line x1="160" y1="88" x2="112" y2="132" stroke="#38BDF8" strokeWidth="2.5" />
              <line x1="160" y1="88" x2="208" y2="132" stroke="#38BDF8" strokeWidth="2.5" />
              {[[160,88],[108,52],[212,52],[112,132],[208,132]].map(([x,y],i)=>(
                <circle key={i} cx={x} cy={y} r="10" fill={i===0?'#F59E0B':'#38BDF8'} />
              ))}
              <text x="160" y="160" fontSize="9.5" fill="#94A3B8" textAnchor="middle">No free e⁻ → Insulator · Hardest natural crystal</text>
            </>
          ) : (
            <>
              {[58, 118].map((y, idx) => (
                <g key={y}>
                  <polygon points={`100,${y} 130,${y-18} 170,${y-18} 200,${y} 170,${y+18} 130,${y+18}`} fill="none" stroke={idx===0?'#A78BFA':'#34D399'} strokeWidth="2.2" />
                  <circle cx="100" cy={y} r="4.5" fill="#E2E8F0" /><circle cx="130" cy={y-18} r="4.5" fill="#E2E8F0" />
                  <circle cx="170" cy={y-18} r="4.5" fill="#E2E8F0" /><circle cx="200" cy={y} r="4.5" fill="#E2E8F0" />
                </g>
              ))}
              <line x1="130" y1="76" x2="130" y2="100" stroke="#64748B" strokeDasharray="3 3" />
              <line x1="170" y1="76" x2="170" y2="100" stroke="#64748B" strokeDasharray="3 3" />
              <text x="160" y="160" fontSize="9.5" fill="#94A3B8" textAnchor="middle">Delocalised π e⁻ → Good conductor · Soft lubricant</text>
            </>
          )}
        </svg>
      </div>
      <div className="md:col-span-2 space-y-3 text-xs">
        <div className="flex gap-1.5">
          <button type="button" onClick={() => setType('diamond')} className={btnCls(type === 'diamond', 'bg-violet-600 text-white')}>Diamond (sp³)</button>
          <button type="button" onClick={() => setType('graphite')} className={btnCls(type === 'graphite', 'bg-violet-600 text-white')}>Graphite (sp²)</button>
        </div>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
          Both are pure carbon, yet hybridization flips electrical conductivity and hardness completely!
        </p>
      </div>
    </div>
  );
}

function GasLawsPvDiagram() {
  const [p, setP] = useState(2);
  const v = 10 / p;
  const pts = Array.from({ length: 24 }, (_, i) => {
    const pp = 0.8 + (i / 23) * 4.5;
    const vv = 10 / pp;
    return `${(38 + (vv / 13) * 250).toFixed(1)},${(150 - (pp / 5.5) * 116).toFixed(1)}`;
  }).join(' ');
  const cx = 38 + (v / 13) * 250;
  const cy = 150 - (p / 5.5) * 116;

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className={`md:col-span-3 ${stageCls}`}>
        <svg viewBox="0 0 320 180" className="w-full h-44">
          <text x="160" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">Boyle’s Law Isotherm (PV = constant = 10)</text>
          <line x1="38" y1="150" x2="296" y2="150" stroke="#475569" strokeWidth="1.5" />
          <line x1="38" y1="28" x2="38" y2="150" stroke="#475569" strokeWidth="1.5" />
          <polyline points={pts} fill="none" stroke="#A78BFA" strokeWidth="2.6" />
          <circle cx={cx} cy={cy} r="5.5" fill="#F59E0B" />
          <text x="168" y="169" fontSize="9.5" fill="#94A3B8" textAnchor="middle">Volume V (L)</text>
          <text x="16" y="90" fontSize="9.5" fill="#94A3B8" textAnchor="middle" transform="rotate(-90 16 90)">Pressure P (atm)</text>
        </svg>
      </div>
      <div className="md:col-span-2 space-y-3 text-xs">
        <div className="font-mono tabular-nums space-y-1">
          <div className="flex justify-between"><span className="text-amber-500">Pressure P</span><span>{p.toFixed(1)} atm</span></div>
          <div className="flex justify-between"><span className="text-violet-500">Volume V</span><span>{v.toFixed(2)} L</span></div>
        </div>
        <label className="block space-y-1">
          <span className="flex justify-between"><span>Compress / Expand P</span><span className="font-mono tabular-nums">{p.toFixed(1)} atm</span></span>
          <input type="range" min={1} max={5} step={0.2} value={p} onChange={(e) => setP(Number(e.target.value))} className="w-full accent-violet-500" />
        </label>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">Doubling pressure halves volume at constant temperature T.</p>
      </div>
    </div>
  );
}

function AdsorptionColloidsDiagram() {
  return (
    <div className={stageCls}>
      <svg viewBox="0 0 380 155" className="w-full h-36">
        <text x="190" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">Tyndall Effect: True Solution vs Colloidal Sol</text>
        <rect x="44" y="48" width="110" height="72" rx="8" fill="#0F172A" stroke="#64748B" />
        <rect x="226" y="48" width="110" height="72" rx="8" fill="#38BDF8" fillOpacity="0.18" stroke="#38BDF8" />
        <line x1="12" y1="84" x2="368" y2="84" stroke="#F59E0B" strokeWidth="3" strokeOpacity="0.35" />
        <polygon points="226,76 336,68 336,100 226,92" fill="#FACC15" opacity="0.45" />
        <text x="99" y="138" fontSize="9" fill="#94A3B8" textAnchor="middle">True Solution (&lt;1 nm): Invisible</text>
        <text x="281" y="138" fontSize="9" fill="#FACC15" textAnchor="middle">Colloid (1–1000 nm): Scatters Light!</text>
      </svg>
    </div>
  );
}

function NuclearDecayDiagram() {
  const [halfLives, setHalfLives] = useState(2);
  const rem = Math.pow(0.5, halfLives) * 100;
  const pts = Array.from({ length: 24 }, (_, i) => {
    const t = (i / 23) * 5;
    return `${(38 + (t / 5) * 250).toFixed(1)},${(148 - Math.pow(0.5, t) * 112).toFixed(1)}`;
  }).join(' ');
  const px = 38 + (halfLives / 5) * 250;
  const py = 148 - Math.pow(0.5, halfLives) * 112;
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className={`md:col-span-3 ${stageCls}`}>
        <svg viewBox="0 0 320 175" className="w-full h-40">
          <text x="160" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">Radioactive Decay Curve (N = N₀ · (½)^(t/T½))</text>
          <line x1="38" y1="148" x2="296" y2="148" stroke="#475569" strokeWidth="1.5" />
          <line x1="38" y1="28" x2="38" y2="148" stroke="#475569" strokeWidth="1.5" />
          <polyline points={pts} fill="none" stroke="#34D399" strokeWidth="2.6" />
          <circle cx={px} cy={py} r="5.5" fill="#F59E0B" />
          <text x="168" y="166" fontSize="9.5" fill="#94A3B8" textAnchor="middle">Number of Half-Lives (t / T½)</text>
        </svg>
      </div>
      <div className="md:col-span-2 space-y-3 text-xs">
        <p className="font-mono text-sm font-semibold text-emerald-500 tabular-nums">Remaining: {rem.toFixed(1)}%</p>
        <label className="block space-y-1">
          <span className="flex justify-between"><span>Elapsed half-lives</span><span className="font-mono tabular-nums">{halfLives}</span></span>
          <input type="range" min={0} max={5} step={0.5} value={halfLives} onChange={(e) => setHalfLives(Number(e.target.value))} className="w-full accent-emerald-500" />
        </label>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">Penetrating power: γ &gt; β &gt; α. Ionizing power: α &gt; β &gt; γ.</p>
      </div>
    </div>
  );
}

function OrganicEffectsDiagram() {
  return (
    <div className={stageCls}>
      <svg viewBox="0 0 380 140" className="w-full h-36">
        <text x="190" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">Electronic Effects &amp; Carbocation Stability Order</text>
        <text x="190" y="48" fontSize="10" fill="#A78BFA" textAnchor="middle">−I Pull:  CH₃ — CH₂ — Cl  (δ⁺ ← δ⁻ shifts along σ-bond)</text>
        {[
          { lbl: '3° Tertiary', sub: 'Most stable', x: 26, w: 76, col: '#34D399' },
          { lbl: '2° Secondary', sub: 'Moderate', x: 112, w: 76, col: '#38BDF8' },
          { lbl: '1° Primary', sub: 'Less stable', x: 198, w: 76, col: '#F59E0B' },
          { lbl: 'CH₃⁺ Methyl', sub: 'Least stable', x: 284, w: 76, col: '#EF4444' },
        ].map((c) => (
          <g key={c.lbl}>
            <rect x={c.x} y="68" width={c.w} height="48" rx="8" fill={c.col} fillOpacity="0.22" stroke={c.col} strokeWidth="1.8" />
            <text x={c.x + c.w / 2} y="89" fontSize="8.8" fill={c.col} textAnchor="middle" fontWeight="bold">{c.lbl}</text>
            <text x={c.x + c.w / 2} y="104" fontSize="7.8" fill="#CBD5E1" textAnchor="middle">{c.sub}</text>
          </g>
        ))}
        <text x="190" y="130" fontSize="9" fill="#94A3B8" textAnchor="middle">Hyperconjugation &amp; +I effect stabilize 3° &gt; 2° &gt; 1° &gt; CH₃⁺</text>
      </svg>
    </div>
  );
}

function HydrocarbonsRingDiagram() {
  const [mol, setMol] = useState<'alkane' | 'alkene' | 'alkyne' | 'benzene'>('benzene');
  const data = {
    alkane: { name: 'Ethane (C₂H₆)', bond: 'C–C (154 pm)', hyb: 'sp³ · 109.5°', txt: 'Single σ bond; saturated' },
    alkene: { name: 'Ethene (C₂H₄)', bond: 'C=C (134 pm)', hyb: 'sp² · 120°', txt: '1σ + 1π; undergoes addition' },
    alkyne: { name: 'Ethyne (C₂H₂)', bond: 'C≡C (120 pm)', hyb: 'sp · 180°', txt: '1σ + 2π; linear geometry' },
    benzene: { name: 'Benzene (C₆H₆)', bond: 'All equal (139 pm)', hyb: 'sp² · 6π e⁻', txt: 'Aromatic (Hückel 4n+2 = 6)' },
  }[mol];

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className={`md:col-span-3 ${stageCls}`}>
        <svg viewBox="0 0 320 175" className="w-full h-40">
          <text x="160" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">{data.name}</text>
          {mol === 'benzene' ? (
            <>
              <polygon points="160,40 208,68 208,120 160,148 112,120 112,68" fill="none" stroke="#A78BFA" strokeWidth="3" />
              <circle cx="160" cy="94" r="28" fill="none" stroke="#F59E0B" strokeWidth="2.4" strokeDasharray="6 4" />
            </>
          ) : (
            <>
              <line x1="110" y1="92" x2="210" y2="92" stroke="#38BDF8" strokeWidth="3.5" />
              {(mol === 'alkene' || mol === 'alkyne') && <line x1="110" y1="80" x2="210" y2="80" stroke="#A78BFA" strokeWidth="2.5" />}
              {mol === 'alkyne' && <line x1="110" y1="104" x2="210" y2="104" stroke="#A78BFA" strokeWidth="2.5" />}
              <circle cx="110" cy="92" r="16" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
              <circle cx="210" cy="92" r="16" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
              <text x="110" y="96" fontSize="12" fill="#FFFFFF" textAnchor="middle" fontWeight="bold">C</text>
              <text x="210" y="96" fontSize="12" fill="#FFFFFF" textAnchor="middle" fontWeight="bold">C</text>
            </>
          )}
          <text x="160" y="166" fontSize="9" fill="#94A3B8" textAnchor="middle">{data.bond}  ·  {data.hyb}</text>
        </svg>
      </div>
      <div className="md:col-span-2 space-y-2.5 text-xs">
        <div className="grid grid-cols-2 gap-1.5">
          {(['alkane', 'alkene', 'alkyne', 'benzene'] as const).map((k) => (
            <button key={k} type="button" onClick={() => setMol(k)} className={`${btnCls(mol === k, 'bg-violet-600 text-white')} capitalize`}>{k}</button>
          ))}
        </div>
        <p className="text-slate-600 dark:text-slate-300">{data.txt}</p>
      </div>
    </div>
  );
}

function SoapMicelleDiagram() {
  return (
    <div className={stageCls}>
      <svg viewBox="0 0 380 165" className="w-full h-40">
        <text x="190" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">Soap Micelle Cleansing Action (Emulsifying Grease)</text>
        <circle cx="190" cy="92" r="22" fill="#F59E0B" />
        <text x="190" y="95" fontSize="9" fill="#060913" textAnchor="middle" fontWeight="bold">Oil</text>
        {Array.from({ length: 12 }, (_, i) => {
          const rad = (i * 30 * Math.PI) / 180;
          const x1 = 190 + 24 * Math.cos(rad);
          const y1 = 92 + 24 * Math.sin(rad);
          const x2 = 190 + 50 * Math.cos(rad);
          const y2 = 92 + 50 * Math.sin(rad);
          return (
            <g key={i}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#94A3B8" strokeWidth="2.4" />
              <circle cx={x2} cy={y2} r="6.5" fill="#38BDF8" />
            </g>
          );
        })}
        <text x="86" y="64" fontSize="8.5" fill="#38BDF8" textAnchor="middle">Hydrophilic head (COO⁻Na⁺)</text>
        <text x="294" y="124" fontSize="8.5" fill="#94A3B8" textAnchor="middle">Hydrophobic tail (R)</text>
        <text x="190" y="156" fontSize="9" fill="#94A3B8" textAnchor="middle">Tails dissolve oil; polar heads pull droplet away into water</text>
      </svg>
    </div>
  );
}
