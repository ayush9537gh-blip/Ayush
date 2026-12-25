import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Eye, HelpCircle, Lightbulb, Sparkles } from 'lucide-react';
import type { Concept, Question } from '../types';
import { InteractiveDiagram } from './InteractiveDiagram';

interface Props {
  question: Question;
  concept?: Concept;
  answered: boolean;
  defaultShowConceptDiagram?: boolean;
  compact?: boolean;
}

interface ParsedNumerical {
  isNumerical: boolean;
  givenTokens: string[];
  findTarget: string;
  archetype:
    | 'vectors-axis'
    | 'projectile'
    | 'error-pct'
    | 'dimensions'
    | 'solid-angle'
    | 'circuit'
    | 'argand'
    | 'trig-angle'
    | 'flow'
    | 'none';
  params: Record<string, string | number>;
}

const NUMERICAL_HINT_RE =
  /calculate|find|value of|equal to|how many|determine|maximum|minimum|resultant|range|height|error|percentage|modulus|argument|magnitude|dimension|speed|velocity|force|energy|power|pressure|current|resistance|voltage|moles?|mass|volume|temperature|wavelength|frequency|limit|derivative|dy\/dx|sum|term|ratio|probability|variance|deviation|distance|angle|sector|arc|slope|radius|area|solid angle|parsec|light year|significant figures|\d\s*(?:%|°|m\/s²?|m\/s|km|cm|mm|nm|kg|g|mg|s|ms|N|J|kJ|W|kW|V|mV|A|mA|Ω|Hz|kHz|Pa|atm|mol|L|mL|eV|K|°C|sr|rad|pc|ly|AU)\b/i;

function extractGivenTokens(prompt: string): string[] {
  const tokens: string[] = [];
  const seen = new Set<string>();
  const add = (val: string) => {
    const clean = val.trim().replace(/[.,;:]+$/, '');
    if (clean && !seen.has(clean.toLowerCase()) && tokens.length < 5) {
      seen.add(clean.toLowerCase());
      tokens.push(clean);
    }
  };

  // Dimensional formulas like [L¹M¹T⁻²]
  for (const m of prompt.matchAll(/\[[^\]]*[LMT][^\]]*\]/g)) add(m[0]);

  // Complex numbers like 3 + 4i or -1 + √3i
  for (const m of prompt.matchAll(/[-−]?\d+(?:\.\d+)?\s*[+−-]\s*(?:√\d+|\d+(?:\.\d+)?)i/g)) add(m[0]);

  // Quantities with units or % or °
  const unitRe =
    /[-−]?\d+(?:\.\d+)?(?:×10[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)?\s*(?:%|°|m\/s²|m\/s|km\/h|kg\/m³|g\/mol|kJ\/mol|cm³|m³|km|cm|mm|nm|Å|kg|mg|g|s|ms|min|hr|N|kN|J|kJ|W|kW|V|mV|A|mA|Ω|kΩ|Hz|kHz|MHz|Pa|kPa|atm|bar|mol|L|mL|eV|K|°C|sr|rad|pc|ly|AU|m)\b/g;
  for (const m of prompt.matchAll(unitRe)) add(m[0]);

  // Angles with deg symbol
  for (const m of prompt.matchAll(/\d+(?:\.\d+)?°/g)) add(m[0]);

  // Percentages
  for (const m of prompt.matchAll(/\d+(?:\.\d+)?%/g)) add(m[0]);

  // Algebraic fractions/expressions with = or equations like a⁴b³
  if (tokens.length < 2) {
    for (const m of prompt.matchAll(/[a-zA-Z]\s*=\s*[-−]?\d+(?:\.\d+)?(?:\/\d+)?/g)) add(m[0]);
  }
  if (tokens.length < 2) {
    for (const m of prompt.matchAll(/[-−]?\d+(?:\.\d+)?(?:×10[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)?/g)) {
      if (m[0].length <= 12) add(m[0]);
    }
  }
  return tokens;
}

function extractFindTarget(prompt: string): string {
  const lower = prompt.toLowerCase();
  if (lower.includes('dimensional formula')) return 'Quantity with this dimension';
  if (lower.includes('significant figures')) return 'Count of significant digits';
  if (lower.includes('maximum error') || lower.includes('error in')) return 'Maximum % error';
  if (lower.includes('resultant')) return 'Resultant vector R';
  if (lower.includes('maximum height')) return 'Max height H';
  if (lower.includes('range')) return 'Horizontal range R';
  if (lower.includes('solid angle')) return 'Solid angle Ω (sr)';
  if (lower.includes('parsec')) return 'Value in metres (m)';
  if (lower.includes('light year')) return 'Physical quantity';
  if (lower.includes('modulus')) return 'Modulus |z|';
  if (lower.includes('argument') || lower.includes('amplitude')) return 'Argument θ';
  if (lower.includes('current')) return 'Current I (A)';
  if (lower.includes('resistance')) return 'Equivalent resistance R';
  if (lower.includes('voltage') || lower.includes('potential')) return 'Voltage V';
  if (lower.includes('power')) return 'Power P (W)';
  if (lower.includes('energy') || lower.includes('work')) return 'Energy / Work (J)';
  if (lower.includes('probability')) return 'Probability P(E)';
  if (lower.includes('derivative') || lower.includes('dy/dx')) return 'Derivative dy/dx';
  if (lower.includes('limit')) return 'Limiting value L';
  if (lower.includes('variance')) return 'Variance σ²';
  if (lower.includes('standard deviation')) return 'Std. Deviation σ';
  if (lower.includes('slope')) return 'Slope m';
  if (lower.includes('radius')) return 'Radius r';
  if (lower.includes('area')) return 'Area A';
  if (lower.includes('angle') || lower.includes('θ')) return 'Angle θ';
  if (lower.includes('moles')) return 'Number of moles n';
  if (lower.includes('volume')) return 'Volume V';
  if (lower.includes('pressure')) return 'Pressure P';
  if (lower.includes('speed') || lower.includes('velocity')) return 'Speed / Velocity v';
  if (lower.includes('sum')) return 'Sum S';
  if (lower.includes('term')) return 'Required term tₙ';
  if (lower.includes('ratio')) return 'Ratio';
  return 'Correct value / answer';
}

function analyzeQuestion(prompt: string): ParsedNumerical {
  const isNumerical = NUMERICAL_HINT_RE.test(prompt);
  const givenTokens = isNumerical ? extractGivenTokens(prompt) : [];
  const findTarget = extractFindTarget(prompt);
  const lower = prompt.toLowerCase();

  // 1. Opposite / collinear vectors along +x / -x
  const vecMatch = prompt.match(/(\d+(?:\.\d+)?)\s*N\s+along\s+\+?x.*?(\d+(?:\.\d+)?)\s*N\s+along\s+[-−]x/i);
  if (vecMatch) {
    return {
      isNumerical: true,
      givenTokens,
      findTarget,
      archetype: 'vectors-axis',
      params: { right: Number(vecMatch[1]), left: Number(vecMatch[2]) },
    };
  }

  // 2. Projectile range / height
  if (lower.includes('projectile') || (lower.includes('range') && lower.includes('height'))) {
    const rMatch = prompt.match(/(\d+(?:\.\d+)?)\s*m\b/);
    return {
      isNumerical: true,
      givenTokens,
      findTarget,
      archetype: 'projectile',
      params: { range: rMatch ? Number(rMatch[1]) : 80 },
    };
  }

  // 3. Dimensional formula [L^a M^b T^c]
  const dimMatch = prompt.match(/\[[^\]]*L([⁻−]?\d|[⁰¹²³⁴⁵⁶⁷⁸⁹]+)?[^\]]*M([⁻−]?\d|[⁰¹²³⁴⁵⁶⁷⁸⁹]+)?[^\]]*T([⁻−]?\d|[⁰¹²³⁴⁵⁶⁷⁸⁹]+)?[^\]]*\]/);
  if (dimMatch) {
    return {
      isNumerical: true,
      givenTokens,
      findTarget,
      archetype: 'dimensions',
      params: {
        L: dimMatch[1] || '1',
        M: dimMatch[2] || '1',
        T: dimMatch[3] || '0',
      },
    };
  }

  // 4. Error percentage propagation
  if (lower.includes('error') && prompt.includes('%')) {
    const pcts = Array.from(prompt.matchAll(/(\d+(?:\.\d+)?)%/g)).map((m) => Number(m[1]));
    return {
      isNumerical: true,
      givenTokens,
      findTarget,
      archetype: 'error-pct',
      params: { count: pcts.length, list: pcts.join(',') },
    };
  }

  // 5. Solid angle / sphere
  if (lower.includes('solid angle') || (lower.includes('sphere') && lower.includes('centre'))) {
    return { isNumerical: true, givenTokens, findTarget, archetype: 'solid-angle', params: {} };
  }

  // 6. Circuit / ohm / resistor
  if (lower.includes('resistor') || lower.includes('ohm') || prompt.includes('Ω') || (lower.includes('current') && lower.includes('volt'))) {
    const rVals = Array.from(prompt.matchAll(/(\d+(?:\.\d+)?)\s*Ω/g)).map((m) => Number(m[1]));
    const vVal = prompt.match(/(\d+(?:\.\d+)?)\s*V\b/);
    return {
      isNumerical: true,
      givenTokens,
      findTarget,
      archetype: 'circuit',
      params: {
        r1: rVals[0] ?? 'R₁',
        r2: rVals[1] ?? 'R₂',
        v: vVal ? `${vVal[1]} V` : 'V',
      },
    };
  }

  // 7. Complex number (Argand)
  const zMatch = prompt.match(/([-−]?\d+)\s*([+−-])\s*(\d*)i\b/);
  if ((lower.includes('complex') || lower.includes('modulus') || lower.includes('argument') || lower.includes('argand')) && zMatch) {
    const a = Number(zMatch[1].replace('−', '-'));
    const sign = zMatch[2] === '+' ? 1 : -1;
    const b = sign * Number(zMatch[3] || '1');
    return {
      isNumerical: true,
      givenTokens,
      findTarget,
      archetype: 'argand',
      params: { a, b },
    };
  }

  // 8. Trig angle
  const degMatch = prompt.match(/(\d{1,3})°/);
  if (degMatch && /sin|cos|tan|quadrant|radian|angle|inclined/i.test(prompt)) {
    return {
      isNumerical: true,
      givenTokens,
      findTarget,
      archetype: 'trig-angle',
      params: { deg: Number(degMatch[1]) },
    };
  }

  if (isNumerical && givenTokens.length > 0) {
    return { isNumerical: true, givenTokens, findTarget, archetype: 'flow', params: {} };
  }

  return { isNumerical: false, givenTokens: [], findTarget, archetype: 'none', params: {} };
}

function NumericalSchematic({ parsed }: { parsed: ParsedNumerical }) {
  if (parsed.archetype === 'vectors-axis') {
    const right = Number(parsed.params.right || 10);
    const left = Number(parsed.params.left || 15);
    const maxVal = Math.max(right, left, 1);
    const rLen = 36 + (right / maxVal) * 78;
    const lLen = 36 + (left / maxVal) * 78;
    return (
      <svg viewBox="0 0 360 120" className="w-full h-32 rounded-xl bg-[#0B1222]">
        <defs>
          <marker id="qv-r" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#38BDF8" />
          </marker>
          <marker id="qv-l" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#F43F5E" />
          </marker>
        </defs>
        <line x1="20" y1="68" x2="340" y2="68" stroke="#334155" strokeWidth="1.5" strokeDasharray="4 4" />
        <text x="336" y="84" fontSize="10" fill="#94A3B8" textAnchor="end">+x</text>
        <text x="24" y="84" fontSize="10" fill="#94A3B8">−x</text>
        {/* Origin block */}
        <circle cx="180" cy="68" r="10" fill="#1E293B" stroke="#F59E0B" strokeWidth="2.5" />
        <text x="180" y="72" fontSize="9" fill="#FDE68A" textAnchor="middle" fontWeight="bold">O</text>
        {/* Right force */}
        <line x1="190" y1="68" x2={190 + rLen} y2="68" stroke="#38BDF8" strokeWidth="4" markerEnd="url(#qv-r)" />
        <text x={190 + rLen / 2} y="54" fontSize="11" fill="#38BDF8" textAnchor="middle" fontWeight="bold">{right} N (+x)</text>
        {/* Left force */}
        <line x1="170" y1="68" x2={170 - lLen} y2="68" stroke="#F43F5E" strokeWidth="4" markerEnd="url(#qv-l)" />
        <text x={170 - lLen / 2} y="54" fontSize="11" fill="#FB7185" textAnchor="middle" fontWeight="bold">{left} N (−x)</text>
        <text x="180" y="106" fontSize="11" fill="#F59E0B" textAnchor="middle" fontWeight="600">Find Resultant Force R = ? (Magnitude & Direction)</text>
      </svg>
    );
  }

  if (parsed.archetype === 'projectile') {
    const range = Number(parsed.params.range || 80);
    return (
      <svg viewBox="0 0 360 148" className="w-full h-36 rounded-xl bg-[#0B1222]">
        <line x1="28" y1="118" x2="332" y2="118" stroke="#64748B" strokeWidth="1.8" />
        <path d="M 48 118 Q 180 8 312 118" fill="none" stroke="#38BDF8" strokeWidth="3" />
        {/* Max height dashed */}
        <line x1="180" y1="63" x2="180" y2="118" stroke="#F59E0B" strokeWidth="2" strokeDasharray="4 3" />
        <circle cx="180" cy="63" r="4.5" fill="#F59E0B" />
        <text x="190" y="88" fontSize="11" fill="#F59E0B" fontWeight="bold">H_max = ?</text>
        {/* Launch angle */}
        <path d="M 78 118 A 30 30 0 0 0 69 96" fill="none" stroke="#A78BFA" strokeWidth="2" />
        <text x="86" y="106" fontSize="10" fill="#C4B5FD" fontWeight="bold">θ = 45°</text>
        {/* Range arrow */}
        <line x1="48" y1="132" x2="312" y2="132" stroke="#34D399" strokeWidth="2" />
        <circle cx="48" cy="132" r="2.5" fill="#34D399" />
        <circle cx="312" cy="132" r="2.5" fill="#34D399" />
        <text x="180" y="144" fontSize="11" fill="#34D399" textAnchor="middle" fontWeight="bold">Range R_max = {range} m</text>
        <text x="180" y="22" fontSize="10" fill="#94A3B8" textAnchor="middle">Maximum Range Projectile Schematic</text>
      </svg>
    );
  }

  if (parsed.archetype === 'dimensions') {
    const L = String(parsed.params.L);
    const M = String(parsed.params.M);
    const T = String(parsed.params.T);
    const boxes = [
      { sym: 'L', exp: L, name: 'Length', color: '#38BDF8', x: 38 },
      { sym: 'M', exp: M, name: 'Mass', color: '#A78BFA', x: 138 },
      { sym: 'T', exp: T, name: 'Time', color: '#F59E0B', x: 238 },
    ];
    return (
      <svg viewBox="0 0 360 120" className="w-full h-32 rounded-xl bg-[#0B1222]">
        <text x="180" y="20" fontSize="10.5" fill="#94A3B8" textAnchor="middle">Dimensional Exponent Blocks</text>
        {boxes.map((b) => (
          <g key={b.sym}>
            <rect x={b.x} y="32" width="84" height="58" rx="12" fill="#0F172A" stroke={b.color} strokeWidth="2" />
            <text x={b.x + 42} y="64" fontSize="22" fill={b.color} textAnchor="middle" fontWeight="bold">
              {b.sym}{b.exp}
            </text>
            <text x={b.x + 42} y="82" fontSize="9.5" fill="#94A3B8" textAnchor="middle">{b.name}</text>
          </g>
        ))}
        <text x="180" y="108" fontSize="10.5" fill="#E2E8F0" textAnchor="middle">Match powers to SI unit: mᵃ · kgᵇ · sᶜ = ?</text>
      </svg>
    );
  }

  if (parsed.archetype === 'error-pct') {
    const vals = String(parsed.params.list || '').split(',').filter(Boolean).map(Number);
    const maxV = Math.max(...vals, 1);
    return (
      <svg viewBox="0 0 360 124" className="w-full h-32 rounded-xl bg-[#0B1222]">
        <text x="180" y="18" fontSize="10.5" fill="#94A3B8" textAnchor="middle">Relative Errors Add Up (Power × % Error)</text>
        {vals.slice(0, 4).map((v, i) => {
          const w = Math.max(24, (v / maxV) * 140);
          const colors = ['#38BDF8', '#A78BFA', '#34D399', '#F59E0B'];
          const y = 32 + i * 21;
          return (
            <g key={i}>
              <text x="24" y={y + 12} fontSize="10" fill="#CBD5E1" fontWeight="bold">Var {i + 1}</text>
              <rect x="68" y={y} width={w} height="15" rx="4" fill={colors[i % 4]} opacity="0.85" />
              <text x={74 + w} y={y + 11.5} fontSize="10" fill={colors[i % 4]} fontWeight="bold">±{v}%</text>
            </g>
          );
        })}
        <rect x="260" y="42" width="84" height="50" rx="10" fill="#1E293B" stroke="#F59E0B" strokeWidth="2" />
        <text x="302" y="64" fontSize="10" fill="#94A3B8" textAnchor="middle">Max % Error</text>
        <text x="302" y="82" fontSize="16" fill="#F59E0B" textAnchor="middle" fontWeight="bold">?</text>
      </svg>
    );
  }

  if (parsed.archetype === 'solid-angle') {
    return (
      <svg viewBox="0 0 360 130" className="w-full h-32 rounded-xl bg-[#0B1222]">
        <circle cx="150" cy="66" r="46" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
        <ellipse cx="150" cy="66" rx="46" ry="14" fill="none" stroke="#334155" strokeDasharray="3 3" />
        <path d="M150 66 L186 38 A46 46 0 0 1 192 66 Z" fill="#F59E0B" opacity="0.3" stroke="#F59E0B" strokeWidth="1.8" />
        <circle cx="150" cy="66" r="3.5" fill="#F8FAFC" />
        <text x="168" y="60" fontSize="10" fill="#FDE68A" fontWeight="bold">dΩ</text>
        <text x="235" y="48" fontSize="11" fill="#38BDF8" fontWeight="bold">Ω = Surface Area / r²</text>
        <text x="235" y="70" fontSize="11" fill="#E2E8F0">Full Sphere A = 4πr²</text>
        <text x="235" y="92" fontSize="11" fill="#F59E0B" fontWeight="bold">Unit: steradian (sr)</text>
      </svg>
    );
  }

  if (parsed.archetype === 'circuit') {
    return (
      <svg viewBox="0 0 360 124" className="w-full h-32 rounded-xl bg-[#0B1222]">
        <rect x="44" y="28" width="272" height="68" rx="10" fill="none" stroke="#38BDF8" strokeWidth="2.4" />
        <rect x="108" y="15" width="58" height="26" rx="6" fill="#0F172A" stroke="#F59E0B" strokeWidth="2" />
        <text x="137" y="32" fontSize="10.5" fill="#F59E0B" textAnchor="middle" fontWeight="bold">{parsed.params.r1}{typeof parsed.params.r1 === 'number' ? 'Ω' : ''}</text>
        <rect x="194" y="15" width="58" height="26" rx="6" fill="#0F172A" stroke="#A78BFA" strokeWidth="2" />
        <text x="223" y="32" fontSize="10.5" fill="#A78BFA" textAnchor="middle" fontWeight="bold">{parsed.params.r2}{typeof parsed.params.r2 === 'number' ? 'Ω' : ''}</text>
        <rect x="148" y="83" width="64" height="26" rx="6" fill="#0F172A" stroke="#34D399" strokeWidth="2" />
        <text x="180" y="100" fontSize="10.5" fill="#34D399" textAnchor="middle" fontWeight="bold">{parsed.params.v}</text>
        <text x="180" y="64" fontSize="10.5" fill="#E2E8F0" textAnchor="middle">Find: {parsed.findTarget}</text>
      </svg>
    );
  }

  if (parsed.archetype === 'argand') {
    const a = Number(parsed.params.a || 0);
    const b = Number(parsed.params.b || 0);
    const scale = 10;
    const cx = 120;
    const cy = 68;
    const px = cx + Math.max(-6, Math.min(6, a)) * scale;
    const py = cy - Math.max(-4.5, Math.min(4.5, b)) * scale;
    return (
      <svg viewBox="0 0 360 132" className="w-full h-32 rounded-xl bg-[#0B1222]">
        <line x1="40" y1={cy} x2="200" y2={cy} stroke="#475569" strokeWidth="1.5" />
        <line x1={cx} y1="14" x2={cx} y2="122" stroke="#475569" strokeWidth="1.5" />
        <line x1={cx} y1={cy} x2={px} y2={cy} stroke="#38BDF8" strokeWidth="1.8" strokeDasharray="3 3" />
        <line x1={px} y1={cy} x2={px} y2={py} stroke="#A78BFA" strokeWidth="1.8" strokeDasharray="3 3" />
        <line x1={cx} y1={cy} x2={px} y2={py} stroke="#F59E0B" strokeWidth="2.8" />
        <circle cx={px} cy={py} r="4.5" fill="#F59E0B" />
        <text x={px + 6} y={py - 4} fontSize="10" fill="#FDE68A" fontWeight="bold">z({a}, {b})</text>
        <text x="198" y={cy - 5} fontSize="9" fill="#94A3B8" textAnchor="end">Re</text>
        <text x={cx + 5} y="22" fontSize="9" fill="#94A3B8">Im</text>
        <text x="230" y="50" fontSize="10.5" fill="#38BDF8" fontWeight="bold">Re(z) = {a}, Im(z) = {b}</text>
        <text x="230" y="72" fontSize="10.5" fill="#F59E0B" fontWeight="bold">|z| = √(a² + b²) = ?</text>
        <text x="230" y="94" fontSize="10.5" fill="#A78BFA">tan θ = b / a</text>
      </svg>
    );
  }

  if (parsed.archetype === 'trig-angle') {
    const deg = Number(parsed.params.deg || 60);
    const rad = (deg * Math.PI) / 180;
    const cx = 105;
    const cy = 68;
    const r = 46;
    const px = cx + r * Math.cos(rad);
    const py = cy - r * Math.sin(rad);
    return (
      <svg viewBox="0 0 360 132" className="w-full h-32 rounded-xl bg-[#0B1222]">
        <line x1="45" y1={cy} x2="165" y2={cy} stroke="#475569" strokeWidth="1.4" />
        <line x1={cx} y1="14" x2={cx} y2="122" stroke="#475569" strokeWidth="1.4" />
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#64748B" strokeWidth="1.6" />
        <line x1={cx} y1={cy} x2={px} y2={cy} stroke="#38BDF8" strokeWidth="2.4" />
        <line x1={px} y1={cy} x2={px} y2={py} stroke="#F59E0B" strokeWidth="2.4" />
        <line x1={cx} y1={cy} x2={px} y2={py} stroke="#F8FAFC" strokeWidth="2" />
        <circle cx={px} cy={py} r="4.5" fill="#F59E0B" />
        <text x="205" y="48" fontSize="11" fill="#F59E0B" fontWeight="bold">Given Angle θ = {deg}°</text>
        <text x="205" y="70" fontSize="10.5" fill="#38BDF8">cos θ = base / hypotenuse</text>
        <text x="205" y="92" fontSize="10.5" fill="#A78BFA">sin θ = height / hypotenuse</text>
      </svg>
    );
  }

  // Default visual blueprint flow for all other numerical questions
  const givenText = parsed.givenTokens.slice(0, 3).join('  ·  ') || 'Read values in question';
  return (
    <svg viewBox="0 0 360 100" className="w-full h-24 rounded-xl bg-[#0B1222]">
      <defs>
        <marker id="qv-arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,0 L7,3.5 L0,7 Z" fill="#64748B" />
        </marker>
      </defs>
      <rect x="12" y="18" width="128" height="64" rx="10" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.8" />
      <text x="76" y="38" fontSize="9.5" fill="#38BDF8" textAnchor="middle" fontWeight="bold">GIVEN DATA</text>
      <text x="76" y="60" fontSize="10" fill="#E2E8F0" textAnchor="middle">{givenText.slice(0, 22)}</text>

      <line x1="142" y1="50" x2="162" y2="50" stroke="#64748B" strokeWidth="2" markerEnd="url(#qv-arr)" />

      <rect x="166" y="18" width="84" height="64" rx="10" fill="#0F172A" stroke="#A78BFA" strokeWidth="1.8" />
      <text x="208" y="38" fontSize="9.5" fill="#A78BFA" textAnchor="middle" fontWeight="bold">METHOD</text>
      <text x="208" y="59" fontSize="10" fill="#E2E8F0" textAnchor="middle">Apply Formula</text>

      <line x1="252" y1="50" x2="272" y2="50" stroke="#64748B" strokeWidth="2" markerEnd="url(#qv-arr)" />

      <rect x="276" y="18" width="72" height="64" rx="10" fill="#0F172A" stroke="#F59E0B" strokeWidth="1.8" />
      <text x="312" y="38" fontSize="9.5" fill="#F59E0B" textAnchor="middle" fontWeight="bold">FIND</text>
      <text x="312" y="64" fontSize="20" fill="#F59E0B" textAnchor="middle" fontWeight="bold">?</text>
    </svg>
  );
}

export function QuestionVisualCard({
  question,
  concept,
  answered,
  defaultShowConceptDiagram = true,
  compact = false,
}: Props) {
  const [showConceptDiagram, setShowConceptDiagram] = useState(defaultShowConceptDiagram && !compact);
  const [showHint, setShowHint] = useState(false);

  const parsed = useMemo(() => analyzeQuestion(question.prompt), [question.prompt]);
  const primaryFormula = concept?.formulas?.[0];
  const hasConceptDiagram = Boolean(concept?.diagramKey || concept?.diagramImageUrl);

  return (
    <div className="space-y-3">
      {/* Visual problem schematic for numerical questions */}
      {parsed.isNumerical && (
        <div className="rounded-xl border border-sky-500/30 bg-sky-500/5 dark:bg-[#080E1C] p-3.5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-sky-600 dark:text-sky-400">
              <Sparkles className="w-3.5 h-3.5" />
              Visual Problem Setup
            </span>
            <span className="text-[11px] font-mono text-amber-600 dark:text-amber-400">
              Find: {parsed.findTarget}
            </span>
          </div>

          <NumericalSchematic parsed={parsed} />

          {parsed.givenTokens.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 text-[11px]">
              <span className="font-semibold text-slate-500 dark:text-slate-400">Given:</span>
              {parsed.givenTokens.map((tok, i) => (
                <span
                  key={i}
                  className="font-mono px-2 py-0.5 rounded-md bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
                >
                  {tok}
                </span>
              ))}
            </div>
          )}

          {/* Optional Formula Hint before answering */}
          {!answered && primaryFormula && (
            <div className="pt-1">
              <button
                type="button"
                onClick={() => setShowHint((v) => !v)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-600 dark:text-amber-400 hover:underline cursor-pointer"
              >
                <Lightbulb className="w-3.5 h-3.5" />
                <span>{showHint ? 'Hide Formula Hint' : 'Show Formula Hint'}</span>
              </button>
              {showHint && (
                <div className="mt-2 p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-xs">
                  <p className="text-slate-600 dark:text-slate-300">{primaryFormula.label}:</p>
                  <p className="font-mono font-semibold text-amber-700 dark:text-amber-300 mt-0.5">
                    {primaryFormula.expression}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Ready-made Concept Visual Diagram so students see the diagram BEFORE solving */}
      {hasConceptDiagram && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#080E1C] overflow-hidden">
          <button
            type="button"
            onClick={() => setShowConceptDiagram((v) => !v)}
            className="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              {parsed.isNumerical ? <Eye className="w-3.5 h-3.5 text-violet-500" /> : <HelpCircle className="w-3.5 h-3.5 text-violet-500" />}
              <span>
                {parsed.isNumerical
                  ? 'Concept Visual Diagram (Reference)'
                  : 'Visual Diagram — Look Carefully & Solve'}
              </span>
            </span>
            {showConceptDiagram ? (
              <ChevronUp className="w-4 h-4 text-slate-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-400" />
            )}
          </button>

          {showConceptDiagram && (
            <div className="p-2.5 pt-0">
              <InteractiveDiagram
                diagramKey={concept?.diagramKey}
                caption={concept?.diagramCaption}
                imageUrl={concept?.diagramImageUrl}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/** Breaks an explanation string into crisp numbered visual solution steps */
export function VisualSolutionSteps({
  explanation,
  formula,
}: {
  explanation: string;
  formula?: { label: string; expression: string };
}) {
  const rawSteps = explanation
    .split(/(?:→|\.\s+|;\s+)/)
    .map((s) => s.trim().replace(/\.$/, ''))
    .filter((s) => s.length > 2);

  const steps = rawSteps.length > 1 ? rawSteps : [explanation];

  return (
    <div className="space-y-2.5 pt-1">
      {formula && (
        <div className="p-2.5 rounded-lg bg-white/70 dark:bg-[#0B1222] border border-slate-200 dark:border-slate-700 text-xs">
          <span className="text-slate-500 dark:text-slate-400">Formula ({formula.label}): </span>
          <span className="font-mono font-semibold text-amber-600 dark:text-amber-400">{formula.expression}</span>
        </div>
      )}
      <ol className="space-y-1.5">
        {steps.map((st, i) => (
          <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
            <span className="w-5 h-5 rounded-md bg-sky-500/15 text-sky-600 dark:text-sky-400 font-mono text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
              {i + 1}
            </span>
            <span>{st}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
