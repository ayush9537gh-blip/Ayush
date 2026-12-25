import { useState } from 'react';
import { isValidSafeUrl } from '../lib/gamification';
import { renderPhysicsChemDiagram } from './DiagramsPhysicsChem';
import { renderMathsBioDiagram } from './DiagramsMathsBio';

interface DiagramProps {
  diagramKey?: string;
  caption?: string;
  imageUrl?: string;
}

export function InteractiveDiagram({ diagramKey, caption, imageUrl }: DiagramProps) {
  if (imageUrl && isValidSafeUrl(imageUrl)) {
    return (
      <figure className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] overflow-hidden">
        <img
          src={imageUrl}
          alt={caption || 'Educational diagram'}
          referrerPolicy="no-referrer"
          loading="lazy"
          className="w-full max-h-80 object-contain bg-slate-950/30 p-3"
        />
        {caption && (
          <figcaption className="px-4 py-3 text-xs text-slate-600 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800">
            {caption}
          </figcaption>
        )}
      </figure>
    );
  }

  let body: React.ReactNode = null;
  switch (diagramKey) {
    case 'si-dimensions':
      body = <DimensionalBuilder />;
      break;
    case 'vector-addition':
      body = <VectorParallelogram />;
      break;
    case 'projectile-motion':
      body = <ProjectileLab />;
      break;
    case 'bohr-atom':
      body = <BohrAtomModel />;
      break;
    case 'vsepr-shapes':
      body = <VseprGeometry />;
      break;
    case 'unit-circle':
      body = <UnitCircleExplorer />;
      break;
    case 'argand-plane':
      body = <ArgandPlaneExplorer />;
      break;
    case 'plant-cell':
      body = <PlantCellInspector />;
      break;
    case 'mitosis-stages':
      body = <MitosisStepper />;
      break;
    case 'stress-strain':
      body = <StressStrainCurve />;
      break;
    case 'ohm-circuit':
      body = <OhmCircuitLab />;
      break;
    case 'straight-line':
      body = <StraightLinePlotter />;
      break;
    case 'conic-sections':
      body = <ConicSectionExplorer />;
      break;
    case 'periodic-trends':
      body = <PeriodicTrendsExplorer />;
      break;
    case 'equilibrium-lab':
      body = <EquilibriumShiftLab />;
      break;
    case 'photosynthesis-cycle':
      body = <PhotosynthesisCycleLab />;
      break;
    case 'nephron-efp':
      body = <NephronEfpLab />;
      break;
    default: {
      const extended = renderPhysicsChemDiagram(diagramKey) ?? renderMathsBioDiagram(diagramKey);
      if (!extended) return null;
      body = extended;
      break;
    }
  }

  return (
    <figure className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] p-4 sm:p-5">
      {body}
      {caption && (
        <figcaption className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800/80 text-xs text-slate-600 dark:text-slate-400">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/* ---------------- PHYSICS: DIMENSIONAL BUILDER ---------------- */
const KNOWN_DIMS: Record<string, { name: string; unit: string }> = {
  '0,1,-1': { name: 'Velocity / Speed', unit: 'm·s⁻¹' },
  '0,1,-2': { name: 'Acceleration', unit: 'm·s⁻²' },
  '1,1,-1': { name: 'Linear Momentum', unit: 'kg·m·s⁻¹' },
  '1,1,-2': { name: 'Force', unit: 'newton (N)' },
  '1,2,-2': { name: 'Work / Energy / Torque', unit: 'joule (J)' },
  '1,2,-3': { name: 'Power', unit: 'watt (W)' },
  '1,-1,-2': { name: 'Pressure / Stress', unit: 'pascal (Pa)' },
  '1,-3,0': { name: 'Density', unit: 'kg·m⁻³' },
};

function DimensionalBuilder() {
  const [m, setM] = useState(1);
  const [l, setL] = useState(1);
  const [t, setT] = useState(-2);
  const key = `${m},${l},${t}`;
  const match = KNOWN_DIMS[key];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">Interactive Dimensional Formula</p>
          <p className="font-mono text-2xl font-bold text-slate-900 dark:text-slate-50 tabular-nums mt-0.5">
            [L<sup>{l}</sup> M<sup>{m}</sup> T<sup>{t}</sup>]
          </p>
        </div>
        <div className="text-left sm:text-right">
          <p className="text-sm font-semibold text-sky-600 dark:text-sky-400">
            {match ? match.name : 'Custom Derived Quantity'}
          </p>
          <p className="font-mono text-xs text-slate-600 dark:text-slate-400">
            {match ? `SI Unit: ${match.unit}` : 'Try (1,1,-2) Force or (1,2,-2) Work'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <label className="block space-y-1.5">
          <span className="flex justify-between text-xs text-slate-600 dark:text-slate-300">
            <span>Length power (L)</span>
            <span className="font-mono tabular-nums">{l}</span>
          </span>
          <input type="range" min={-3} max={3} step={1} value={l} onChange={(e) => setL(Number(e.target.value))} className="w-full accent-sky-500" />
        </label>
        <label className="block space-y-1.5">
          <span className="flex justify-between text-xs text-slate-600 dark:text-slate-300">
            <span>Mass power (M)</span>
            <span className="font-mono tabular-nums">{m}</span>
          </span>
          <input type="range" min={0} max={2} step={1} value={m} onChange={(e) => setM(Number(e.target.value))} className="w-full accent-sky-500" />
        </label>
        <label className="block space-y-1.5">
          <span className="flex justify-between text-xs text-slate-600 dark:text-slate-300">
            <span>Time power (T)</span>
            <span className="font-mono tabular-nums">{t}</span>
          </span>
          <input type="range" min={-3} max={0} step={1} value={t} onChange={(e) => setT(Number(e.target.value))} className="w-full accent-sky-500" />
        </label>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { label: 'Velocity', v: [0, 1, -1] },
          { label: 'Force', v: [1, 1, -2] },
          { label: 'Energy', v: [1, 2, -2] },
          { label: 'Power', v: [1, 2, -3] },
          { label: 'Pressure', v: [1, -1, -2] },
        ].map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => {
              setM(preset.v[0]);
              setL(preset.v[1]);
              setT(preset.v[2]);
            }}
            className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-sky-500/20 hover:text-sky-600 dark:hover:text-sky-300 transition-colors cursor-pointer"
          >
            {preset.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------------- PHYSICS: VECTOR PARALLELOGRAM ---------------- */
function VectorParallelogram() {
  const [p] = useState(6);
  const [q, setQ] = useState(8);
  const [angle, setAngle] = useState(60);
  const rad = (angle * Math.PI) / 180;
  const r = Math.sqrt(p * p + q * q + 2 * p * q * Math.cos(rad));
  const alpha = (Math.atan2(q * Math.sin(rad), p + q * Math.cos(rad)) * 180) / Math.PI;

  const ox = 85;
  const oy = 175;
  const scale = 11;
  const px = ox + p * scale;
  const py = oy;
  const qx = ox + q * Math.cos(rad) * scale;
  const qy = oy - q * Math.sin(rad) * scale;
  const rx = px + (qx - ox);
  const ry = py + (qy - oy);

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className="md:col-span-3">
        <svg viewBox="0 0 320 210" className="w-full h-48 rounded-xl bg-slate-100 dark:bg-[#070B16]">
          <defs>
            <marker id="arrSky" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#38BDF8" />
            </marker>
            <marker id="arrGold" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#F59E0B" />
            </marker>
            <marker id="arrViolet" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#A78BFA" />
            </marker>
          </defs>
          <line x1={px} y1={py} x2={rx} y2={ry} stroke="#64748B" strokeWidth="1" strokeDasharray="4 4" />
          <line x1={qx} y1={qy} x2={rx} y2={ry} stroke="#64748B" strokeWidth="1" strokeDasharray="4 4" />
          <line x1={ox} y1={oy} x2={px} y2={py} stroke="#38BDF8" strokeWidth="3" markerEnd="url(#arrSky)" />
          <line x1={ox} y1={oy} x2={qx} y2={qy} stroke="#A78BFA" strokeWidth="3" markerEnd="url(#arrViolet)" />
          <line x1={ox} y1={oy} x2={rx} y2={ry} stroke="#F59E0B" strokeWidth="3.2" markerEnd="url(#arrGold)" />
          <circle cx={ox} cy={oy} r="3.5" fill="#F8FAFC" />
          <text x={(ox + px) / 2} y={oy + 18} fontSize="11" fill="#38BDF8" textAnchor="middle">P = {p} N</text>
          <text x={qx - 12} y={qy - 8} fontSize="11" fill="#A78BFA" textAnchor="end">Q = {q} N</text>
          <text x={rx + 6} y={Math.max(18, ry - 4)} fontSize="11" fill="#F59E0B">R = {r.toFixed(1)} N</text>
        </svg>
      </div>
      <div className="md:col-span-2 space-y-3">
        <div className="space-y-1 text-xs">
          <div className="flex justify-between font-mono tabular-nums">
            <span className="text-slate-500 dark:text-slate-400">Resultant R</span>
            <span className="text-amber-500 font-semibold">{r.toFixed(2)} N</span>
          </div>
          <div className="flex justify-between font-mono tabular-nums">
            <span className="text-slate-500 dark:text-slate-400">Direction α</span>
            <span className="text-slate-900 dark:text-slate-100">{alpha.toFixed(1)}°</span>
          </div>
        </div>
        <label className="block space-y-1">
          <span className="flex justify-between text-xs text-slate-600 dark:text-slate-300">
            <span>Vector Q (N)</span>
            <span className="font-mono tabular-nums">{q}</span>
          </span>
          <input type="range" min={2} max={10} step={1} value={q} onChange={(e) => setQ(Number(e.target.value))} className="w-full accent-violet-500" />
        </label>
        <label className="block space-y-1">
          <span className="flex justify-between text-xs text-slate-600 dark:text-slate-300">
            <span>Angle θ</span>
            <span className="font-mono tabular-nums">{angle}°</span>
          </span>
          <input type="range" min={0} max={165} step={5} value={angle} onChange={(e) => setAngle(Number(e.target.value))} className="w-full accent-amber-500" />
        </label>
      </div>
    </div>
  );
}

/* ---------------- PHYSICS: PROJECTILE MOTION ---------------- */
function ProjectileLab() {
  const [speed, setSpeed] = useState(20);
  const [angle, setAngle] = useState(45);
  const g = 10;
  const rad = (angle * Math.PI) / 180;
  const tFlight = (2 * speed * Math.sin(rad)) / g;
  const maxH = (speed * speed * Math.sin(rad) * Math.sin(rad)) / (2 * g);
  const range = (speed * speed * Math.sin(2 * rad)) / g;

  const maxPlotX = 95;
  const maxPlotY = 48;
  const points: string[] = [];
  for (let i = 0; i <= 32; i++) {
    const t = (tFlight * i) / 32;
    const x = speed * Math.cos(rad) * t;
    const y = speed * Math.sin(rad) * t - 0.5 * g * t * t;
    const sx = 24 + (x / maxPlotX) * 280;
    const sy = 176 - (Math.max(0, y) / maxPlotY) * 145;
    points.push(`${sx.toFixed(1)},${sy.toFixed(1)}`);
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className="md:col-span-3">
        <svg viewBox="0 0 320 200" className="w-full h-48 rounded-xl bg-slate-100 dark:bg-[#070B16]">
          <line x1="24" y1="176" x2="306" y2="176" stroke="#475569" strokeWidth="1.5" />
          <line x1="24" y1="20" x2="24" y2="176" stroke="#475569" strokeWidth="1.5" />
          <polyline fill="none" stroke="#38BDF8" strokeWidth="2.8" points={points.join(' ')} />
          <circle cx="24" cy="176" r="4" fill="#F59E0B" />
          <text x="165" y="193" fontSize="10" fill="#94A3B8" textAnchor="middle">Horizontal distance (m)</text>
          <text x="296" y="28" fontSize="10" fill="#F59E0B" textAnchor="end">g = 10 m/s²</text>
        </svg>
      </div>
      <div className="md:col-span-2 space-y-3">
        <div className="grid grid-cols-3 gap-2 text-center font-mono tabular-nums text-xs">
          <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800/70">
            <p className="text-[10px] text-slate-500 dark:text-slate-400">Range</p>
            <p className="font-semibold text-sky-600 dark:text-sky-400">{range.toFixed(1)}m</p>
          </div>
          <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800/70">
            <p className="text-[10px] text-slate-500 dark:text-slate-400">Height</p>
            <p className="font-semibold text-amber-600 dark:text-amber-400">{maxH.toFixed(1)}m</p>
          </div>
          <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800/70">
            <p className="text-[10px] text-slate-500 dark:text-slate-400">Time</p>
            <p className="font-semibold text-slate-900 dark:text-slate-100">{tFlight.toFixed(1)}s</p>
          </div>
        </div>
        <label className="block space-y-1">
          <span className="flex justify-between text-xs text-slate-600 dark:text-slate-300">
            <span>Launch speed u</span>
            <span className="font-mono tabular-nums">{speed} m/s</span>
          </span>
          <input type="range" min={10} max={30} step={2} value={speed} onChange={(e) => setSpeed(Number(e.target.value))} className="w-full accent-sky-500" />
        </label>
        <label className="block space-y-1">
          <span className="flex justify-between text-xs text-slate-600 dark:text-slate-300">
            <span>Angle θ</span>
            <span className="font-mono tabular-nums">{angle}°</span>
          </span>
          <input type="range" min={15} max={75} step={5} value={angle} onChange={(e) => setAngle(Number(e.target.value))} className="w-full accent-amber-500" />
        </label>
      </div>
    </div>
  );
}

/* ---------------- CHEMISTRY: BOHR ATOM ---------------- */
function BohrAtomModel() {
  const [n, setN] = useState(2);
  const energy = -13.6 / (n * n);
  const radius = 0.529 * n * n;
  const shellNames = ['', 'K', 'L', 'M', 'N', 'O'];

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className="md:col-span-3 flex justify-center bg-slate-100 dark:bg-[#070B16] rounded-xl py-2">
        <svg viewBox="0 0 220 220" className="w-48 h-48">
          {[1, 2, 3, 4, 5].map((shell) => (
            <circle
              key={shell}
              cx="110"
              cy="110"
              r={shell * 18 + 8}
              fill="none"
              stroke={shell === n ? '#A78BFA' : '#334155'}
              strokeWidth={shell === n ? '2.4' : '1'}
              strokeDasharray={shell === n ? undefined : '3 3'}
            />
          ))}
          <circle cx="110" cy="110" r="11" fill="#F59E0B" />
          <text x="110" y="114" fontSize="10" fontWeight="bold" fill="#060913" textAnchor="middle">+</text>
          <circle cx={110 + (n * 18 + 8)} cy="110" r="5.5" fill="#38BDF8" />
        </svg>
      </div>
      <div className="md:col-span-2 space-y-3">
        <div className="space-y-1.5 text-xs font-mono tabular-nums">
          <div className="flex justify-between">
            <span className="text-slate-500 dark:text-slate-400">Shell</span>
            <span className="text-violet-600 dark:text-violet-400 font-semibold">n = {n} ({shellNames[n]}-shell)</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500 dark:text-slate-400">Energy Eₙ</span>
            <span className="text-slate-900 dark:text-slate-100 font-semibold">{energy.toFixed(2)} eV</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500 dark:text-slate-400">Radius rₙ</span>
            <span className="text-amber-600 dark:text-amber-400 font-semibold">{radius.toFixed(2)} Å</span>
          </div>
        </div>
        <div className="flex gap-1.5">
          {[1, 2, 3, 4, 5].map((shell) => (
            <button
              key={shell}
              type="button"
              onClick={() => setN(shell)}
              className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                n === shell
                  ? 'bg-violet-600 text-white'
                  : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-violet-500/20'
              }`}
            >
              n={shell}
            </button>
          ))}
        </div>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          Drop to n=1 emits Lyman (UV). Drop to n=2 emits Balmer (Visible light).
        </p>
      </div>
    </div>
  );
}

/* ---------------- CHEMISTRY: VSEPR SHAPES ---------------- */
const VSEPR_DATA = [
  { key: 'linear', name: 'Linear (CO₂)', angle: '180°', bp: 2, lp: 0, atoms: [{ x: 45, y: 90, l: 'O' }, { x: 175, y: 90, l: 'O' }], center: 'C' },
  { key: 'trigonal', name: 'Trigonal Planar (BF₃)', angle: '120°', bp: 3, lp: 0, atoms: [{ x: 110, y: 30, l: 'F' }, { x: 52, y: 128, l: 'F' }, { x: 168, y: 128, l: 'F' }], center: 'B' },
  { key: 'tetra', name: 'Tetrahedral (CH₄)', angle: '109.5°', bp: 4, lp: 0, atoms: [{ x: 110, y: 28, l: 'H' }, { x: 52, y: 125, l: 'H' }, { x: 168, y: 125, l: 'H' }, { x: 138, y: 152, l: 'H' }], center: 'C' },
  { key: 'bent', name: 'Bent / V-Shape (H₂O)', angle: '104.5°', bp: 2, lp: 2, atoms: [{ x: 64, y: 128, l: 'H' }, { x: 156, y: 128, l: 'H' }], center: 'O' },
];

function VseprGeometry() {
  const [selected, setSelected] = useState('bent');
  const shape = VSEPR_DATA.find((d) => d.key === selected) || VSEPR_DATA[0];

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className="md:col-span-3 flex justify-center bg-slate-100 dark:bg-[#070B16] rounded-xl py-2">
        <svg viewBox="0 0 220 180" className="w-56 h-44">
          {shape.atoms.map((a, idx) => (
            <g key={idx}>
              <line x1="110" y1="90" x2={a.x} y2={a.y} stroke="#94A3B8" strokeWidth="3.5" />
              <circle cx={a.x} cy={a.y} r="15" fill="#38BDF8" />
              <text x={a.x} y={a.y + 4} fontSize="12" fontWeight="bold" fill="#060913" textAnchor="middle">{a.l}</text>
            </g>
          ))}
          {shape.lp > 0 && (
            <>
              <ellipse cx="90" cy="54" rx="14" ry="8" fill="#F59E0B" opacity="0.35" transform="rotate(-35 90 54)" />
              <ellipse cx="130" cy="54" rx="14" ry="8" fill="#F59E0B" opacity="0.35" transform="rotate(35 130 54)" />
            </>
          )}
          <circle cx="110" cy="90" r="19" fill="#7C3AED" />
          <text x="110" y="95" fontSize="14" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">{shape.center}</text>
        </svg>
      </div>
      <div className="md:col-span-2 space-y-3">
        <div className="text-xs space-y-1">
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{shape.name}</p>
          <p className="font-mono text-amber-600 dark:text-amber-400">Bond angle: {shape.angle}</p>
          <p className="text-slate-500 dark:text-slate-400">Bond pairs: {shape.bp} · Lone pairs: {shape.lp}</p>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {VSEPR_DATA.map((d) => (
            <button
              key={d.key}
              type="button"
              onClick={() => setSelected(d.key)}
              className={`px-2.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                selected === d.key
                  ? 'bg-violet-600 text-white'
                  : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              {d.name.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------- MATHS I: UNIT CIRCLE ---------------- */
function UnitCircleExplorer() {
  const [deg, setDeg] = useState(60);
  const rad = (deg * Math.PI) / 180;
  const x = Math.cos(rad);
  const y = Math.sin(rad);
  const cx = 110;
  const cy = 110;
  const r = 74;
  const px = cx + x * r;
  const py = cy - y * r;
  const quad = deg === 0 || deg === 90 || deg === 180 || deg === 270 || deg === 360
    ? 'Axis'
    : deg < 90
      ? 'Quadrant I (All +)'
      : deg < 180
        ? 'Quadrant II (Sin +)'
        : deg < 270
          ? 'Quadrant III (Tan +)'
          : 'Quadrant IV (Cos +)';

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className="md:col-span-3 flex justify-center bg-slate-100 dark:bg-[#070B16] rounded-xl py-2">
        <svg viewBox="0 0 220 220" className="w-48 h-48">
          <line x1="20" y1={cy} x2="200" y2={cy} stroke="#475569" strokeWidth="1.2" />
          <line x1={cx} y1="20" x2={cx} y2="200" stroke="#475569" strokeWidth="1.2" />
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="#64748B" strokeWidth="1.4" />
          <line x1={cx} y1={cy} x2={px} y2={cy} stroke="#38BDF8" strokeWidth="2.5" />
          <line x1={px} y1={cy} x2={px} y2={py} stroke="#F59E0B" strokeWidth="2.5" />
          <line x1={cx} y1={cy} x2={px} y2={py} stroke="#F8FAFC" strokeWidth="2" />
          <circle cx={px} cy={py} r="5" fill="#F59E0B" />
        </svg>
      </div>
      <div className="md:col-span-2 space-y-3 text-xs">
        <p className="font-semibold text-amber-600 dark:text-amber-400">{quad}</p>
        <div className="space-y-1 font-mono tabular-nums">
          <div className="flex justify-between"><span className="text-slate-500">Radians</span><span>{rad.toFixed(2)} rad</span></div>
          <div className="flex justify-between"><span className="text-sky-500">cos θ (x)</span><span>{x.toFixed(3)}</span></div>
          <div className="flex justify-between"><span className="text-amber-500">sin θ (y)</span><span>{y.toFixed(3)}</span></div>
        </div>
        <label className="block space-y-1">
          <span className="flex justify-between text-slate-600 dark:text-slate-300">
            <span>Angle θ</span>
            <span className="font-mono tabular-nums">{deg}°</span>
          </span>
          <input type="range" min={0} max={360} step={5} value={deg} onChange={(e) => setDeg(Number(e.target.value))} className="w-full accent-amber-500" />
        </label>
      </div>
    </div>
  );
}

/* ---------------- MATHS II: ARGAND PLANE ---------------- */
function ArgandPlaneExplorer() {
  const [a, setA] = useState(3);
  const [b, setB] = useState(4);
  const mod = Math.sqrt(a * a + b * b);
  const cx = 110;
  const cy = 110;
  const scale = 14;
  const zx = cx + a * scale;
  const zy = cy - b * scale;
  const cyy = cy + b * scale;

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className="md:col-span-3 flex justify-center bg-slate-100 dark:bg-[#070B16] rounded-xl py-2">
        <svg viewBox="0 0 220 220" className="w-48 h-48">
          <line x1="16" y1={cy} x2="204" y2={cy} stroke="#475569" strokeWidth="1.2" />
          <line x1={cx} y1="16" x2={cx} y2="204" stroke="#475569" strokeWidth="1.2" />
          <line x1={cx} y1={cy} x2={zx} y2={zy} stroke="#60A5FA" strokeWidth="2.8" />
          <line x1={cx} y1={cy} x2={zx} y2={cyy} stroke="#A78BFA" strokeWidth="1.6" strokeDasharray="4 3" />
          <circle cx={zx} cy={zy} r="5.5" fill="#60A5FA" />
          <circle cx={zx} cy={cyy} r="4.5" fill="#A78BFA" />
          <text x={zx + 7} y={zy - 4} fontSize="10" fill="#60A5FA">z</text>
          <text x={zx + 7} y={cyy + 10} fontSize="10" fill="#A78BFA">z̄</text>
          <text x="196" y={cy - 6} fontSize="9" fill="#94A3B8" textAnchor="end">Re</text>
          <text x={cx + 6} y="24" fontSize="9" fill="#94A3B8">Im</text>
        </svg>
      </div>
      <div className="md:col-span-2 space-y-3 text-xs">
        <div className="space-y-1 font-mono tabular-nums">
          <div className="flex justify-between"><span className="text-blue-500">z</span><span>{a} {b >= 0 ? '+' : '−'} {Math.abs(b)}i</span></div>
          <div className="flex justify-between"><span className="text-violet-500">z̄</span><span>{a} {b >= 0 ? '−' : '+'} {Math.abs(b)}i</span></div>
          <div className="flex justify-between"><span className="text-slate-500">Modulus |z|</span><span className="font-semibold">{mod.toFixed(2)}</span></div>
        </div>
        <label className="block space-y-1">
          <span className="flex justify-between"><span>Real (a)</span><span className="font-mono tabular-nums">{a}</span></span>
          <input type="range" min={-5} max={5} step={1} value={a} onChange={(e) => setA(Number(e.target.value))} className="w-full accent-blue-500" />
        </label>
        <label className="block space-y-1">
          <span className="flex justify-between"><span>Imaginary (b)</span><span className="font-mono tabular-nums">{b}</span></span>
          <input type="range" min={-5} max={5} step={1} value={b} onChange={(e) => setB(Number(e.target.value))} className="w-full accent-violet-500" />
        </label>
      </div>
    </div>
  );
}

/* ---------------- BIOLOGY: PLANT CELL INSPECTOR ---------------- */
const ORGANELLES = [
  { id: 'nucleus', name: 'Nucleus', membrane: 'Double membrane', role: 'Stores DNA chromatin and regulates gene expression and cell division.' },
  { id: 'mitochondria', name: 'Mitochondrion', membrane: 'Double membrane', role: 'Generates ATP through aerobic respiration; has its own circular DNA.' },
  { id: 'chloroplast', name: 'Chloroplast', membrane: 'Double membrane', role: 'Plant plastid containing chlorophyll to convert sunlight into chemical glucose.' },
  { id: 'vacuole', name: 'Central Vacuole', membrane: 'Single (tonoplast)', role: 'Maintains turgor pressure, stores water, ions, and dissolved nutrients.' },
  { id: 'wall', name: 'Cell Wall', membrane: 'Rigid cellulose layer', role: 'Provides mechanical protection, defined shape, and prevents osmotic bursting.' },
];

function PlantCellInspector() {
  const [active, setActive] = useState('nucleus');
  const item = ORGANELLES.find((o) => o.id === active) || ORGANELLES[0];

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className="md:col-span-3 flex justify-center bg-slate-100 dark:bg-[#070B16] rounded-xl py-2">
        <svg viewBox="0 0 260 190" className="w-64 h-44">
          <rect
            x="16" y="16" width="228" height="158" rx="22"
            fill="#064E3B" fillOpacity="0.35"
            stroke={active === 'wall' ? '#F59E0B' : '#34D399'}
            strokeWidth={active === 'wall' ? '5' : '3'}
            className="cursor-pointer"
            onClick={() => setActive('wall')}
          />
          <ellipse
            cx="158" cy="100" rx="52" ry="44"
            fill="#38BDF8" fillOpacity={active === 'vacuole' ? 0.55 : 0.25}
            stroke={active === 'vacuole' ? '#F59E0B' : '#38BDF8'}
            strokeWidth="2"
            className="cursor-pointer"
            onClick={() => setActive('vacuole')}
          />
          <circle
            cx="78" cy="96" r="28"
            fill="#7C3AED" fillOpacity={active === 'nucleus' ? 0.85 : 0.55}
            stroke={active === 'nucleus' ? '#F59E0B' : '#C4B5FD'}
            strokeWidth="2"
            className="cursor-pointer"
            onClick={() => setActive('nucleus')}
          />
          <ellipse
            cx="72" cy="48" rx="18" ry="9"
            fill="#10B981"
            stroke={active === 'chloroplast' ? '#F59E0B' : 'none'}
            strokeWidth="2"
            className="cursor-pointer"
            onClick={() => setActive('chloroplast')}
          />
          <ellipse
            cx="102" cy="144" rx="17" ry="8"
            fill="#F97316"
            stroke={active === 'mitochondria' ? '#F59E0B' : 'none'}
            strokeWidth="2"
            className="cursor-pointer"
            onClick={() => setActive('mitochondria')}
          />
          <text x="78" y="100" fontSize="9" fill="#FFFFFF" textAnchor="middle" pointerEvents="none">Nucleus</text>
          <text x="158" y="104" fontSize="9" fill="#E0F2FE" textAnchor="middle" pointerEvents="none">Vacuole</text>
        </svg>
      </div>
      <div className="md:col-span-2 space-y-3">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">{item.name}</p>
          <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{item.membrane}</p>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{item.role}</p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {ORGANELLES.map((o) => (
            <button
              key={o.id}
              type="button"
              onClick={() => setActive(o.id)}
              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium cursor-pointer transition-colors ${
                active === o.id
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              {o.name.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------- BIOLOGY: MITOSIS STEPPER ---------------- */
const MITOSIS_PHASES = [
  { name: 'Prophase', detail: 'Chromatin condenses into visible X-shaped chromosomes; spindle fibers form and nuclear membrane dissolves.' },
  { name: 'Metaphase', detail: 'Chromosomes align tightly along the central equatorial metaphase plate — ideal for karyotyping.' },
  { name: 'Anaphase', detail: 'Centromeres split and identical sister chromatids are pulled to opposite poles.' },
  { name: 'Telophase', detail: 'Nuclear envelopes reform around both poles, chromatin uncoils, and cytokinesis begins.' },
];

function MitosisStepper() {
  const [idx, setIdx] = useState(0);
  const phase = MITOSIS_PHASES[idx];

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className="md:col-span-3 flex justify-center bg-slate-100 dark:bg-[#070B16] rounded-xl py-2">
        <svg viewBox="0 0 260 170" className="w-60 h-40">
          {idx < 3 ? (
            <ellipse cx="130" cy="85" rx="92" ry="62" fill="none" stroke="#34D399" strokeWidth="2.5" />
          ) : (
            <>
              <ellipse cx="82" cy="85" rx="52" ry="44" fill="none" stroke="#34D399" strokeWidth="2.5" />
              <ellipse cx="178" cy="85" rx="52" ry="44" fill="none" stroke="#34D399" strokeWidth="2.5" />
            </>
          )}
          {idx === 0 && (
            <>
              <circle cx="130" cy="85" r="34" fill="none" stroke="#A78BFA" strokeDasharray="5 4" strokeWidth="1.5" />
              <path d="M115 70 L125 82 M125 70 L115 82 M138 78 L148 90 M148 78 L138 90 M120 96 L130 108 M130 96 L120 108" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
            </>
          )}
          {idx === 1 && (
            <>
              <line x1="130" y1="24" x2="130" y2="146" stroke="#475569" strokeDasharray="3 3" />
              {[58, 85, 112].map((y) => (
                <path key={y} d={`M122 ${y - 6} L138 ${y + 6} M138 ${y - 6} L122 ${y + 6}`} stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
              ))}
            </>
          )}
          {idx === 2 && (
            <>
              {[62, 85, 108].map((y) => (
                <g key={y}>
                  <line x1="68" y1={y} x2="88" y2={y} stroke="#F59E0B" strokeWidth="3.2" strokeLinecap="round" />
                  <line x1="172" y1={y} x2="192" y2={y} stroke="#38BDF8" strokeWidth="3.2" strokeLinecap="round" />
                </g>
              ))}
            </>
          )}
          {idx === 3 && (
            <>
              <circle cx="82" cy="85" r="20" fill="#7C3AED" fillOpacity="0.4" stroke="#C4B5FD" strokeWidth="1.5" />
              <circle cx="178" cy="85" r="20" fill="#7C3AED" fillOpacity="0.4" stroke="#C4B5FD" strokeWidth="1.5" />
            </>
          )}
        </svg>
      </div>
      <div className="md:col-span-2 space-y-3">
        <div>
          <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
            Stage {idx + 1}: {phase.name}
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">{phase.detail}</p>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {MITOSIS_PHASES.map((p, i) => (
            <button
              key={p.name}
              type="button"
              onClick={() => setIdx(i)}
              className={`px-2.5 py-2 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                idx === i
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              {i + 1}. {p.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------- PHYSICS: STRESS-STRAIN CURVE ---------------- */
function StressStrainCurve() {
  const [step, setStep] = useState(25);
  // Piecewise curve points on SVG 320x200 (origin at 38,168)
  const getPoint = (s: number) => {
    const t = s / 100;
    if (t <= 0.3) {
      // Proportional linear region O -> A
      const k = t / 0.3;
      return { x: 38 + k * 60, y: 168 - k * 82, zone: 'Proportional Limit (O–A)', detail: 'Hooke’s law holds strictly: stress ∝ strain. Wire returns to original length.' };
    }
    if (t <= 0.45) {
      // Elastic limit / Yield point A -> B
      const k = (t - 0.3) / 0.15;
      return { x: 98 + k * 28, y: 86 - k * 14 + k * k * 6, zone: 'Yield Point (A–B)', detail: 'Elastic limit ends; tiny extra stress triggers noticeable permanent strain.' };
    }
    if (t <= 0.8) {
      // Plastic flow to ultimate stress B -> C
      const k = (t - 0.45) / 0.35;
      return { x: 126 + k * 96, y: 78 - Math.sin(k * Math.PI * 0.5) * 34, zone: 'Plastic Region (B–C)', detail: 'Permanent deformation occurs up to ultimate tensile strength (C).' };
    }
    // Necking to fracture C -> D
    const k = (t - 0.8) / 0.2;
    return { x: 222 + k * 64, y: 44 + k * 44, zone: 'Necking & Fracture (C–D)', detail: 'Cross-section narrows rapidly until the wire snaps at fracture point D.' };
  };

  const pt = getPoint(step);
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className="md:col-span-3">
        <svg viewBox="0 0 320 200" className="w-full h-48 rounded-xl bg-slate-100 dark:bg-[#070B16]">
          <line x1="38" y1="168" x2="302" y2="168" stroke="#475569" strokeWidth="1.5" />
          <line x1="38" y1="22" x2="38" y2="168" stroke="#475569" strokeWidth="1.5" />
          <path
            d="M 38 168 L 98 86 Q 112 72 126 78 Q 174 46 222 44 L 286 88"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <circle cx="98" cy="86" r="3" fill="#94A3B8" />
          <text x="90" y="80" fontSize="10" fill="#94A3B8">A</text>
          <circle cx="126" cy="78" r="3" fill="#94A3B8" />
          <text x="122" y="68" fontSize="10" fill="#94A3B8">B</text>
          <circle cx="222" cy="44" r="3" fill="#94A3B8" />
          <text x="220" y="34" fontSize="10" fill="#94A3B8">C</text>
          <circle cx="286" cy="88" r="3" fill="#EF4444" />
          <text x="286" y="103" fontSize="10" fill="#EF4444" textAnchor="middle">D</text>
          <line x1={pt.x} y1={pt.y} x2={pt.x} y2="168" stroke="#F59E0B" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx={pt.x} cy={pt.y} r="5.5" fill="#F59E0B" stroke="#060913" strokeWidth="1.5" />
          <text x="170" y="188" fontSize="10" fill="#94A3B8" textAnchor="middle">Strain (ΔL / L)</text>
          <text x="18" y="96" fontSize="10" fill="#94A3B8" textAnchor="middle" transform="rotate(-90 18 96)">Stress (F / A)</text>
        </svg>
      </div>
      <div className="md:col-span-2 space-y-3">
        <div>
          <p className="text-sm font-semibold text-amber-600 dark:text-amber-400">{pt.zone}</p>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">{pt.detail}</p>
        </div>
        <label className="block space-y-1">
          <span className="flex justify-between text-xs text-slate-600 dark:text-slate-300">
            <span>Applied Load</span>
            <span className="font-mono tabular-nums">{step}%</span>
          </span>
          <input type="range" min={0} max={100} step={2} value={step} onChange={(e) => setStep(Number(e.target.value))} className="w-full accent-amber-500" />
        </label>
        <div className="flex flex-wrap gap-1.5">
          {[
            { label: 'Elastic (A)', v: 26 },
            { label: 'Yield (B)', v: 44 },
            { label: 'Plastic (C)', v: 78 },
            { label: 'Break (D)', v: 100 },
          ].map((b) => (
            <button
              key={b.label}
              type="button"
              onClick={() => setStep(b.v)}
              className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-amber-500/20 hover:text-amber-600 dark:hover:text-amber-300 cursor-pointer transition-colors"
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------- PHYSICS: OHM'S LAW & RESISTOR NETWORK ---------------- */
function OhmCircuitLab() {
  const [voltage, setVoltage] = useState(12);
  const [r1, setR1] = useState(4);
  const [r2, setR2] = useState(6);
  const [mode, setMode] = useState<'series' | 'parallel'>('series');

  const req = mode === 'series' ? r1 + r2 : (r1 * r2) / (r1 + r2);
  const current = voltage / req;
  const power = voltage * current;

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className="md:col-span-3">
        <svg viewBox="0 0 320 200" className="w-full h-48 rounded-xl bg-slate-100 dark:bg-[#070B16]">
          {/* Outer loop wires */}
          {mode === 'series' ? (
            <>
              <polyline points="56,148 56,56 105,56" fill="none" stroke="#38BDF8" strokeWidth="2.5" />
              <line x1="155" y1="56" x2="185" y2="56" stroke="#38BDF8" strokeWidth="2.5" />
              <polyline points="235,56 268,56 268,148 56,148" fill="none" stroke="#38BDF8" strokeWidth="2.5" />
              <rect x="105" y="42" width="50" height="28" rx="6" fill="#0F172A" stroke="#F59E0B" strokeWidth="2.2" />
              <text x="130" y="60" fontSize="11" fontWeight="bold" fill="#F59E0B" textAnchor="middle">R₁ {r1}Ω</text>
              <rect x="185" y="42" width="50" height="28" rx="6" fill="#0F172A" stroke="#A78BFA" strokeWidth="2.2" />
              <text x="210" y="60" fontSize="11" fontWeight="bold" fill="#A78BFA" textAnchor="middle">R₂ {r2}Ω</text>
            </>
          ) : (
            <>
              <polyline points="56,148 56,64 132,64" fill="none" stroke="#38BDF8" strokeWidth="2.5" />
              <line x1="92" y1="64" x2="92" y2="108" stroke="#38BDF8" strokeWidth="2.5" />
              <line x1="92" y1="108" x2="132" y2="108" stroke="#38BDF8" strokeWidth="2.5" />
              <line x1="196" y1="64" x2="268" y2="64" stroke="#38BDF8" strokeWidth="2.5" />
              <line x1="196" y1="108" x2="232" y2="108" stroke="#38BDF8" strokeWidth="2.5" />
              <line x1="232" y1="108" x2="232" y2="64" stroke="#38BDF8" strokeWidth="2.5" />
              <polyline points="268,64 268,148 56,148" fill="none" stroke="#38BDF8" strokeWidth="2.5" />
              <rect x="132" y="50" width="64" height="26" rx="6" fill="#0F172A" stroke="#F59E0B" strokeWidth="2.2" />
              <text x="164" y="67" fontSize="11" fontWeight="bold" fill="#F59E0B" textAnchor="middle">R₁ {r1}Ω</text>
              <rect x="132" y="95" width="64" height="26" rx="6" fill="#0F172A" stroke="#A78BFA" strokeWidth="2.2" />
              <text x="164" y="112" fontSize="11" fontWeight="bold" fill="#A78BFA" textAnchor="middle">R₂ {r2}Ω</text>
            </>
          )}
          {/* Battery */}
          <rect x="132" y="132" width="56" height="32" rx="8" fill="#0F172A" stroke="#10B981" strokeWidth="2" />
          <text x="160" y="152" fontSize="11" fontWeight="bold" fill="#34D399" textAnchor="middle">{voltage} V</text>
          <text x="160" y="186" fontSize="10" fill="#94A3B8" textAnchor="middle">
            I = V / R_eq = {current.toFixed(2)} A  ·  P = {power.toFixed(1)} W
          </text>
        </svg>
      </div>
      <div className="md:col-span-2 space-y-2.5 text-xs">
        <div className="flex gap-1.5">
          {(['series', 'parallel'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`flex-1 py-1.5 rounded-lg font-semibold capitalize cursor-pointer transition-colors ${
                mode === m
                  ? 'bg-sky-600 text-white'
                  : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-1.5 text-center font-mono tabular-nums">
          <div className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800/70">
            <p className="text-[10px] text-slate-500">R_eq</p>
            <p className="font-semibold text-amber-600 dark:text-amber-400">{req.toFixed(2)}Ω</p>
          </div>
          <div className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800/70">
            <p className="text-[10px] text-slate-500">I</p>
            <p className="font-semibold text-sky-600 dark:text-sky-400">{current.toFixed(2)}A</p>
          </div>
          <div className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800/70">
            <p className="text-[10px] text-slate-500">P</p>
            <p className="font-semibold text-emerald-600 dark:text-emerald-400">{power.toFixed(1)}W</p>
          </div>
        </div>
        <label className="block space-y-0.5">
          <span className="flex justify-between"><span>Voltage (V)</span><span className="font-mono tabular-nums">{voltage} V</span></span>
          <input type="range" min={3} max={24} step={1} value={voltage} onChange={(e) => setVoltage(Number(e.target.value))} className="w-full accent-emerald-500" />
        </label>
        <label className="block space-y-0.5">
          <span className="flex justify-between"><span>R₁ (Ω)</span><span className="font-mono tabular-nums">{r1} Ω</span></span>
          <input type="range" min={1} max={12} step={1} value={r1} onChange={(e) => setR1(Number(e.target.value))} className="w-full accent-amber-500" />
        </label>
        <label className="block space-y-0.5">
          <span className="flex justify-between"><span>R₂ (Ω)</span><span className="font-mono tabular-nums">{r2} Ω</span></span>
          <input type="range" min={1} max={12} step={1} value={r2} onChange={(e) => setR2(Number(e.target.value))} className="w-full accent-violet-500" />
        </label>
      </div>
    </div>
  );
}

/* ---------------- MATHS I: STRAIGHT LINE PLOTTER ---------------- */
function StraightLinePlotter() {
  const [m, setM] = useState(1);
  const [c, setC] = useState(1);
  const ox = 110;
  const oy = 110;
  const scale = 16;

  // Clip line y = mx + c inside [-6, 6]
  const x1 = -6;
  const y1 = m * x1 + c;
  const x2 = 6;
  const y2 = m * x2 + c;

  const incDeg = (() => {
    const raw = (Math.atan(m) * 180) / Math.PI;
    return raw < 0 ? raw + 180 : raw;
  })();
  const xIntercept = Math.abs(m) < 0.01 ? null : -c / m;

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className="md:col-span-3 flex justify-center bg-slate-100 dark:bg-[#070B16] rounded-xl py-2">
        <svg viewBox="0 0 220 220" className="w-48 h-48 overflow-hidden">
          {[-4, -2, 2, 4].map((g) => (
            <g key={g}>
              <line x1={ox + g * scale} y1="14" x2={ox + g * scale} y2="206" stroke="#1E293B" strokeWidth="1" />
              <line x1="14" y1={oy - g * scale} x2="206" y2={oy - g * scale} stroke="#1E293B" strokeWidth="1" />
            </g>
          ))}
          <line x1="14" y1={oy} x2="206" y2={oy} stroke="#64748B" strokeWidth="1.4" />
          <line x1={ox} y1="14" x2={ox} y2="206" stroke="#64748B" strokeWidth="1.4" />
          <line
            x1={ox + x1 * scale}
            y1={oy - y1 * scale}
            x2={ox + x2 * scale}
            y2={oy - y2 * scale}
            stroke="#38BDF8"
            strokeWidth="2.8"
          />
          <circle cx={ox} cy={oy - c * scale} r="4.5" fill="#F59E0B" />
          {xIntercept !== null && Math.abs(xIntercept) <= 5.5 && (
            <circle cx={ox + xIntercept * scale} cy={oy} r="4.5" fill="#A78BFA" />
          )}
        </svg>
      </div>
      <div className="md:col-span-2 space-y-3 text-xs">
        <p className="font-mono text-sm font-semibold text-sky-600 dark:text-sky-400">
          y = {m.toFixed(1)}x {c >= 0 ? '+' : '−'} {Math.abs(c).toFixed(1)}
        </p>
        <div className="space-y-1 font-mono tabular-nums">
          <div className="flex justify-between"><span className="text-slate-500">Inclination θ</span><span>{incDeg.toFixed(1)}°</span></div>
          <div className="flex justify-between"><span className="text-amber-500">Y-intercept c</span><span>(0, {c.toFixed(1)})</span></div>
          <div className="flex justify-between">
            <span className="text-violet-500">X-intercept</span>
            <span>{xIntercept === null ? 'None (parallel)' : `(${xIntercept.toFixed(2)}, 0)`}</span>
          </div>
        </div>
        <label className="block space-y-1">
          <span className="flex justify-between"><span>Slope (m)</span><span className="font-mono tabular-nums">{m.toFixed(1)}</span></span>
          <input type="range" min={-3} max={3} step={0.5} value={m} onChange={(e) => setM(Number(e.target.value))} className="w-full accent-sky-500" />
        </label>
        <label className="block space-y-1">
          <span className="flex justify-between"><span>Y-intercept (c)</span><span className="font-mono tabular-nums">{c.toFixed(1)}</span></span>
          <input type="range" min={-4} max={4} step={0.5} value={c} onChange={(e) => setC(Number(e.target.value))} className="w-full accent-amber-500" />
        </label>
      </div>
    </div>
  );
}

/* ---------------- MATHS I: CONIC SECTIONS ECCENTRICITY EXPLORER ---------------- */
function ConicSectionExplorer() {
  const [e, setE] = useState(0.65);
  const cx = 110;
  const cy = 110;

  // Polar conic r = p / (1 + e cos θ) with focus at origin (cx, cy)
  const p = 32;
  const buildPath = () => {
    const segs: string[] = [];
    let drawing = false;
    for (let deg = 0; deg <= 360; deg += 3) {
      const th = (deg * Math.PI) / 180;
      const denom = 1 + e * Math.cos(th);
      if (Math.abs(denom) < 0.25) {
        drawing = false;
        continue;
      }
      const r = p / denom;
      if (r < 0 || r > 125) {
        drawing = false;
        continue;
      }
      const px = cx + r * Math.cos(th);
      const py = cy - r * Math.sin(th);
      segs.push(`${drawing ? 'L' : 'M'}${px.toFixed(1)},${py.toFixed(1)}`);
      drawing = true;
    }
    return segs.join(' ');
  };

  // Directrix sits at x = +p/e from focus
  const dirX = Math.min(202, cx + p / Math.max(e, 0.25));
  const conicType =
    Math.abs(e - 1) < 0.04
      ? 'Parabola (e = 1)'
      : e < 1
        ? e <= 0.25
          ? 'Near-Circle / Ellipse'
          : 'Ellipse (0 < e < 1)'
        : Math.abs(e - Math.SQRT2) < 0.06
          ? 'Rectangular Hyperbola (e ≈ √2)'
          : 'Hyperbola (e > 1)';

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className="md:col-span-3 flex justify-center bg-slate-100 dark:bg-[#070B16] rounded-xl py-2">
        <svg viewBox="0 0 220 220" className="w-48 h-48 overflow-hidden">
          <line x1="12" y1={cy} x2="208" y2={cy} stroke="#334155" strokeWidth="1.2" />
          <line x1={cx} y1="12" x2={cx} y2="208" stroke="#334155" strokeWidth="1.2" />
          <line x1={dirX} y1="16" x2={dirX} y2="204" stroke="#A78BFA" strokeWidth="1.6" strokeDasharray="4 3" />
          <path d={buildPath()} fill="none" stroke="#38BDF8" strokeWidth="2.6" />
          <circle cx={cx} cy={cy} r="4.5" fill="#F59E0B" />
          <text x={cx - 6} y={cy + 15} fontSize="10" fill="#F59E0B" textAnchor="end">S (Focus)</text>
          <text x={Math.min(198, dirX - 4)} y="26" fontSize="9" fill="#A78BFA" textAnchor="end">d</text>
        </svg>
      </div>
      <div className="md:col-span-2 space-y-3 text-xs">
        <div>
          <p className="text-sm font-semibold text-sky-600 dark:text-sky-400">{conicType}</p>
          <p className="font-mono text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
            SP / PM = e = {e.toFixed(2)}
          </p>
        </div>
        <label className="block space-y-1">
          <span className="flex justify-between">
            <span>Eccentricity (e)</span>
            <span className="font-mono tabular-nums">{e.toFixed(2)}</span>
          </span>
          <input type="range" min={0.2} max={2.0} step={0.05} value={e} onChange={(e) => setE(Number(e.target.value))} className="w-full accent-sky-500" />
        </label>
        <div className="flex flex-wrap gap-1.5">
          {[
            { label: 'Ellipse', v: 0.6 },
            { label: 'Parabola', v: 1.0 },
            { label: 'Hyperbola', v: 1.4 },
            { label: 'Rect (√2)', v: 1.41 },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => setE(preset.v)}
              className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-sky-500/20 hover:text-sky-600 dark:hover:text-sky-300 cursor-pointer transition-colors"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------- CHEMISTRY: PERIODIC TRENDS EXPLORER ---------------- */
const PERIODIC_TREND_DATA = {
  radius: {
    label: 'Atomic Radius',
    across: 'Decreases →',
    down: 'Increases ↓',
    note: 'Higher Z_eff pulls shells tighter across a period; new shells expand atoms down a group.',
    bars: [
      { sym: 'Li', val: 152, color: '#A78BFA' },
      { sym: 'Be', val: 112, color: '#A78BFA' },
      { sym: 'B', val: 85, color: '#818CF8' },
      { sym: 'C', val: 77, color: '#60A5FA' },
      { sym: 'N', val: 70, color: '#38BDF8' },
      { sym: 'O', val: 66, color: '#38BDF8' },
      { sym: 'F', val: 64, color: '#22D3EE' },
    ],
    unit: 'pm',
  },
  ie: {
    label: 'Ionization Enthalpy',
    across: 'Increases →',
    down: 'Decreases ↓',
    note: 'Key Period 2 anomalies: Be > B (filled 2s²) and N > O (half-filled 2p³).',
    bars: [
      { sym: 'Li', val: 520, color: '#818CF8' },
      { sym: 'Be', val: 899, color: '#F59E0B' },
      { sym: 'B', val: 801, color: '#A78BFA' },
      { sym: 'C', val: 1086, color: '#60A5FA' },
      { sym: 'N', val: 1402, color: '#F59E0B' },
      { sym: 'O', val: 1314, color: '#38BDF8' },
      { sym: 'F', val: 1681, color: '#22D3EE' },
    ],
    unit: 'kJ/mol',
  },
  en: {
    label: 'Electronegativity',
    across: 'Increases →',
    down: 'Decreases ↓',
    note: 'Pauling scale peaks at Fluorine (4.0) due to tiny radius and high nuclear pull.',
    bars: [
      { sym: 'Li', val: 1.0, color: '#818CF8' },
      { sym: 'Be', val: 1.5, color: '#818CF8' },
      { sym: 'B', val: 2.0, color: '#A78BFA' },
      { sym: 'C', val: 2.5, color: '#60A5FA' },
      { sym: 'N', val: 3.0, color: '#38BDF8' },
      { sym: 'O', val: 3.5, color: '#38BDF8' },
      { sym: 'F', val: 4.0, color: '#F59E0B' },
    ],
    unit: 'Pauling',
  },
} as const;

function PeriodicTrendsExplorer() {
  const [metric, setMetric] = useState<'radius' | 'ie' | 'en'>('ie');
  const d = PERIODIC_TREND_DATA[metric];
  const maxVal = Math.max(...d.bars.map((b) => b.val));

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className="md:col-span-3">
        <svg viewBox="0 0 320 190" className="w-full h-44 rounded-xl bg-slate-100 dark:bg-[#070B16]">
          <text x="160" y="20" fontSize="10" fill="#94A3B8" textAnchor="middle">Period 2 Elements ({d.label} in {d.unit})</text>
          {d.bars.map((b, i) => {
            const h = (b.val / maxVal) * 112;
            const x = 24 + i * 40;
            const y = 152 - h;
            return (
              <g key={b.sym}>
                <rect x={x} y={y} width="26" height={h} rx="5" fill={b.color} />
                <text x={x + 13} y={y - 5} fontSize="8.5" fill="#E2E8F0" textAnchor="middle">
                  {metric === 'en' ? b.val.toFixed(1) : b.val}
                </text>
                <text x={x + 13} y="169" fontSize="10.5" fontWeight="bold" fill="#94A3B8" textAnchor="middle">{b.sym}</text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="md:col-span-2 space-y-3 text-xs">
        <div className="flex flex-wrap gap-1.5">
          {([
            { k: 'radius', t: 'Radius' },
            { k: 'ie', t: 'ΔᵢH' },
            { k: 'en', t: 'EN' },
          ] as const).map((item) => (
            <button
              key={item.k}
              type="button"
              onClick={() => setMetric(item.k)}
              className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer transition-colors ${
                metric === item.k
                  ? 'bg-violet-600 text-white'
                  : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              {item.t}
            </button>
          ))}
        </div>
        <div className="space-y-1 font-mono tabular-nums">
          <div className="flex justify-between"><span className="text-slate-500">Across period</span><span className="text-violet-600 dark:text-violet-400 font-semibold">{d.across}</span></div>
          <div className="flex justify-between"><span className="text-slate-500">Down group</span><span className="text-sky-600 dark:text-sky-400 font-semibold">{d.down}</span></div>
        </div>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{d.note}</p>
      </div>
    </div>
  );
}

/* ---------------- CHEMISTRY: LE CHATELIER EQUILIBRIUM LAB ---------------- */
function EquilibriumShiftLab() {
  const [stress, setStress] = useState<'none' | 'pressure' | 'heat' | 'reactant' | 'catalyst'>('none');
  const info: Record<typeof stress, { arrow: string; shift: string; kChange: string; detail: string; fillLeft: number; fillRight: number }> = {
    none: { arrow: '⇌', shift: 'At Dynamic Equilibrium', kChange: 'K_c unchanged', detail: 'Forward rate equals reverse rate for N₂(g) + 3H₂(g) ⇌ 2NH₃(g) + Heat.', fillLeft: 50, fillRight: 50 },
    pressure: { arrow: '→→', shift: 'Shifts Right (More NH₃)', kChange: 'K_c unchanged', detail: '4 gas moles collapse to 2 gas moles, relieving high applied pressure.', fillLeft: 34, fillRight: 66 },
    heat: { arrow: '←←', shift: 'Shifts Left (More N₂ + H₂)', kChange: 'K_c decreases', detail: 'Exothermic forward reaction is opposed by raising T; reverse endothermic favoured.', fillLeft: 68, fillRight: 32 },
    reactant: { arrow: '→→', shift: 'Shifts Right (Consumes N₂)', kChange: 'K_c unchanged', detail: 'Adding N₂/H₂ raises Q < K_c, driving synthesis forward toward NH₃.', fillLeft: 38, fillRight: 62 },
    catalyst: { arrow: '⇌', shift: 'No Shift in Position', kChange: 'K_c unchanged', detail: 'Fe + K₂O speeds forward and reverse reactions equally — equilibrium arrives faster.', fillLeft: 50, fillRight: 50 },
  };
  const s = info[stress];

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className="md:col-span-3 space-y-3 bg-slate-100 dark:bg-[#070B16] rounded-xl p-4">
        <p className="font-mono text-xs text-center text-slate-700 dark:text-slate-200">
          N₂(g) + 3H₂(g) <span className="text-amber-500 font-bold text-sm mx-1">{s.arrow}</span> 2NH₃(g) + Heat
        </p>
        <div className="space-y-2.5">
          <div>
            <div className="flex justify-between text-[11px] font-mono mb-1">
              <span className="text-sky-500">Reactants (4 mol)</span>
              <span>{s.fillLeft}%</span>
            </div>
            <div className="h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div className="h-full bg-sky-500 transition-all duration-300" style={{ width: `${s.fillLeft}%` }} />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-[11px] font-mono mb-1">
              <span className="text-violet-500">Product NH₃ (2 mol)</span>
              <span>{s.fillRight}%</span>
            </div>
            <div className="h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div className="h-full bg-violet-500 transition-all duration-300" style={{ width: `${s.fillRight}%` }} />
            </div>
          </div>
        </div>
        <p className="text-[11px] text-center font-mono text-amber-600 dark:text-amber-400">{s.shift} · {s.kChange}</p>
      </div>
      <div className="md:col-span-2 space-y-2.5 text-xs">
        <div className="grid grid-cols-2 gap-1.5">
          {([
            ['none', 'Baseline'],
            ['pressure', '↑ Pressure'],
            ['heat', '↑ Temp'],
            ['reactant', '+ N₂ Gas'],
            ['catalyst', '+ Catalyst'],
          ] as const).map(([k, lbl]) => (
            <button
              key={k}
              type="button"
              onClick={() => setStress(k)}
              className={`px-2.5 py-2 rounded-lg font-medium cursor-pointer transition-colors ${
                stress === k
                  ? 'bg-violet-600 text-white'
                  : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{s.detail}</p>
      </div>
    </div>
  );
}

/* ---------------- BIOLOGY: PHOTOSYNTHESIS C3 vs C4 LAB ---------------- */
function PhotosynthesisCycleLab() {
  const [mode, setMode] = useState<'c3' | 'c4' | 'cam'>('c3');
  const data = {
    c3: { name: 'Calvin (C₃) Cycle', ex: 'Wheat, Rice, Pea', enzyme: 'Rubisco', first: '3-PGA (3C)', atp: 18, nadph: 12, photo: 'Yes (~25% loss)' },
    c4: { name: 'Hatch–Slack (C₄)', ex: 'Maize, Sugarcane', enzyme: 'PEP Carboxylase', first: 'OAA (4C)', atp: 30, nadph: 12, photo: 'Eliminated (Kranz)' },
    cam: { name: 'CAM Pathway', ex: 'Opuntia, Aloe, Kalanchoe', enzyme: 'PEPcase (night)', first: 'Malic acid', atp: 30, nadph: 12, photo: 'Minimal (night open)' },
  }[mode];

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className="md:col-span-3 bg-slate-100 dark:bg-[#070B16] rounded-xl p-4 space-y-3">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="text-emerald-500 font-bold">{data.name}</span>
          <span className="text-slate-400">{data.ex}</span>
        </div>
        <div className="grid grid-cols-2 gap-2.5 text-center font-mono tabular-nums">
          <div className="rounded-lg bg-slate-200/70 dark:bg-slate-800/80 p-2.5">
            <p className="text-[10px] text-slate-500">ATP / Glucose</p>
            <p className="text-lg font-bold text-amber-500">{data.atp}</p>
          </div>
          <div className="rounded-lg bg-slate-200/70 dark:bg-slate-800/80 p-2.5">
            <p className="text-[10px] text-slate-500">NADPH / Glucose</p>
            <p className="text-lg font-bold text-sky-400">{data.nadph}</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 text-[11px]">
          <p className="text-slate-600 dark:text-slate-300"><strong>Primary enzyme:</strong> {data.enzyme}</p>
          <p className="text-slate-600 dark:text-slate-300"><strong>First product:</strong> {data.first}</p>
          <p className="col-span-2 text-slate-600 dark:text-slate-300"><strong>Photorespiration:</strong> {data.photo}</p>
        </div>
      </div>
      <div className="md:col-span-2 space-y-2.5">
        <div className="flex flex-col gap-1.5">
          {([
            ['c3', 'C₃ Calvin Cycle'],
            ['c4', 'C₄ Kranz Pathway'],
            ['cam', 'CAM Succulents'],
          ] as const).map(([k, lbl]) => (
            <button
              key={k}
              type="button"
              onClick={() => setMode(k)}
              className={`px-3 py-2 rounded-lg text-xs font-semibold text-left cursor-pointer transition-colors ${
                mode === k
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          Light reactions occur in thylakoids (grana); carbon fixation occurs in chloroplast stroma.
        </p>
      </div>
    </div>
  );
}

/* ---------------- BIOLOGY: NEPHRON EFP SIMULATOR ---------------- */
function NephronEfpLab() {
  const [ghp, setGhp] = useState(55);
  const [bcop, setBcop] = useState(30);
  const [chp, setChp] = useState(15);
  const efp = ghp - (bcop + chp);
  const active = efp > 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className="md:col-span-3 bg-slate-100 dark:bg-[#070B16] rounded-xl p-4 space-y-3">
        <svg viewBox="0 0 280 118" className="w-full h-28">
          <path d="M 30 58 Q 110 8 155 58 Q 110 108 30 58" fill="none" stroke="#34D399" strokeWidth="3" />
          <circle cx="96" cy="58" r="24" fill="#EF4444" fillOpacity="0.28" stroke="#EF4444" strokeWidth="2.5" />
          <line x1="155" y1="58" x2="256" y2="58" stroke="#38BDF8" strokeWidth="4" strokeDasharray={active ? undefined : '5 4'} />
          <text x="96" y="61" fontSize="9" fill="#FCA5A5" textAnchor="middle">GHP {ghp}</text>
          <text x="206" y="45" fontSize="10" fontWeight="bold" fill={active ? '#34D399' : '#EF4444'} textAnchor="middle">
            EFP = {efp} mmHg
          </text>
          <text x="206" y="76" fontSize="8.5" fill="#94A3B8" textAnchor="middle">
            {active ? 'Ultrafiltration active' : 'Filtration halted'}
          </text>
        </svg>
        <p className="font-mono text-[11px] text-center text-slate-600 dark:text-slate-300 tabular-nums">
          EFP = GHP ({ghp}) − [BCOP ({bcop}) + CHP ({chp})] = <span className={active ? 'text-emerald-500 font-bold' : 'text-red-500 font-bold'}>{efp} mmHg</span>
        </p>
      </div>
      <div className="md:col-span-2 space-y-2.5 text-xs">
        <label className="block space-y-0.5">
          <span className="flex justify-between"><span>GHP (Blood Pressure)</span><span className="font-mono tabular-nums">{ghp} mmHg</span></span>
          <input type="range" min={35} max={75} step={1} value={ghp} onChange={(e) => setGhp(Number(e.target.value))} className="w-full accent-red-500" />
        </label>
        <label className="block space-y-0.5">
          <span className="flex justify-between"><span>BCOP (Osmotic)</span><span className="font-mono tabular-nums">{bcop} mmHg</span></span>
          <input type="range" min={15} max={45} step={1} value={bcop} onChange={(e) => setBcop(Number(e.target.value))} className="w-full accent-amber-500" />
        </label>
        <label className="block space-y-0.5">
          <span className="flex justify-between"><span>CHP (Capsular)</span><span className="font-mono tabular-nums">{chp} mmHg</span></span>
          <input type="range" min={5} max={30} step={1} value={chp} onChange={(e) => setChp(Number(e.target.value))} className="w-full accent-emerald-500" />
        </label>
      </div>
    </div>
  );
}


