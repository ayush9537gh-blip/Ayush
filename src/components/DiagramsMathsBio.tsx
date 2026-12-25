import { useState } from 'react';

export function renderMathsBioDiagram(key?: string): React.ReactNode | null {
  switch (key) {
    /* Maths Part I */
    case 'directed-angle-sector':
      return <DirectedAngleSectorDiagram />;
    case 'trig-identities-wave':
      return <TrigWaveDiagram />;
    case 'determinant-matrix':
      return <DeterminantMatrixDiagram />;
    case 'circle-tangents':
      return <CircleTangentsDiagram />;
    case 'dispersion-curve':
      return <DispersionCurveDiagram />;
    case 'probability-bayes':
      return <ProbabilityBayesDiagram />;
    /* Maths Part II */
    case 'de-moivre-roots':
      return <DeMoivreRootsDiagram />;
    case 'gp-visual-proof':
      return <GpVisualProofDiagram />;
    case 'counting-tree':
      return <CountingTreeDiagram />;
    case 'induction-domino':
      return <InductionDominoDiagram />;
    case 'venn-relations':
      return <VennRelationsDiagram />;
    case 'function-graphs':
      return <FunctionGraphsDiagram />;
    case 'limits-squeeze':
      return <LimitsSqueezeDiagram />;
    case 'continuity-types':
      return <ContinuityTypesDiagram />;
    case 'derivative-tangent':
      return <DerivativeTangentDiagram />;
    case 'differentiation-rules':
      return <DifferentiationRulesDiagram />;
    /* Biology */
    case 'living-world-aids':
      return <LivingWorldAidsDiagram />;
    case 'five-kingdoms':
      return <FiveKingdomsDiagram />;
    case 'plantae-evolution':
      return <PlantaeEvolutionDiagram />;
    case 'animalia-criteria':
      return <AnimaliaCriteriaDiagram />;
    case 'biomolecules-enzyme':
      return <BiomoleculesEnzymeDiagram />;
    case 'plant-anatomy-ts':
      return <PlantAnatomyTsDiagram />;
    case 'flower-morphology':
      return <FlowerMorphologyDiagram />;
    case 'animal-tissues':
      return <AnimalTissuesDiagram />;
    case 'cockroach-anatomy':
      return <CockroachAnatomyDiagram />;
    case 'respiration-atp':
      return <RespirationAtpDiagram />;
    case 'human-digestion':
      return <HumanDigestionDiagram />;
    case 'sarcomere-skeleton':
      return <SarcomereSkeletonDiagram />;
    default:
      return null;
  }
}

const stageCls = 'rounded-xl bg-[#0B1222] border border-slate-800/70 p-2';
const btnCls = (active: boolean, activeColor = 'bg-amber-500 text-slate-950') =>
  `px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
    active ? activeColor : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700'
  }`;

/* ==================== MATHS PART I DIAGRAMS ==================== */

function DirectedAngleSectorDiagram() {
  const [deg, setDeg] = useState(60);
  const r = 10;
  const rad = (deg * Math.PI) / 180;
  const s = r * rad;
  const area = 0.5 * r * r * rad;
  const cx = 140;
  const cy = 112;
  const rr = 68;
  const ex = cx + rr * Math.cos(rad);
  const ey = cy - rr * Math.sin(rad);
  const large = deg > 180 ? 1 : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className={`md:col-span-3 ${stageCls}`}>
        <svg viewBox="0 0 320 185" className="w-full h-44">
          <text x="160" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">Sector of Circle (r = 10 cm): s = rθ, A = ½r²θ</text>
          <circle cx={cx} cy={cy} r={rr} fill="none" stroke="#334155" strokeWidth="1.4" strokeDasharray="4 3" />
          <path d={`M ${cx} ${cy} L ${cx + rr} ${cy} A ${rr} ${rr} 0 ${large} 0 ${ex.toFixed(1)} ${ey.toFixed(1)} Z`} fill="#F59E0B" fillOpacity="0.28" stroke="#F59E0B" strokeWidth="2.4" />
          <circle cx={cx} cy={cy} r="3.5" fill="#FFFFFF" />
          <text x={cx + rr / 2} y={cy + 14} fontSize="9.5" fill="#CBD5E1" textAnchor="middle">r = 10</text>
          <text x="274" y="88" fontSize="9.5" fill="#F59E0B" textAnchor="middle">θ = {deg}°</text>
          <text x="274" y="106" fontSize="9.5" fill="#38BDF8" textAnchor="middle">{rad.toFixed(2)} rad</text>
        </svg>
      </div>
      <div className="md:col-span-2 space-y-3 text-xs">
        <div className="font-mono tabular-nums space-y-1">
          <div className="flex justify-between"><span className="text-sky-500">Arc length s</span><span>{s.toFixed(2)} cm</span></div>
          <div className="flex justify-between"><span className="text-amber-500">Sector Area A</span><span>{area.toFixed(2)} cm²</span></div>
        </div>
        <label className="block space-y-1">
          <span className="flex justify-between"><span>Central angle θ</span><span className="font-mono tabular-nums">{deg}°</span></span>
          <input type="range" min={15} max={300} step={15} value={deg} onChange={(e) => setDeg(Number(e.target.value))} className="w-full accent-amber-500" />
        </label>
      </div>
    </div>
  );
}

function TrigWaveDiagram() {
  const [fn, setFn] = useState<'sin' | 'cos'>('sin');
  const pts = Array.from({ length: 48 }, (_, i) => {
    const x = (i / 47) * 2 * Math.PI;
    const y = fn === 'sin' ? Math.sin(x) : Math.cos(x);
    return `${(34 + (x / (2 * Math.PI)) * 260).toFixed(1)},${(96 - y * 56).toFixed(1)}`;
  }).join(' ');
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className={`md:col-span-3 ${stageCls}`}>
        <svg viewBox="0 0 320 180" className="w-full h-44">
          <text x="160" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">y = {fn} x   (Period = 2π, Range = [−1, 1])</text>
          <line x1="28" y1="96" x2="300" y2="96" stroke="#475569" strokeWidth="1.4" />
          <line x1="34" y1="28" x2="34" y2="162" stroke="#475569" strokeWidth="1.4" />
          <polyline points={pts} fill="none" stroke={fn === 'sin' ? '#F59E0B' : '#38BDF8'} strokeWidth="2.8" />
          <text x="164" y="112" fontSize="8.5" fill="#94A3B8" textAnchor="middle">π</text>
          <text x="294" y="112" fontSize="8.5" fill="#94A3B8" textAnchor="middle">2π</text>
        </svg>
      </div>
      <div className="md:col-span-2 space-y-3 text-xs">
        <div className="flex gap-1.5">
          <button type="button" onClick={() => setFn('sin')} className={btnCls(fn === 'sin')}>sin x</button>
          <button type="button" onClick={() => setFn('cos')} className={btnCls(fn === 'cos', 'bg-sky-500 text-slate-950')}>cos x</button>
        </div>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
          Compound identities: sin(A±B) = sin A cos B ± cos A sin B; cos(A±B) = cos A cos B ∓ sin A sin B.
        </p>
      </div>
    </div>
  );
}

function DeterminantMatrixDiagram() {
  const [a, setA] = useState(3);
  const [d, setD] = useState(4);
  const b = 2;
  const c = 1;
  const det = a * d - b * c;
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className={`md:col-span-3 ${stageCls}`}>
        <svg viewBox="0 0 320 165" className="w-full h-40">
          <text x="160" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">2×2 Determinant: D = ad − bc (Singular if D = 0)</text>
          <line x1="104" y1="42" x2="104" y2="124" stroke="#94A3B8" strokeWidth="2.4" />
          <line x1="216" y1="42" x2="216" y2="124" stroke="#94A3B8" strokeWidth="2.4" />
          <line x1="132" y1="62" x2="188" y2="106" stroke="#34D399" strokeWidth="3" strokeOpacity="0.45" />
          <line x1="188" y1="62" x2="132" y2="106" stroke="#EF4444" strokeWidth="3" strokeOpacity="0.45" />
          <text x="132" y="66" fontSize="18" fill="#FFFFFF" textAnchor="middle" fontWeight="bold">{a}</text>
          <text x="188" y="66" fontSize="18" fill="#FFFFFF" textAnchor="middle" fontWeight="bold">{b}</text>
          <text x="132" y="112" fontSize="18" fill="#FFFFFF" textAnchor="middle" fontWeight="bold">{c}</text>
          <text x="188" y="112" fontSize="18" fill="#FFFFFF" textAnchor="middle" fontWeight="bold">{d}</text>
          <text x="160" y="148" fontSize="11" fill={det === 0 ? '#EF4444' : '#34D399'} textAnchor="middle" fontWeight="bold">
            D = ({a}×{d}) − ({b}×{c}) = {det} {det === 0 ? '(Singular!)' : ''}
          </text>
        </svg>
      </div>
      <div className="md:col-span-2 space-y-2.5 text-xs">
        <label className="block space-y-1">
          <span className="flex justify-between"><span>Element a</span><span className="font-mono tabular-nums">{a}</span></span>
          <input type="range" min={0} max={6} step={1} value={a} onChange={(e) => setA(Number(e.target.value))} className="w-full accent-emerald-500" />
        </label>
        <label className="block space-y-1">
          <span className="flex justify-between"><span>Element d</span><span className="font-mono tabular-nums">{d}</span></span>
          <input type="range" min={0} max={6} step={1} value={d} onChange={(e) => setD(Number(e.target.value))} className="w-full accent-amber-500" />
        </label>
      </div>
    </div>
  );
}

function CircleTangentsDiagram() {
  return (
    <div className={stageCls}>
      <svg viewBox="0 0 380 175" className="w-full h-40">
        <text x="190" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">Standard Circle x² + y² = r², Tangent &amp; Director Circle</text>
        <circle cx="190" cy="96" r="56" fill="none" stroke="#64748B" strokeWidth="1.4" strokeDasharray="4 3" />
        <circle cx="190" cy="96" r="40" fill="#F59E0B" fillOpacity="0.14" stroke="#F59E0B" strokeWidth="2.4" />
        <line x1="190" y1="96" x2="218" y2="68" stroke="#38BDF8" strokeWidth="2" />
        <line x1="178" y1="28" x2="258" y2="108" stroke="#34D399" strokeWidth="2.4" />
        <circle cx="218" cy="68" r="4" fill="#34D399" />
        <text x="190" y="108" fontSize="9" fill="#CBD5E1" textAnchor="middle">O(0,0)</text>
        <text x="275" y="64" fontSize="8.5" fill="#34D399">Tangent xx₁ + yy₁ = r²</text>
        <text x="292" y="144" fontSize="8.5" fill="#94A3B8" textAnchor="middle">Director: x² + y² = 2r²</text>
      </svg>
    </div>
  );
}

function DispersionCurveDiagram() {
  const [sd, setSd] = useState(1);
  const pts = Array.from({ length: 48 }, (_, i) => {
    const x = -3.5 + (i / 47) * 7;
    const g = (1 / (sd * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * Math.pow(x / sd, 2));
    return `${(160 + x * 36).toFixed(1)},${(148 - g * 180).toFixed(1)}`;
  }).join(' ');
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className={`md:col-span-3 ${stageCls}`}>
        <svg viewBox="0 0 320 175" className="w-full h-40">
          <text x="160" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">Spread of Data Around Mean x̄ (σ = {sd.toFixed(1)})</text>
          <line x1="28" y1="148" x2="292" y2="148" stroke="#475569" strokeWidth="1.5" />
          <line x1="160" y1="30" x2="160" y2="148" stroke="#F59E0B" strokeWidth="1.2" strokeDasharray="3 3" />
          <polyline points={pts} fill="none" stroke="#38BDF8" strokeWidth="2.8" />
          <text x="160" y="165" fontSize="9" fill="#F59E0B" textAnchor="middle">Mean (x̄)  ·  Variance = σ² = {(sd * sd).toFixed(2)}</text>
        </svg>
      </div>
      <div className="md:col-span-2 space-y-3 text-xs">
        <label className="block space-y-1">
          <span className="flex justify-between"><span>Standard Deviation σ</span><span className="font-mono tabular-nums">{sd.toFixed(1)}</span></span>
          <input type="range" min={0.6} max={2.0} step={0.2} value={sd} onChange={(e) => setSd(Number(e.target.value))} className="w-full accent-sky-500" />
        </label>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
          Lower C.V. = (σ/x̄)×100% indicates more consistent, tightly clustered scores!
        </p>
      </div>
    </div>
  );
}

function ProbabilityBayesDiagram() {
  return (
    <div className={stageCls}>
      <svg viewBox="0 0 380 155" className="w-full h-36">
        <text x="190" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">Probability Tree &amp; Conditional Branching</text>
        <circle cx="48" cy="86" r="6" fill="#F59E0B" />
        <line x1="54" y1="86" x2="152" y2="52" stroke="#38BDF8" strokeWidth="2" />
        <line x1="54" y1="86" x2="152" y2="120" stroke="#A78BFA" strokeWidth="2" />
        <text x="102" y="59" fontSize="9" fill="#38BDF8" textAnchor="middle">P(A)</text>
        <text x="102" y="116" fontSize="9" fill="#A78BFA" textAnchor="middle">P(A′)</text>
        <line x1="168" y1="52" x2="268" y2="38" stroke="#34D399" strokeWidth="1.8" />
        <line x1="168" y1="52" x2="268" y2="68" stroke="#64748B" strokeWidth="1.4" />
        <line x1="168" y1="120" x2="268" y2="104" stroke="#34D399" strokeWidth="1.8" />
        <line x1="168" y1="120" x2="268" y2="136" stroke="#64748B" strokeWidth="1.4" />
        <text x="278" y="41" fontSize="8.8" fill="#34D399">P(E|A) → P(A∩E)</text>
        <text x="278" y="71" fontSize="8.5" fill="#94A3B8">P(E′|A)</text>
        <text x="278" y="107" fontSize="8.8" fill="#34D399">P(E|A′) → P(A′∩E)</text>
        <text x="278" y="139" fontSize="8.5" fill="#94A3B8">P(E′|A′)</text>
      </svg>
    </div>
  );
}

/* ==================== MATHS PART II DIAGRAMS ==================== */

function DeMoivreRootsDiagram() {
  const [n, setN] = useState(3);
  const cx = 140;
  const cy = 96;
  const r = 60;
  const pts = Array.from({ length: n }, (_, k) => {
    const th = (2 * Math.PI * k) / n;
    return { x: cx + r * Math.cos(th), y: cy - r * Math.sin(th), k };
  });
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className={`md:col-span-3 ${stageCls}`}>
        <svg viewBox="0 0 320 185" className="w-full h-44">
          <text x="160" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">{n}th Roots of Unity on Unit Circle (|z| = 1)</text>
          <line x1="56" y1={cy} x2="224" y2={cy} stroke="#334155" strokeWidth="1" />
          <line x1={cx} y1="28" x2={cx} y2="164" stroke="#334155" strokeWidth="1" />
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="#64748B" strokeWidth="1.4" strokeDasharray="3 3" />
          <polygon points={pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')} fill="#60A5FA" fillOpacity="0.16" stroke="#60A5FA" strokeWidth="2" />
          {pts.map((p) => (
            <g key={p.k}>
              <line x1={cx} y1={cy} x2={p.x} y2={p.y} stroke="#F59E0B" strokeWidth="1.4" strokeOpacity="0.7" />
              <circle cx={p.x} cy={p.y} r="5.5" fill={p.k === 0 ? '#34D399' : '#F59E0B'} />
            </g>
          ))}
          <text x="272" y="88" fontSize="9.5" fill="#60A5FA" textAnchor="middle">Step = {(360 / n).toFixed(0)}°</text>
          <text x="272" y="106" fontSize="9" fill="#94A3B8" textAnchor="middle">Sum of roots = 0</text>
        </svg>
      </div>
      <div className="md:col-span-2 space-y-3 text-xs">
        <div className="flex gap-1.5">
          {[3, 4, 5, 6].map((v) => (
            <button key={v} type="button" onClick={() => setN(v)} className={btnCls(n === v, 'bg-blue-600 text-white')}>n = {v}</button>
          ))}
        </div>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
          For n = 3, roots are <strong>1, ω, ω²</strong> spaced 120° apart with 1 + ω + ω² = 0 and ω³ = 1.
        </p>
      </div>
    </div>
  );
}

function GpVisualProofDiagram() {
  const [terms, setTerms] = useState(5);
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className={`md:col-span-3 ${stageCls}`}>
        <svg viewBox="0 0 320 175" className="w-full h-40">
          <text x="160" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">Balbharati Fig 2.1: 1 + ½ + ¼ + ⅛ + … = 2</text>
          <rect x="40" y="34" width="240" height="120" fill="#1E293B" stroke="#CBD5E1" strokeWidth="1.8" />
          {terms >= 1 && <><rect x="40" y="34" width="120" height="120" fill="#3B82F6" fillOpacity="0.6" stroke="#FFFFFF" strokeWidth="1" /><text x="100" y="100" fontSize="16" fill="#FFFFFF" textAnchor="middle" fontWeight="bold">1</text></>}
          {terms >= 2 && <><rect x="160" y="34" width="120" height="60" fill="#8B5CF6" fillOpacity="0.6" stroke="#FFFFFF" strokeWidth="1" /><text x="220" y="69" fontSize="13" fill="#FFFFFF" textAnchor="middle" fontWeight="bold">½</text></>}
          {terms >= 3 && <><rect x="160" y="94" width="60" height="60" fill="#10B981" fillOpacity="0.6" stroke="#FFFFFF" strokeWidth="1" /><text x="190" y="129" fontSize="11" fill="#FFFFFF" textAnchor="middle" fontWeight="bold">¼</text></>}
          {terms >= 4 && <><rect x="220" y="94" width="60" height="30" fill="#F59E0B" fillOpacity="0.7" stroke="#FFFFFF" strokeWidth="1" /><text x="250" y="113" fontSize="9.5" fill="#060913" textAnchor="middle" fontWeight="bold">⅛</text></>}
          {terms >= 5 && <><rect x="220" y="124" width="30" height="30" fill="#EF4444" fillOpacity="0.75" stroke="#FFFFFF" strokeWidth="1" /><text x="235" y="143" fontSize="7.5" fill="#FFFFFF" textAnchor="middle">1/16</text></>}
        </svg>
      </div>
      <div className="md:col-span-2 space-y-3 text-xs">
        <p className="font-mono text-sm font-semibold text-blue-500 tabular-nums">
          Sum ({terms} terms) = {(2 - Math.pow(0.5, terms - 1)).toFixed(4)}
        </p>
        <label className="block space-y-1">
          <span className="flex justify-between"><span>Terms packed</span><span className="font-mono tabular-nums">{terms}</span></span>
          <input type="range" min={1} max={5} step={1} value={terms} onChange={(e) => setTerms(Number(e.target.value))} className="w-full accent-blue-500" />
        </label>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">Approaches the full 2 × 1 rectangle area = 2 as n → ∞.</p>
      </div>
    </div>
  );
}

function CountingTreeDiagram() {
  const [n, setN] = useState(5);
  const [r, setR] = useState(2);
  const fact = (x: number): number => (x <= 1 ? 1 : x * fact(x - 1));
  const nPr = fact(n) / fact(n - r);
  const nCr = nPr / fact(r);
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className={`md:col-span-3 ${stageCls}`}>
        <svg viewBox="0 0 320 170" className="w-full h-40">
          <text x="160" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">Fundamental Principles: OR (+) vs AND (×)</text>
          <rect x="20" y="42" width="128" height="104" rx="10" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.8" />
          <text x="84" y="64" fontSize="10" fill="#38BDF8" textAnchor="middle" fontWeight="bold">Permutation (ⁿPᵣ)</text>
          <text x="84" y="84" fontSize="9" fill="#CBD5E1" textAnchor="middle">Order MATTERS</text>
          <text x="84" y="102" fontSize="8.5" fill="#94A3B8" textAnchor="middle">AB ≠ BA</text>
          <text x="84" y="130" fontSize="15" fill="#FFFFFF" textAnchor="middle" fontWeight="bold">{nPr}</text>

          <rect x="172" y="42" width="128" height="104" rx="10" fill="#1E293B" stroke="#F59E0B" strokeWidth="1.8" />
          <text x="236" y="64" fontSize="10" fill="#F59E0B" textAnchor="middle" fontWeight="bold">Combination (ⁿCᵣ)</text>
          <text x="236" y="84" fontSize="9" fill="#CBD5E1" textAnchor="middle">Order IGNORED</text>
          <text x="236" y="102" fontSize="8.5" fill="#94A3B8" textAnchor="middle">AB = BA</text>
          <text x="236" y="130" fontSize="15" fill="#FFFFFF" textAnchor="middle" fontWeight="bold">{nCr}</text>
        </svg>
      </div>
      <div className="md:col-span-2 space-y-2.5 text-xs">
        <label className="block space-y-0.5">
          <span className="flex justify-between"><span>Total items n</span><span className="font-mono tabular-nums">{n}</span></span>
          <input type="range" min={3} max={7} step={1} value={n} onChange={(e) => { const nv = Number(e.target.value); setN(nv); if (r > nv) setR(nv); }} className="w-full accent-sky-500" />
        </label>
        <label className="block space-y-0.5">
          <span className="flex justify-between"><span>Choose r</span><span className="font-mono tabular-nums">{r}</span></span>
          <input type="range" min={1} max={n} step={1} value={r} onChange={(e) => setR(Number(e.target.value))} className="w-full accent-amber-500" />
        </label>
      </div>
    </div>
  );
}

function InductionDominoDiagram() {
  const [step, setStep] = useState(1);
  return (
    <div className="space-y-3">
      <div className={stageCls}>
        <svg viewBox="0 0 380 120" className="w-full h-32">
          <text x="190" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">Domino Analogy for Mathematical Induction (PMI)</text>
          {[1, 2, 3, 4, 5, 6].map((d) => {
            const fallen = step >= 3 || (step === 1 && d === 1) || (step === 2 && d <= 3);
            const rot = fallen ? 24 : 0;
            const x = 44 + d * 42;
            return (
              <g key={d} transform={`rotate(${rot} ${x} 96)`}>
                <rect x={x - 10} y="42" width="20" height="54" rx="4" fill={fallen ? '#34D399' : '#334155'} stroke="#CBD5E1" strokeWidth="1.2" />
                <text x={x} y="73" fontSize="10" fill={fallen ? '#060913' : '#FFFFFF'} textAnchor="middle" fontWeight="bold">
                  {d === 5 ? 'k' : d === 6 ? 'k+1' : d}
                </text>
              </g>
            );
          })}
          <line x1="28" y1="98" x2="352" y2="98" stroke="#475569" strokeWidth="2" />
        </svg>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {[
          { k: 1, lbl: '1. Base P(1)' },
          { k: 2, lbl: '2. Assume P(k)' },
          { k: 3, lbl: '3. Prove P(k+1) → All Fall!' },
        ].map((b) => (
          <button key={b.k} type="button" onClick={() => setStep(b.k)} className={btnCls(step === b.k, 'bg-emerald-600 text-white')}>{b.lbl}</button>
        ))}
      </div>
    </div>
  );
}

function VennRelationsDiagram() {
  const [op, setOp] = useState<'union' | 'inter' | 'diff' | 'sym'>('inter');
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className={`md:col-span-3 ${stageCls}`}>
        <svg viewBox="0 0 320 175" className="w-full h-40">
          <defs>
            <clipPath id="clipA"><circle cx="132" cy="92" r="52" /></clipPath>
          </defs>
          <rect x="28" y="24" width="264" height="132" rx="10" fill="#0F172A" stroke="#475569" />
          <circle cx="132" cy="92" r="52" fill={op === 'union' || op === 'diff' || op === 'sym' ? '#38BDF8' : '#1E293B'} fillOpacity="0.45" stroke="#38BDF8" strokeWidth="2" />
          <circle cx="188" cy="92" r="52" fill={op === 'union' || op === 'sym' ? '#A78BFA' : '#1E293B'} fillOpacity="0.45" stroke="#A78BFA" strokeWidth="2" />
          {(op === 'inter' || op === 'diff' || op === 'sym') && (
            <circle cx="188" cy="92" r="52" clipPath="url(#clipA)" fill={op === 'inter' ? '#F59E0B' : '#0F172A'} fillOpacity={op === 'inter' ? 0.78 : 0.92} />
          )}
          <text x="104" y="96" fontSize="13" fill="#FFFFFF" textAnchor="middle" fontWeight="bold">A</text>
          <text x="216" y="96" fontSize="13" fill="#FFFFFF" textAnchor="middle" fontWeight="bold">B</text>
          <text x="278" y="42" fontSize="10" fill="#94A3B8" textAnchor="end">U</text>
          <text x="160" y="168" fontSize="9.5" fill="#F59E0B" textAnchor="middle">
            {op === 'union' ? 'A ∪ B (in A or B)' : op === 'inter' ? 'A ∩ B (in both A and B)' : op === 'diff' ? 'A − B (only in A)' : 'A Δ B (in A or B, not both)'}
          </text>
        </svg>
      </div>
      <div className="md:col-span-2 grid grid-cols-2 gap-1.5">
        {([
          ['union', 'A ∪ B'],
          ['inter', 'A ∩ B'],
          ['diff', 'A − B'],
          ['sym', 'A Δ B'],
        ] as const).map(([k, lbl]) => (
          <button key={k} type="button" onClick={() => setOp(k)} className={btnCls(op === k, 'bg-blue-600 text-white')}>{lbl}</button>
        ))}
      </div>
    </div>
  );
}

function FunctionGraphsDiagram() {
  const [fn, setFn] = useState<'abs' | 'sgn' | 'floor' | 'exp' | 'ln'>('abs');
  const info = {
    abs: { name: 'Modulus |x|', dom: 'ℝ', rng: '[0, ∞)' },
    sgn: { name: 'Signum sgn(x)', dom: 'ℝ', rng: '{−1, 0, 1}' },
    floor: { name: 'Floor [x]', dom: 'ℝ', rng: 'ℤ' },
    exp: { name: 'Exponential eˣ', dom: 'ℝ', rng: '(0, ∞)' },
    ln: { name: 'Logarithm ln x', dom: '(0, ∞)', rng: 'ℝ' },
  }[fn];
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className={`md:col-span-3 ${stageCls}`}>
        <svg viewBox="0 0 320 180" className="w-full h-44">
          <text x="160" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">{info.name}   ·   D: {info.dom}   ·   R: {info.rng}</text>
          <line x1="30" y1="100" x2="290" y2="100" stroke="#475569" strokeWidth="1.4" />
          <line x1="160" y1="28" x2="160" y2="165" stroke="#475569" strokeWidth="1.4" />
          {fn === 'abs' && <polyline points="80,28 160,100 240,28" fill="none" stroke="#F59E0B" strokeWidth="3" />}
          {fn === 'sgn' && (
            <>
              <line x1="45" y1="130" x2="156" y2="130" stroke="#38BDF8" strokeWidth="3" />
              <line x1="164" y1="70" x2="275" y2="70" stroke="#38BDF8" strokeWidth="3" />
              <circle cx="160" cy="100" r="4.5" fill="#38BDF8" />
              <circle cx="160" cy="130" r="4" fill="#0B1222" stroke="#38BDF8" strokeWidth="2" />
              <circle cx="160" cy="70" r="4" fill="#0B1222" stroke="#38BDF8" strokeWidth="2" />
            </>
          )}
          {fn === 'floor' && (
            <>
              {[-2, -1, 0, 1].map((k) => {
                const x = 160 + k * 40;
                const y = 100 - k * 24;
                return (
                  <g key={k}>
                    <line x1={x} y1={y} x2={x + 40} y2={y} stroke="#34D399" strokeWidth="2.8" />
                    <circle cx={x} cy={y} r="3.5" fill="#34D399" />
                    <circle cx={x + 40} cy={y} r="3.5" fill="#0B1222" stroke="#34D399" strokeWidth="1.8" />
                  </g>
                );
              })}
            </>
          )}
          {fn === 'exp' && (
            <polyline
              points={Array.from({ length: 30 }, (_, i) => {
                const x = -2.5 + (i / 29) * 4.3;
                return `${(160 + x * 44).toFixed(1)},${(100 - Math.exp(x) * 18).toFixed(1)}`;
              }).join(' ')}
              fill="none" stroke="#A78BFA" strokeWidth="2.8"
            />
          )}
          {fn === 'ln' && (
            <polyline
              points={Array.from({ length: 30 }, (_, i) => {
                const x = 0.15 + (i / 29) * 4.5;
                return `${(160 + x * 28).toFixed(1)},${(100 - Math.log(x) * 28).toFixed(1)}`;
              }).join(' ')}
              fill="none" stroke="#38BDF8" strokeWidth="2.8"
            />
          )}
        </svg>
      </div>
      <div className="md:col-span-2 grid grid-cols-2 gap-1.5">
        {(['abs', 'sgn', 'floor', 'exp', 'ln'] as const).map((k) => (
          <button key={k} type="button" onClick={() => setFn(k)} className={btnCls(fn === k, 'bg-blue-600 text-white')}>
            {k === 'abs' ? '|x|' : k === 'sgn' ? 'sgn(x)' : k === 'floor' ? '⌊x⌋' : k === 'exp' ? 'eˣ' : 'ln x'}
          </button>
        ))}
      </div>
    </div>
  );
}

function LimitsSqueezeDiagram() {
  const [theta, setTheta] = useState(0.5);
  const ratio = theta < 0.001 ? 1 : Math.sin(theta) / theta;
  const pts = Array.from({ length: 50 }, (_, i) => {
    const x = -4 + (i / 49) * 8;
    const y = Math.abs(x) < 0.01 ? 1 : Math.sin(x) / x;
    return `${(160 + x * 32).toFixed(1)},${(142 - y * 92).toFixed(1)}`;
  }).join(' ');
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className={`md:col-span-3 ${stageCls}`}>
        <svg viewBox="0 0 320 175" className="w-full h-40">
          <text x="160" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">lim(θ→0) sin(θ) / θ = 1   (Radians)</text>
          <line x1="28" y1="142" x2="292" y2="142" stroke="#475569" strokeWidth="1.4" />
          <line x1="160" y1="28" x2="160" y2="152" stroke="#475569" strokeWidth="1.4" />
          <polyline points={pts} fill="none" stroke="#38BDF8" strokeWidth="2.6" />
          <circle cx="160" cy="50" r="4.5" fill="#0B1222" stroke="#F59E0B" strokeWidth="2.2" />
          <circle cx={160 + theta * 32} cy={142 - ratio * 92} r="5" fill="#F59E0B" />
        </svg>
      </div>
      <div className="md:col-span-2 space-y-3 text-xs">
        <p className="font-mono text-sm font-semibold text-amber-500 tabular-nums">sin θ / θ = {ratio.toFixed(5)}</p>
        <label className="block space-y-1">
          <span className="flex justify-between"><span>θ (radians)</span><span className="font-mono tabular-nums">{theta.toFixed(2)}</span></span>
          <input type="range" min={0.05} max={2.5} step={0.05} value={theta} onChange={(e) => setTheta(Number(e.target.value))} className="w-full accent-amber-500" />
        </label>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">Shrink θ toward 0 — the dot glides smoothly toward 1!</p>
      </div>
    </div>
  );
}

function ContinuityTypesDiagram() {
  const [kind, setKind] = useState<'continuous' | 'removable' | 'jump' | 'infinite'>('removable');
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className={`md:col-span-3 ${stageCls}`}>
        <svg viewBox="0 0 320 175" className="w-full h-40">
          <line x1="28" y1="120" x2="292" y2="120" stroke="#475569" strokeWidth="1.4" />
          <line x1="160" y1="24" x2="160" y2="158" stroke="#475569" strokeWidth="1.2" strokeDasharray="3 3" />
          {kind === 'continuous' && (
            <>
              <line x1="56" y1="142" x2="264" y2="42" stroke="#34D399" strokeWidth="3" />
              <circle cx="160" cy="92" r="5" fill="#34D399" />
              <text x="160" y="168" fontSize="9.5" fill="#34D399" textAnchor="middle">LHL = RHL = f(a) → Continuous</text>
            </>
          )}
          {kind === 'removable' && (
            <>
              <line x1="56" y1="142" x2="264" y2="42" stroke="#F59E0B" strokeWidth="3" />
              <circle cx="160" cy="92" r="5.5" fill="#0B1222" stroke="#F59E0B" strokeWidth="2.4" />
              <circle cx="160" cy="54" r="4.5" fill="#F59E0B" />
              <text x="160" y="168" fontSize="9.5" fill="#F59E0B" textAnchor="middle">Limit exists, but f(a) ≠ L → Removable Hole</text>
            </>
          )}
          {kind === 'jump' && (
            <>
              <line x1="56" y1="112" x2="156" y2="104" stroke="#38BDF8" strokeWidth="3" />
              <line x1="164" y1="58" x2="264" y2="48" stroke="#38BDF8" strokeWidth="3" />
              <circle cx="160" cy="104" r="4.5" fill="#38BDF8" />
              <circle cx="160" cy="58" r="4.5" fill="#0B1222" stroke="#38BDF8" strokeWidth="2.2" />
              <text x="160" y="168" fontSize="9.5" fill="#38BDF8" textAnchor="middle">LHL ≠ RHL → Jump Discontinuity</text>
            </>
          )}
          {kind === 'infinite' && (
            <>
              <path d="M 56 126 Q 150 128 152 156" fill="none" stroke="#EF4444" strokeWidth="2.8" />
              <path d="M 168 30 Q 170 112 264 114" fill="none" stroke="#EF4444" strokeWidth="2.8" />
              <text x="160" y="168" fontSize="9.5" fill="#EF4444" textAnchor="middle">f(x) → ±∞ → Infinite Asymptote</text>
            </>
          )}
        </svg>
      </div>
      <div className="md:col-span-2 grid grid-cols-2 gap-1.5">
        {(['continuous', 'removable', 'jump', 'infinite'] as const).map((k) => (
          <button key={k} type="button" onClick={() => setKind(k)} className={`${btnCls(kind === k, 'bg-blue-600 text-white')} capitalize`}>{k}</button>
        ))}
      </div>
    </div>
  );
}

function DerivativeTangentDiagram() {
  const [h, setH] = useState(1.4);
  const a = 1;
  const f = (x: number) => 0.45 * x * x;
  const slope = (f(a + h) - f(a)) / h;
  const trueSlope = 0.9 * a;
  const toX = (x: number) => 110 + x * 52;
  const toY = (y: number) => 148 - y * 34;

  const curve = Array.from({ length: 30 }, (_, i) => {
    const x = -1.2 + (i / 29) * 4.4;
    return `${toX(x).toFixed(1)},${toY(f(x)).toFixed(1)}`;
  }).join(' ');

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className={`md:col-span-3 ${stageCls}`}>
        <svg viewBox="0 0 320 175" className="w-full h-40">
          <text x="160" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">Secant → Tangent as h → 0</text>
          <line x1="28" y1="148" x2="296" y2="148" stroke="#475569" strokeWidth="1.3" />
          <polyline points={curve} fill="none" stroke="#38BDF8" strokeWidth="2.4" />
          <line x1={toX(a)} y1={toY(f(a))} x2={toX(a + h)} y2={toY(f(a + h))} stroke="#F59E0B" strokeWidth="2.4" />
          <circle cx={toX(a)} cy={toY(f(a))} r="4.5" fill="#34D399" />
          <circle cx={toX(a + h)} cy={toY(f(a + h))} r="4.5" fill="#F59E0B" />
        </svg>
      </div>
      <div className="md:col-span-2 space-y-2.5 text-xs">
        <div className="font-mono tabular-nums space-y-1">
          <div className="flex justify-between"><span className="text-amber-500">Secant slope</span><span>{slope.toFixed(2)}</span></div>
          <div className="flex justify-between"><span className="text-emerald-500">True f′(1)</span><span>{trueSlope.toFixed(2)}</span></div>
        </div>
        <label className="block space-y-1">
          <span className="flex justify-between"><span>Step h</span><span className="font-mono tabular-nums">{h.toFixed(2)}</span></span>
          <input type="range" min={0.05} max={2} step={0.05} value={h} onChange={(e) => setH(Number(e.target.value))} className="w-full accent-amber-500" />
        </label>
      </div>
    </div>
  );
}

function DifferentiationRulesDiagram() {
  const rules = [
    ['xⁿ', 'n xⁿ⁻¹'], ['sin x', 'cos x'], ['cos x', '−sin x'], ['tan x', 'sec²x'],
    ['sec x', 'sec x tan x'], ['eˣ', 'eˣ'], ['aˣ', 'aˣ log a'], ['log x', '1 / x'],
  ];
  return (
    <div className={stageCls}>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2">
        {rules.map(([fn, der]) => (
          <div key={fn} className="rounded-lg bg-slate-900 border border-slate-700/80 p-2.5 text-center font-mono text-xs">
            <p className="text-slate-400">d/dx ({fn})</p>
            <p className="text-amber-400 font-bold mt-1">{der}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ==================== BIOLOGY DIAGRAMS ==================== */

function LivingWorldAidsDiagram() {
  const aids = [
    { name: 'Herbarium', desc: 'Pressed, dried, mounted plant sheets', col: '#34D399' },
    { name: 'Botanical Garden', desc: 'Living plant collections labeled', col: '#10B981' },
    { name: 'Museum', desc: 'Preserved specimens in formalin jars', col: '#38BDF8' },
    { name: 'Zoo / Sanctuary', desc: 'Ex-situ & in-situ animal study', col: '#F59E0B' },
    { name: 'Key', desc: 'Couplet/lead dichotomous identification', col: '#A78BFA' },
  ];
  return (
    <div className={stageCls}>
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 p-2">
        {aids.map((a) => (
          <div key={a.name} className="rounded-lg bg-slate-900 border border-slate-700/80 p-2.5 text-center">
            <p className="text-[11px] font-bold" style={{ color: a.col }}>{a.name}</p>
            <p className="text-[10px] text-slate-300 mt-1 leading-snug">{a.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function FiveKingdomsDiagram() {
  const [k, setK] = useState<'Monera' | 'Protista' | 'Fungi' | 'Plantae' | 'Animalia'>('Protista');
  const d = {
    Monera: { cell: 'Prokaryote', wall: 'Peptidoglycan', ex: 'Bacteria, Cyanobacteria' },
    Protista: { cell: 'Eukaryote (1 cell)', wall: 'Variable', ex: 'Amoeba, Paramecium, Diatoms' },
    Fungi: { cell: 'Eukaryote', wall: 'Chitin', ex: 'Yeast, Mushroom, Rhizopus' },
    Plantae: { cell: 'Eukaryote', wall: 'Cellulose', ex: 'Algae to Angiosperms' },
    Animalia: { cell: 'Eukaryote', wall: 'Absent', ex: 'Sponges to Mammals' },
  }[k];
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5">
        {(['Monera', 'Protista', 'Fungi', 'Plantae', 'Animalia'] as const).map((name) => (
          <button key={name} type="button" onClick={() => setK(name)} className={btnCls(k === name, 'bg-emerald-600 text-white')}>{name}</button>
        ))}
      </div>
      <div className="rounded-xl bg-[#0B1222] border border-slate-800 p-4 grid grid-cols-3 gap-3 text-xs text-center">
        <div><p className="text-slate-400">Cell Type</p><p className="font-semibold text-emerald-400 mt-0.5">{d.cell}</p></div>
        <div><p className="text-slate-400">Cell Wall</p><p className="font-semibold text-amber-400 mt-0.5">{d.wall}</p></div>
        <div><p className="text-slate-400">Examples</p><p className="font-semibold text-sky-400 mt-0.5">{d.ex}</p></div>
      </div>
    </div>
  );
}

function PlantaeEvolutionDiagram() {
  const groups = ['Algae\n(Thalloid)', 'Bryophyta\n(Amphibians)', 'Pteridophyta\n(Vascular)', 'Gymnosperm\n(Naked seed)', 'Angiosperm\n(Flower/Fruit)'];
  return (
    <div className={stageCls}>
      <svg viewBox="0 0 380 120" className="w-full h-32">
        <text x="190" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">Evolutionary Progression in Kingdom Plantae</text>
        {groups.map((g, i) => {
          const [t1, t2] = g.split('\n');
          return (
            <g key={t1}>
              <rect x={12 + i * 73} y={42} width="64" height="54" rx="8" fill="#065F46" fillOpacity={0.35 + i * 0.14} stroke="#34D399" />
              <text x={44 + i * 73} y="65" fontSize="8.5" fill="#FFFFFF" textAnchor="middle" fontWeight="bold">{t1}</text>
              <text x={44 + i * 73} y="80" fontSize="7" fill="#A7F3D0" textAnchor="middle">{t2}</text>
              {i < 4 && <text x={80 + i * 73} y="73" fontSize="12" fill="#34D399" textAnchor="middle">→</text>}
            </g>
          );
        })}
        <text x="190" y="112" fontSize="8.5" fill="#94A3B8" textAnchor="middle">Dominance shifts from Gametophyte (n) → Sporophyte (2n)</text>
      </svg>
    </div>
  );
}

function AnimaliaCriteriaDiagram() {
  return (
    <div className={stageCls}>
      <svg viewBox="0 0 380 140" className="w-full h-36">
        <text x="190" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">Coelom Types: Body Cavity Cross-Sections</text>
        {[
          { x: 70, lbl: 'Acoelomate', ex: 'Platyhelminthes', col: '#EF4444' },
          { x: 190, lbl: 'Pseudocoelomate', ex: 'Aschelminthes', col: '#F59E0B' },
          { x: 310, lbl: 'Coelomate', ex: 'Annelids–Chordates', col: '#34D399' },
        ].map((c, idx) => (
          <g key={c.lbl}>
            <circle cx={c.x} cy="72" r="34" fill="#1E293B" stroke="#38BDF8" strokeWidth="3" />
            <circle cx={c.x} cy="72" r={idx === 0 ? 28 : 22} fill={c.col} fillOpacity={idx === 0 ? 0.5 : 0.25} stroke={c.col} strokeWidth={idx === 2 ? 4 : 1.5} strokeDasharray={idx === 1 ? '6 4' : undefined} />
            <circle cx={c.x} cy="72" r="10" fill="#0F172A" stroke="#CBD5E1" strokeWidth="1.5" />
            <text x={c.x} y="122" fontSize="9" fill={c.col} textAnchor="middle" fontWeight="bold">{c.lbl}</text>
            <text x={c.x} y="134" fontSize="7.8" fill="#94A3B8" textAnchor="middle">{c.ex}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

function BiomoleculesEnzymeDiagram() {
  return (
    <div className={stageCls}>
      <svg viewBox="0 0 380 160" className="w-full h-40">
        <text x="190" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">Enzyme Kinetics Curve (Velocity vs Substrate [S])</text>
        <line x1="42" y1="138" x2="348" y2="138" stroke="#475569" strokeWidth="1.5" />
        <line x1="42" y1="30" x2="42" y2="138" stroke="#475569" strokeWidth="1.5" />
        <line x1="42" y1="44" x2="348" y2="44" stroke="#34D399" strokeWidth="1.2" strokeDasharray="4 3" />
        <text x="344" y="40" fontSize="8.5" fill="#34D399" textAnchor="end">V_max</text>
        <path d="M 42 138 Q 92 54 344 48" fill="none" stroke="#F59E0B" strokeWidth="2.8" />
        <line x1="42" y1="91" x2="96" y2="91" stroke="#38BDF8" strokeDasharray="3 3" />
        <line x1="96" y1="91" x2="96" y2="138" stroke="#38BDF8" strokeDasharray="3 3" />
        <circle cx="96" cy="91" r="4.5" fill="#38BDF8" />
        <text x="96" y="152" fontSize="8.5" fill="#38BDF8" textAnchor="middle">K_m (½ V_max)</text>
        <text x="230" y="154" fontSize="8.5" fill="#94A3B8" textAnchor="middle">Substrate Concentration [S]</text>
      </svg>
    </div>
  );
}

function PlantAnatomyTsDiagram() {
  const [stem, setStem] = useState<'dicot' | 'monocot'>('dicot');
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className={`md:col-span-3 ${stageCls}`}>
        <svg viewBox="0 0 320 170" className="w-full h-40">
          <text x="160" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">
            {stem === 'dicot' ? 'Dicot Stem T.S.: Vascular Bundles in a Ring' : 'Monocot Stem T.S.: Scattered Bundles'}
          </text>
          <circle cx="160" cy="94" r="58" fill="#064E3B" fillOpacity="0.45" stroke="#34D399" strokeWidth="2.5" />
          {stem === 'dicot'
            ? Array.from({ length: 8 }, (_, i) => {
                const rad = (i * 45 * Math.PI) / 180;
                return <ellipse key={i} cx={160 + 36 * Math.cos(rad)} cy={94 + 36 * Math.sin(rad)} rx="7" ry="10" fill="#F59E0B" transform={`rotate(${i * 45 + 90} ${160 + 36 * Math.cos(rad)} ${94 + 36 * Math.sin(rad)})`} />;
              })
            : [[140,72],[182,66],[128,104],[162,92],[196,108],[146,126],[178,130],[160,54],[138,88],[184,88],[160,118]].map(([x,y],i)=>(
                <circle key={i} cx={x} cy={y} r="6.5" fill="#38BDF8" stroke="#F59E0B" strokeWidth="1.5" />
              ))}
          <text x="160" y="166" fontSize="9" fill="#94A3B8" textAnchor="middle">
            {stem === 'dicot' ? 'Conjoint, Open (Cambium present)' : 'Conjoint, Closed (No cambium)'}
          </text>
        </svg>
      </div>
      <div className="md:col-span-2 flex gap-1.5">
        <button type="button" onClick={() => setStem('dicot')} className={btnCls(stem === 'dicot', 'bg-emerald-600 text-white')}>Dicot Stem</button>
        <button type="button" onClick={() => setStem('monocot')} className={btnCls(stem === 'monocot', 'bg-emerald-600 text-white')}>Monocot Stem</button>
      </div>
    </div>
  );
}

function FlowerMorphologyDiagram() {
  return (
    <div className={stageCls}>
      <svg viewBox="0 0 380 165" className="w-full h-40">
        <text x="190" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">Four Whorls of a Typical Angiosperm Flower</text>
        <line x1="190" y1="150" x2="190" y2="112" stroke="#34D399" strokeWidth="6" />
        {/* Calyx */}
        <path d="M 190 118 Q 145 112 135 92" fill="none" stroke="#10B981" strokeWidth="5" />
        <path d="M 190 118 Q 235 112 245 92" fill="none" stroke="#10B981" strokeWidth="5" />
        {/* Corolla */}
        <ellipse cx="152" cy="74" rx="22" ry="34" fill="#F472B6" fillOpacity="0.65" transform="rotate(-30 152 74)" />
        <ellipse cx="228" cy="74" rx="22" ry="34" fill="#F472B6" fillOpacity="0.65" transform="rotate(30 228 74)" />
        {/* Gynoecium */}
        <ellipse cx="190" cy="96" rx="14" ry="18" fill="#FACC15" />
        <line x1="190" y1="78" x2="190" y2="48" stroke="#FACC15" strokeWidth="5" />
        <ellipse cx="190" cy="46" rx="10" ry="5" fill="#F59E0B" />
        {/* Stamens */}
        <line x1="170" y1="100" x2="156" y2="58" stroke="#CBD5E1" strokeWidth="2" />
        <circle cx="156" cy="56" r="5" fill="#EF4444" />
        <line x1="210" y1="100" x2="224" y2="58" stroke="#CBD5E1" strokeWidth="2" />
        <circle cx="224" cy="56" r="5" fill="#EF4444" />
        <text x="72" y="60" fontSize="8.8" fill="#F472B6">Corolla (Petals)</text>
        <text x="72" y="114" fontSize="8.8" fill="#10B981">Calyx (Sepals)</text>
        <text x="278" y="54" fontSize="8.8" fill="#EF4444">Androecium (Stamen)</text>
        <text x="278" y="98" fontSize="8.8" fill="#FACC15">Gynoecium (Carpel)</text>
      </svg>
    </div>
  );
}

function AnimalTissuesDiagram() {
  const tissues = [
    { name: 'Epithelial', role: 'Protective covering, secretion, absorption', col: '#38BDF8' },
    { name: 'Connective', role: 'Bone, cartilage, blood, tendon, ligament', col: '#F59E0B' },
    { name: 'Muscular', role: 'Skeletal, smooth & cardiac contraction', col: '#EF4444' },
    { name: 'Nervous', role: 'Neurons conduct rapid electrical impulses', col: '#A78BFA' },
  ];
  return (
    <div className={stageCls}>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 p-2">
        {tissues.map((t) => (
          <div key={t.name} className="rounded-lg bg-slate-900 border border-slate-700 p-3 text-center">
            <p className="text-xs font-bold" style={{ color: t.col }}>{t.name}</p>
            <p className="text-[10px] text-slate-300 mt-1.5 leading-snug">{t.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function CockroachAnatomyDiagram() {
  return (
    <div className={stageCls}>
      <svg viewBox="0 0 380 140" className="w-full h-36">
        <text x="190" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">Periplaneta americana — Body Tagmata &amp; Key Features</text>
        <ellipse cx="86" cy="74" rx="22" ry="18" fill="#92400E" stroke="#F59E0B" strokeWidth="1.8" />
        <ellipse cx="152" cy="74" rx="44" ry="24" fill="#B45309" stroke="#F59E0B" strokeWidth="1.8" />
        <ellipse cx="258" cy="74" rx="64" ry="28" fill="#78350F" stroke="#F59E0B" strokeWidth="1.8" />
        <path d="M 70 64 Q 36 42 22 44 M 70 84 Q 36 106 22 104" fill="none" stroke="#FCD34D" strokeWidth="1.6" />
        <text x="86" y="77" fontSize="9" fill="#FFFFFF" textAnchor="middle" fontWeight="bold">Head</text>
        <text x="152" y="77" fontSize="9" fill="#FFFFFF" textAnchor="middle" fontWeight="bold">Thorax (3 seg)</text>
        <text x="258" y="77" fontSize="9" fill="#FFFFFF" textAnchor="middle" fontWeight="bold">Abdomen (10 seg)</text>
        <text x="190" y="124" fontSize="8.8" fill="#94A3B8" textAnchor="middle">3 pairs legs · Open circulation · Malpighian tubules · Males have anal styles</text>
      </svg>
    </div>
  );
}

function RespirationAtpDiagram() {
  return (
    <div className={stageCls}>
      <svg viewBox="0 0 380 132" className="w-full h-36">
        <text x="190" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">Aerobic Cellular Respiration: 1 Glucose → 38 ATP (Balance Sheet)</text>
        {[
          { x: 14, t: 'Glycolysis', s: 'Cytoplasm', a: '8 ATP', c: '#38BDF8' },
          { x: 106, t: 'Link Rxn', s: 'Matrix', a: '6 ATP', c: '#A78BFA' },
          { x: 198, t: 'Krebs Cycle', s: 'Matrix', a: '24 ATP', c: '#F59E0B' },
          { x: 290, t: 'Total Yield', s: 'via ETS', a: '38 ATP', c: '#34D399' },
        ].map((p, i) => (
          <g key={p.t}>
            <rect x={p.x} y="40" width="76" height="62" rx="8" fill="#1E293B" stroke={p.c} strokeWidth="2" />
            <text x={p.x + 38} y="60" fontSize="9" fill={p.c} textAnchor="middle" fontWeight="bold">{p.t}</text>
            <text x={p.x + 38} y="74" fontSize="7.5" fill="#94A3B8" textAnchor="middle">{p.s}</text>
            <text x={p.x + 38} y="92" fontSize="10.5" fill="#FFFFFF" textAnchor="middle" fontWeight="bold">{p.a}</text>
            {i < 3 && <text x={p.x + 84} y="75" fontSize="12" fill="#64748B" textAnchor="middle">→</text>}
          </g>
        ))}
        <text x="190" y="120" fontSize="8.5" fill="#94A3B8" textAnchor="middle">RQ = CO₂ evolved / O₂ consumed (Carbs = 1.0, Fats ≈ 0.7, Proteins ≈ 0.9)</text>
      </svg>
    </div>
  );
}

function HumanDigestionDiagram() {
  const organs = [
    { name: 'Mouth', enz: 'Salivary amylase (pH 6.8)' },
    { name: 'Stomach', enz: 'Pepsin + HCl (pH 1.5–2)' },
    { name: 'Duodenum', enz: 'Bile + Pancreatic juice' },
    { name: 'Small Intestine', enz: 'Villi absorption (pH 7.8)' },
    { name: 'Large Intestine', enz: 'Water absorption' },
  ];
  return (
    <div className={stageCls}>
      <div className="flex flex-wrap sm:flex-nowrap items-stretch gap-1.5 p-2">
        {organs.map((o, i) => (
          <div key={o.name} className="flex-1 min-w-[100px] rounded-lg bg-slate-900 border border-emerald-500/40 p-2 text-center">
            <p className="text-[10px] font-bold text-emerald-400">{i + 1}. {o.name}</p>
            <p className="text-[9.5px] text-slate-300 mt-1 leading-tight">{o.enz}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function SarcomereSkeletonDiagram() {
  const [contract, setContract] = useState(0);
  const offset = contract * 16;
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
      <div className={`md:col-span-3 ${stageCls}`}>
        <svg viewBox="0 0 320 165" className="w-full h-40">
          <text x="160" y="18" fontSize="10.5" fill="#CBD5E1" textAnchor="middle" fontWeight="600">Sliding Filament Model (Sarcomere)</text>
          {/* Z lines */}
          <line x1={38 + offset} y1="38" x2={38 + offset} y2="128" stroke="#34D399" strokeWidth="5" />
          <line x1={282 - offset} y1="38" x2={282 - offset} y2="128" stroke="#34D399" strokeWidth="5" />
          {/* Thin Actin filaments */}
          {[54, 112].map((y) => (
            <g key={y}>
              <line x1={38 + offset} y1={y} x2={132 + offset} y2={y} stroke="#38BDF8" strokeWidth="3.5" />
              <line x1={188 - offset} y1={y} x2={282 - offset} y2={y} stroke="#38BDF8" strokeWidth="3.5" />
            </g>
          ))}
          {/* Thick Myosin */}
          <rect x="96" y="76" width="128" height="14" rx="4" fill="#F59E0B" />
          <text x="160" y="86" fontSize="8.5" fill="#060913" textAnchor="middle" fontWeight="bold">Myosin (A-band constant)</text>
          <text x="160" y="148" fontSize="9" fill="#94A3B8" textAnchor="middle">
            Ca²⁺ exposes actin sites · Z-lines pull closer · I-band &amp; H-zone shorten
          </text>
        </svg>
      </div>
      <div className="md:col-span-2 space-y-3 text-xs">
        <label className="block space-y-1">
          <span className="flex justify-between"><span>Contraction</span><span className="font-mono tabular-nums">{Math.round(contract * 100)}%</span></span>
          <input type="range" min={0} max={1} step={0.1} value={contract} onChange={(e) => setContract(Number(e.target.value))} className="w-full accent-emerald-500" />
        </label>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
          During contraction, A-band length stays <strong>unchanged</strong> while sarcomere shortens!
        </p>
      </div>
    </div>
  );
}
