import type { Concept, Question } from '../types';

export const PHYSICS_FULL_CONCEPTS: Concept[] = [
  // CH 1: Units and Measurements (verified directly from Balbharati Physics PDF pp. 1-15)
  {
    id: 'phy-1-c1',
    chapterId: 'phy-1',
    subjectId: 'physics',
    order: 1,
    title: 'SI Units, Conventions, and Large/Small Distances',
    difficulty: 'Easy',
    published: true,
    simpleExplanation:
      'Every physical measurement pairs a number with a standard unit. The SI system uses 7 fundamental units and 2 supplementary units (radian and steradian). To measure distant planets and stars, we use the parallax method, astronomical unit (AU), light year, and parsec.',
    detailedExplanation:
      'Adopted by the 14th General Conference on Weights and Measures (1971) and updated in May 2019 using exact fundamental constants (h, e, k, N_A, c, Δν_Cs, K_cd), the SI system defines seven base quantities: Length (metre, m), Mass (kilogram, kg), Time (second, s), Temperature (kelvin, K), Electric current (ampere, A), Luminous intensity (candela, cd), and Amount of substance (mole, mol). Supplementary quantities are Plane angle dθ = ds/r (radian, rad) and Solid angle dΩ = dA/r² (steradian, sr). For faraway planets, the parallax method gives distance D = b/θ and planetary diameter d = αD, with θ and α strictly in radians. For atomic masses, 1 amu = (1/12)th mass of a C¹² atom = 1.6605402 × 10⁻²⁷ kg.',
    definitions: [
      { term: 'Parallax', meaning: 'Apparent shift in position of an object due to a change in the position of the observer.' },
      { term: 'Solid Angle (dΩ)', meaning: 'Ratio of surface area of a sphere patch to the square of the radius (dA/r²); unit steradian (sr).' },
      { term: 'Parsec (pc)', meaning: 'Distance from where 1 AU subtends an angle of 1 second of arc (3.08 × 10¹⁶ m ≈ 3.26 ly).' },
    ],
    formulas: [
      { label: 'Plane & Solid Angle', expression: 'dθ = ds / r (rad),  dΩ = dA / r² (sr)' },
      { label: 'Parallax Distance', expression: 'D = b / θ', note: 'θ in radians; b is baseline' },
      { label: 'Astronomical Units', expression: '1 AU = 1.496×10¹¹ m · 1 ly = 9.467×10¹⁵ m · 1 pc = 3.08×10¹⁶ m' },
    ],
    applications: [
      'Measuring distances to planets, the Moon, and nearby stars like Proxima Centauri.',
      'Expressing microscopic lengths in fermi (1 F = 10⁻¹⁵ m) and Angstrom (1 Å = 10⁻¹⁰ m).',
    ],
    examples: [
      {
        title: 'Solid Angle Subtended by the Moon (Ex. 1.1)',
        problem: 'Moon diameter is 3474 km (radius ≈ 1.737×10³ km) and Earth–Moon distance is 3.84×10⁵ km. Find the solid angle subtended at Earth.',
        steps: [
          'Area of disc of Moon = π × (1.737 × 10³)² km².',
          'Divide by (3.84 × 10⁵)² km².',
          'Result: dΩ = 6.425 × 10⁻⁵ sr.',
        ],
        answer: '6.425 × 10⁻⁵ sr',
      },
    ],
    keyPoints: [
      'Full unit names start lowercase (newton, joule); scientist symbols are capitalized (N, J, K).',
      'Avoid double prefixes: write 1 μs (10⁻⁶ s), never 1 mms.',
      'A full sphere subtends a solid angle of 4π sr at its centre.',
    ],
    diagramKey: 'si-dimensions',
    diagramCaption: 'Interactive Dimensional Builder using Balbharati [L M T] notation.',
  },
  {
    id: 'phy-1-c2',
    chapterId: 'phy-1',
    subjectId: 'physics',
    order: 2,
    title: 'Dimensions [L M T], Errors, and Significant Figures',
    difficulty: 'Medium',
    published: true,
    simpleExplanation:
      'Dimensions show the powers of Length [L], Mass [M], and Time [T] inside any derived quantity. Every valid physics formula must have matching dimensions on both sides. Significant figures and error rules keep experimental answers honest.',
    detailedExplanation:
      'Following Balbharati convention, dimensional formulae are written in square brackets with [L, M, T], e.g. Force [L¹M¹T⁻²], Work/KE [L²M¹T⁻²], Power [L²M¹T⁻³], Pressure [L⁻¹M¹T⁻²]. Dimensional analysis checks equation correctness (principle of homogeneity), establishes relationships between quantities, and converts units between SI and CGS (e.g., 1 J = 10⁷ erg). In experiments, systematic errors (instrumental, technique, personal) differ from random errors. Mean absolute error Δa_mean = (Σ|a_mean − a_i|)/n, relative error = Δa_mean/a_mean, and percentage error = relative error × 100%. For Z = AᵖBᑫ/Cʳ, maximum fractional error ΔZ/Z = p(ΔA/A) + q(ΔB/B) + r(ΔC/C). For order of magnitude A × 10ⁿ, choose 0.5 ≤ A < 5.',
    definitions: [
      { term: 'Dimensions', meaning: 'Powers to which fundamental quantities must be raised to obtain the unit of a derived quantity.' },
      { term: 'Significant Figures', meaning: 'All certain digits plus one first uncertain digit limited by the instrument least count.' },
      { term: 'Order of Magnitude', meaning: 'Exponent n when a quantity is written as A × 10ⁿ with 0.5 ≤ A < 5.' },
    ],
    formulas: [
      { label: 'Common Dimensions', expression: '[F] = [L¹M¹T⁻²] · [W] = [L²M¹T⁻²] · [P] = [L⁻¹M¹T⁻²]' },
      { label: 'Combination of Errors', expression: 'ΔZ/Z = p(ΔA/A) + q(ΔB/B) + r(ΔC/C)' },
      { label: 'Order of Magnitude', expression: 'Value = A × 10ⁿ,  0.5 ≤ A < 5' },
    ],
    applications: [
      'Estimating % error in acceleration due to gravity g = 4π²l / T² using a pendulum.',
      'Checking conversion factors such as 1 joule = 10⁷ erg.',
    ],
    examples: [
      {
        title: 'Percentage Error in Volume (Ex. 1.6)',
        problem: 'If mass m = (5 ± 0.15) kg and density ρ = (5 ± 0.2) kg/m³, find maximum percentage error in volume V = m / ρ.',
        steps: [
          '%ΔV = (Δm/m + Δρ/ρ) × 100%.',
          '= (0.15/5 + 0.2/5) × 100% = (0.03 + 0.04) × 100%.',
          '= 7%.',
        ],
        answer: '7%',
      },
    ],
    keyPoints: [
      'Radius of Earth = 6400 km = 0.64 × 10⁷ m → order of magnitude is 7 (since 0.5 ≤ 0.64 < 5).',
      'Dimensions cannot find dimensionless constants like 2π or ½, nor handle trig/exp functions.',
      'Relative errors always add in multiplication, division, and powers.',
    ],
    diagramKey: 'si-errors',
    diagramCaption: 'Explore absolute, relative, and percentage errors along with significant-figure rounding rules.',
  },

  // CH 2: Mathematical Methods (pp. 16-29)
  {
    id: 'phy-2-c1',
    chapterId: 'phy-2',
    subjectId: 'physics',
    order: 1,
    title: 'Vectors, Parallelogram Law, Dot & Cross Product',
    difficulty: 'Medium',
    published: true,
    simpleExplanation:
      'Scalars have only magnitude; vectors have magnitude and direction and obey vector addition laws. Dot product multiplies parallel components to yield a scalar, while cross product uses the right-hand rule to yield a perpendicular vector.',
    detailedExplanation:
      'By the parallelogram law, two vectors P and Q inclined at angle θ give resultant magnitude R = √(P² + Q² + 2PQ cos θ) at direction α = tan⁻¹[(Q sin θ)/(P + Q cos θ)] with P. Any vector resolves into rectangular components Rₓ = R cos θ, Rᵧ = R sin θ, R = Rₓî + Rᵧĵ + R_z k̂. Scalar (dot) product P·Q = PQ cos θ = PₓQₓ + PᵧQᵧ + P_z Q_z is commutative (e.g., Work W = F·s, Power P = F·v). Vector (cross) product P×Q = PQ sin θ ûᵣ is non-commutative (P×Q = −Q×P) and its magnitude equals the area of the parallelogram formed by P and Q (e.g., Torque τ = r×F, Angular momentum L = r×p).',
    definitions: [
      { term: 'Unit Vector', meaning: 'Vector of unit magnitude pointing in the direction of a given non-zero vector (û = M⃗/M).' },
      { term: 'Zero (Null) Vector', meaning: 'A vector of zero magnitude with arbitrary direction.' },
    ],
    formulas: [
      { label: 'Parallelogram Law', expression: 'R = √(P² + Q² + 2PQ cos θ)' },
      { label: 'Scalar (Dot) Product', expression: 'P⃗ · Q⃗ = PQ cos θ = PₓQₓ + PᵧQᵧ + P_zQ_z' },
      { label: 'Vector (Cross) Product', expression: '|P⃗ × Q⃗| = PQ sin θ' },
    ],
    applications: [
      'Computing true boat velocity across a flowing river (Ex. 2.3).',
      'Calculating work done, torque, and angular momentum in mechanics.',
    ],
    examples: [
      {
        title: 'Boat Crossing a River (Ex. 2.3)',
        problem: 'Stream flows East at 5 km/hr. A boat heads North at 20 km/hr relative to still water. Find resultant velocity.',
        steps: [
          'Velocities are perpendicular (θ = 90°).',
          'R = √(20² + 5²) = √425 = 20.61 km/hr.',
          'Direction α = tan⁻¹(5/20) = 14°04′ east of north.',
        ],
        answer: '20.61 km/hr at 14°04′ east of north',
      },
    ],
    keyPoints: [
      'î·î = ĵ·ĵ = k̂·k̂ = 1 and î·ĵ = ĵ·k̂ = k̂·î = 0.',
      'î×ĵ = k̂, ĵ×k̂ = î, k̂×î = ĵ (reversing flips the sign).',
      'Derivative rule d(xⁿ)/dx = n·xⁿ⁻¹; definite integral ∫xⁿ dx = xⁿ⁺¹/(n+1).',
    ],
    diagramKey: 'vector-addition',
    diagramCaption: 'Interactive Parallelogram Law: adjust vector Q and angle θ to watch resultant R update.',
  },

  // CH 3: Motion in a Plane (pp. 30-46)
  {
    id: 'phy-3-c1',
    chapterId: 'phy-3',
    subjectId: 'physics',
    order: 1,
    title: 'Projectile Motion, Graphs & Conical Pendulum',
    difficulty: 'Hard',
    published: true,
    simpleExplanation:
      'Two-dimensional motion splits cleanly into independent horizontal (x) and vertical (y) motions. A projectile traces a parabola under gravity, while uniform circular motion keeps speed constant with acceleration pointing toward the centre.',
    detailedExplanation:
      'For uniform rectilinear acceleration, slope of a v–t graph gives acceleration and area under it gives displacement (v = u + at, s = ut + ½at², v² − u² = 2as). Relative velocity is v⃗_AB = v⃗_A − v⃗_B. For a projectile launched at speed u and angle θ: trajectory y = (tan θ)x − [g/(2u² cos²θ)]x², time of flight T = (2u sin θ)/g, max height H = (u² sin²θ)/(2g), horizontal range R = (u² sin 2θ)/g (maximum u²/g at θ = 45°). For Uniform Circular Motion (UCM) of radius r and speed v, angular speed ω = v/r = 2π/T and centripetal acceleration a = ω²r = v²/r toward centre. A conical pendulum of length l and semi-vertical angle θ has period T = 2π√(l cos θ / g).',
    definitions: [
      { term: 'Uniform Circular Motion', meaning: 'Motion along a circular path at constant speed with acceleration directed toward the centre.' },
      { term: 'Conical Pendulum', meaning: 'A bob revolving in a horizontal circle so the string traces out a cone.' },
    ],
    formulas: [
      { label: 'Projectile Formulas', expression: 'T = 2u sin θ/g · H = u² sin²θ/(2g) · R = u² sin 2θ/g' },
      { label: 'Centripetal Force', expression: 'F = mω²r = mv² / r = mωv' },
      { label: 'Conical Pendulum', expression: 'T = 2π √(l cos θ / g) = 2π √(h / g)' },
    ],
    applications: [
      'Analyzing balls thrown from moving vehicles and javelin trajectories.',
      'Designing banked circular tracks and satellite circular orbits.',
    ],
    examples: [
      {
        title: 'Centripetal Force in UCM (Ex. 3.8)',
        problem: 'A 50 g object moves in a circle with ω = 5 rad/s and linear speed v = 25 m/s. Find radius and centripetal force.',
        steps: [
          'Radius r = v / ω = 25 / 5 = 5 m.',
          'Mass m = 0.05 kg.',
          'F = mv²/r = (0.05 × 25²)/5 = 6.25 N.',
        ],
        answer: 'r = 5 m,  F = 6.25 N',
      },
    ],
    keyPoints: [
      'Distance travelled in successive equal intervals from rest follows 1 : 3 : 5 : 7...',
      'At maximum height of a projectile, vertical velocity is 0, horizontal velocity is u cos θ.',
      'In UCM, speed is constant while velocity and acceleration continually change direction.',
    ],
    diagramKey: 'projectile-motion',
    diagramCaption: 'Interactive Projectile Lab: change launch speed u and angle θ to measure R, H, and T.',
  },

  // CH 4: Laws of Motion (pp. 47-77)
  {
    id: 'phy-4-c1',
    chapterId: 'phy-4',
    subjectId: 'physics',
    order: 1,
    title: 'Newton’s Laws, Collisions, Impulse & Centre of Mass',
    difficulty: 'Medium',
    published: true,
    simpleExplanation:
      'Force equals rate of change of momentum (F = dp/dt). In any isolated collision, total momentum is conserved, while the coefficient of restitution e tells us how elastic the bounce is. For extended objects, motion tracks the centre of mass.',
    detailedExplanation:
      'Nature has four fundamental forces: Gravitational (weakest, infinite range), Electromagnetic (governs friction/normal/tension), Strong nuclear (strongest, <10⁻¹⁴ m), and Weak nuclear (beta decay, ~10⁻¹⁶ m). In non-inertial accelerating frames, add pseudo force −ma⃗. For head-on collisions, coefficient of restitution e = (v₂ − v₁)/(u₁ − u₂): e = 1 (elastic, KE conserved), 0 < e < 1 (inelastic), e = 0 (perfectly inelastic, ΔKE = ½[m₁m₂/(m₁+m₂)](u₁−u₂)²). Impulse J⃗ = Δp⃗ = F⃗t = ∫F⃗dt. Rotational analogue of force is torque τ⃗ = r⃗ × F⃗. A couple produces pure rotation independent of the axis. Centre of mass: r⃗_cm = (Σm_i r⃗_i) / M.',
    definitions: [
      { term: 'Coefficient of Restitution (e)', meaning: 'Ratio of relative speed of separation to relative speed of approach.' },
      { term: 'Impulse (J)', meaning: 'Change in linear momentum caused by a large force acting over a very short time.' },
      { term: 'Conservative Force', meaning: 'Force whose work depends only on initial and final positions, not on the path.' },
    ],
    formulas: [
      { label: 'Newton Second Law', expression: 'F⃗ = dp⃗/dt = m a⃗ (constant mass)' },
      { label: 'Perfectly Inelastic KE Loss', expression: 'ΔKE = ½ [m₁m₂ / (m₁ + m₂)] (u₁ − u₂)²' },
      { label: 'Torque & Centre of Mass', expression: 'τ⃗ = r⃗ × F⃗ · x_cm = (Σmᵢxᵢ) / M' },
    ],
    applications: [
      'Wicket-keepers pulling hands back to lengthen collision time and lower impact force.',
      'High-jumper Fosbury Flop where the centre of mass passes below the bar.',
    ],
    examples: [
      {
        title: 'Work by Variable Force (Ex. 4.4)',
        problem: 'A force F = 3x² − 2x + 1 N moves a body from x = 0.2 m to x = 0.4 m. Calculate work done.',
        steps: [
          'Integrate W = ∫(3x² − 2x + 1) dx = [x³ − x² + x] from 0.2 to 0.4.',
          'At 0.4: 0.064 − 0.16 + 0.4 = 0.304 J.',
          'At 0.2: 0.008 − 0.04 + 0.2 = 0.168 J → Difference = 0.136 J.',
        ],
        answer: 'W = 0.136 J',
      },
    ],
    keyPoints: [
      'Action and reaction act on DIFFERENT bodies, so they never cancel each other.',
      'Strong nuclear force is charge-independent; gravitational force is ~10⁻³⁹ times weaker.',
      'Centre of mass need not lie inside the physical body (e.g., ring or C-shaped rod).',
    ],
    diagramKey: 'newton-collisions',
    diagramCaption: 'Compare elastic and inelastic collisions, momentum conservation, and kinetic energy retention.',
  },

  // CH 5: Gravitation (pp. 78-99)
  {
    id: 'phy-5-c1',
    chapterId: 'phy-5',
    subjectId: 'physics',
    order: 1,
    title: 'Kepler’s Laws, Variation of g & Satellites',
    difficulty: 'Medium',
    published: true,
    simpleExplanation:
      'Every mass attracts every other mass with force F = Gm₁m₂/r². Acceleration due to gravity g is maximum at Earth’s poles, drops as you go higher or deeper, and becomes zero at Earth’s centre. Satellites orbit smoothly when horizontal speed equals critical velocity.',
    detailedExplanation:
      'Kepler’s three laws: (1) Elliptical orbits with Sun at one focus, (2) Equal areas swept in equal times (conservation of angular momentum), (3) T² ∝ r³. Universal law: F = Gm₁m₂/r² with G = 6.67 × 10⁻¹¹ N·m²/kg². Surface gravity g = GM/R². At small altitude h ≪ R, g_h ≈ g(1 − 2h/R); at depth d, g_d = g(1 − d/R); at latitude θ, g′ = g − Rω²cos²θ. Gravitational potential energy U = −GMm/r. Escape velocity v_e = √(2GM/R) ≈ 11.2 km/s. Critical orbital velocity v_c = √[GM/(R+h)] (≈ 7.92 km/s near Earth). Satellite period T = 2π√[(R+h)³/GM]. Total energy TE = −GMm/(2r) and Binding Energy BE = +GMm/(2r) = +KE.',
    definitions: [
      { term: 'Escape Velocity (v_e)', meaning: 'Minimum vertical speed to leave Earth’s gravitational pull completely (11.2 km/s).' },
      { term: 'Binding Energy', meaning: 'Minimum energy supplied to an orbiting satellite to free it to infinity (+GMm / 2r).' },
    ],
    formulas: [
      { label: 'Gravity Variation', expression: 'g_h ≈ g(1 − 2h/R) · g_d = g(1 − d/R)' },
      { label: 'Orbital & Escape Speed', expression: 'v_c = √(GM/r) · v_e = √(2GM/R)' },
      { label: 'Satellite Energies', expression: 'KE = +GMm/2r · PE = −GMm/r · BE = +GMm/2r' },
    ],
    applications: [
      'Geostationary communication satellites (24 h period) like INSAT.',
      'Polar weather satellites orbiting at 500–800 km altitude (~85 min period).',
    ],
    examples: [
      {
        title: 'Altitude for 10% Drop in g (Ex. 5.7)',
        problem: 'At what height h above Earth (R = 6400 km) does g decrease by 10%?',
        steps: [
          'g_h / g = 0.9 = 1 − 2h/R.',
          '2h/R = 0.1 → h = R/20.',
          'h = 6400 / 20 = 320 km.',
        ],
        answer: 'h = 320 km',
      },
    ],
    keyPoints: [
      'g is maximum at the poles (9.8322 m/s²) and minimum at the equator (9.7804 m/s²).',
      'At the centre of Earth (d = R), g_d = 0 and weight is zero.',
      'Astronauts feel weightlessness because both satellite and astronaut are in continuous free fall.',
    ],
    diagramKey: 'kepler-gravitation',
    diagramCaption: 'Inspect Kepler’s orbital sweep areas, gravitational field variation, and escape velocity.',
  },

  // CH 6: Mechanical Properties of Solids (pp. 100-113)
  {
    id: 'phy-6-c1',
    chapterId: 'phy-6',
    subjectId: 'physics',
    order: 1,
    title: 'Stress, Strain, Moduli of Elasticity & Friction',
    difficulty: 'Medium',
    published: true,
    simpleExplanation:
      'Within the elastic limit, stress is directly proportional to strain (Hooke’s law). Three moduli measure resistance to stretching (Young’s), squashing volume (Bulk), and twisting shape (Rigidity). Friction opposes sliding and adjusts automatically up to a limit.',
    detailedExplanation:
      'Stress = |F|/A (SI unit Pa or N/m², dimensions [L⁻¹M¹T⁻²]); strain = ΔL/L (dimensionless). Young’s modulus Y = MgL/(πr²l), Bulk modulus K = V(dP/dV) (reciprocal is compressibility), Rigidity modulus η = F/(Aθ). Poisson’s ratio σ = lateral strain / linear strain (dimensionless, typically 0.25–0.35 for metals). Strain energy per unit volume = ½(stress)(strain) = ½Y(strain)² = (stress)²/(2Y). Stress-strain curve marks proportional limit A, yield point B (elastic limit), plastic flow, and fracture D. Limiting static friction F_L = μ_s N; kinetic friction F_k = μ_k N; generally μ_s > μ_k > rolling friction.',
    definitions: [
      { term: 'Hooke’s Law', meaning: 'Within elastic limit, stress is directly proportional to strain.' },
      { term: 'Elastic Hysteresis', meaning: 'Lagging of strain behind stress during unloading (e.g., vulcanized rubber).' },
      { term: 'Toughness', meaning: 'Ability of a material to resist fracturing when force is applied.' },
    ],
    formulas: [
      { label: 'Elastic Moduli', expression: 'Y = FL/(Al) · K = V(dP/dV) · η = F/(Aθ)' },
      { label: 'Strain Energy / Volume', expression: 'u = ½(stress)(strain) = ½Y(strain)²' },
      { label: 'Friction Laws', expression: 'F_L = μ_s N · F_k = μ_k N' },
    ],
    applications: [
      'Selecting ductile metals like steel for bridges and beams.',
      'Using ball bearings and lubricants to lower friction in machines.',
    ],
    examples: [
      {
        title: 'Bulk Pressure Change (Ex. 6.3)',
        problem: 'A 1 m³ cube shrinks by 1.5×10⁻⁵ m³. Bulk modulus K = 6.6×10¹⁰ N/m². Find dP.',
        steps: [
          'K = V(dP/dV) → dP = K(dV/V).',
          'dP = (6.6 × 10¹⁰ × 1.5 × 10⁻⁵) / 1.',
          'dP = 9.9 × 10⁵ N/m².',
        ],
        answer: 'dP = 9.9 × 10⁵ N/m²',
      },
    ],
    keyPoints: [
      'Young’s modulus and rigidity modulus exist only for solids; bulk modulus applies to solids, liquids, and gases.',
      'Strain and Poisson’s ratio are both dimensionless and unitless.',
      'Quartz fibre is the closest near-ideal elastic solid; putty is near-ideal plastic.',
    ],
    diagramKey: 'stress-strain',
    diagramCaption: 'Interactive Stress–Strain Curve: slide through Elastic, Yield, Plastic, and Fracture regions.',
  },

  // CH 7: Thermal Properties of Matter (pp. 114-141)
  {
    id: 'phy-7-c1',
    chapterId: 'phy-7',
    subjectId: 'physics',
    order: 1,
    title: 'Temperature Scales, Thermal Expansion & Heat Transfer',
    difficulty: 'Medium',
    published: true,
    simpleExplanation:
      'Temperature measures average kinetic energy per particle, while heat is energy flowing due to temperature difference. Solids expand in length (α), area (β = 2α), and volume (γ = 3α). Heat moves by conduction, convection, or radiation.',
    detailedExplanation:
      'Scale relation: T_C/100 = (T_F − 32)/180 = (T_K − 273.15)/100. Ideal gas law: PV = nRT (R = 8.31 J·K⁻¹·mol⁻¹). Triple point of water is 273.16 K at 6.11 × 10² Pa. Thermal expansion coefficients satisfy α : β : γ = 1 : 2 : 3. Heat equation Q = m·s·ΔT; latent heat Q = mL (water: L_f = 3.33×10⁵ J/kg, L_v = 22.6×10⁵ J/kg). Conduction rate P_cond = kA(T₁ − T₂)/x; thermal resistance R_T = x/(kA). Newton’s law of cooling: dT/dt = C(T − T₀).',
    definitions: [
      { term: 'Absolute Zero', meaning: 'Theoretical lowest temperature (−273.15 °C or 0 K) where ideal gas pressure drops to zero.' },
      { term: 'Triple Point', meaning: 'Unique temperature & pressure where solid, liquid, and vapour coexist (273.16 K for water).' },
    ],
    formulas: [
      { label: 'Temperature Scales', expression: 'T_C/100 = (T_F − 32)/180 = (T_K − 273.15)/100' },
      { label: 'Expansion Ratio', expression: 'α : β : γ = 1 : 2 : 3' },
      { label: 'Conduction & Cooling', expression: 'Q/t = kA(T₁ − T₂)/x · dT/dt = C(T − T₀)' },
    ],
    applications: [
      'Expansion gaps left between railway track segments.',
      'Steam burns are harsher than boiling water because steam carries 22.6×10⁵ J/kg extra latent heat.',
    ],
    examples: [
      {
        title: 'Normal Body Temp Conversion (Ex. 7.2)',
        problem: 'Convert 98.4 °F into Celsius.',
        steps: [
          'T_C = (100/180) × (T_F − 32).',
          '= (5/9) × (98.4 − 32) = (5/9) × 66.4.',
          '= 36.89 °C.',
        ],
        answer: '36.89 °C',
      },
    ],
    keyPoints: [
      '−40 °C equals −40 °F; 574.59 °F equals 574.59 K.',
      'Water expands when freezing from 4 °C to 0 °C (negative slope of fusion curve).',
      'Radiation travels at speed of light and needs no material medium.',
    ],
    diagramKey: 'thermal-phase',
    diagramCaption: 'Trace heating curves, latent heat plateaus, and solid–liquid–gas phase transitions.',
  },

  // CH 8: Sound (pp. 142-158)
  {
    id: 'phy-8-c1',
    chapterId: 'phy-8',
    subjectId: 'physics',
    order: 1,
    title: 'Speed of Sound, Laplace Correction & Doppler Effect',
    difficulty: 'Hard',
    published: true,
    simpleExplanation:
      'Sound travels as a longitudinal mechanical wave through compressions and rarefactions. Laplace fixed Newton’s formula by treating sound propagation as adiabatic, matching the measured 332.3 m/s in air. Relative motion shifts perceived pitch—the Doppler effect.',
    detailedExplanation:
      'Fundamental wave relation: v = nλ, where frequency n stays unchanged across media. Newton assumed isothermal elasticity (giving 279.9 m/s, 16% low). Laplace corrected it to adiabatic elasticity E = γP (γ = C_p/C_v = 1.41 for air), yielding v = √(γP/ρ) = 332.3 m/s at NTP. Pressure at constant temperature does NOT affect speed of sound; speed increases with √T (≈ +0.61 m/s per °C rise) and humidity (moist air is less dense). Echo requires minimum 17.2 m distance at 22 °C (human persistence = 0.1 s). Loudness in decibels: L_dB = 10 log₁₀(I/I₀), I₀ = 10⁻¹² W/m². Doppler formula: n = n₀[(v ± v_L)/(v ∓ v_s)] (upper signs for approach, lower for recede).',
    definitions: [
      { term: 'Reverberation', meaning: 'Persistence of sound after source stops due to multiple reflections from nearby walls (<15 m).' },
      { term: 'Doppler Effect', meaning: 'Apparent change in observed sound frequency due to relative motion between source and listener.' },
    ],
    formulas: [
      { label: 'Laplace Formula', expression: 'v = √(γP / ρ) · v ≈ v₀ + 0.61 t' },
      { label: 'Decibel Loudness', expression: 'L_dB = 10 log₁₀ (I / I₀),  I₀ = 10⁻¹² W/m²' },
      { label: 'Doppler Shift', expression: 'n = n₀ [ (v ± v_L) / (v ∓ v_s) ]' },
    ],
    applications: [
      'SONAR underwater depth mapping and medical ultrasound imaging.',
      'Acoustic hall design using parabolic backdrops and sound-absorbing tiles.',
    ],
    examples: [
      {
        title: 'Echo Distance Timing (Ex. 8.4)',
        problem: 'A man shouts 40 m from a high wall (v = 330 m/s). When does he hear the echo?',
        steps: [
          'Total round-trip distance = 2 × 40 = 80 m.',
          'Time t = 80 / 330 = 0.24 s.',
        ],
        answer: '0.24 s',
      },
    ],
    keyPoints: [
      'Sound travels fastest in solids, then liquids, slowest in gases, and never in vacuum.',
      'Longitudinal waves cannot be polarized; transverse waves can.',
      'At constant temperature, changing air pressure has ZERO effect on sound speed.',
    ],
    diagramKey: 'sound-doppler',
    diagramCaption: 'Observe wavefront compression and apparent pitch shift in the Doppler effect.',
  },

  // CH 9: Optics (pp. 159-187)
  {
    id: 'phy-9-c1',
    chapterId: 'phy-9',
    subjectId: 'physics',
    order: 1,
    title: 'Refraction, TIR, Lenses, Prisms & Instruments',
    difficulty: 'Hard',
    published: true,
    simpleExplanation:
      'Light bends when entering a medium of different refractive index (Snell’s law). Above the critical angle, it reflects entirely inside—total internal reflection—powering optical fibres. Lenses obey the lens makers’ equation and power prisms, microscopes, and telescopes.',
    detailedExplanation:
      'Snell’s law: n₁ sin θ₁ = n₂ sin θ₂; absolute refractive index n = c/v; apparent depth relation n = Real depth / Apparent depth. Critical angle sin i_c = 1/μ (~42° for glass, 48.6° for water). Mirror equation 1/f = 1/v + 1/u; thin lens equation 1/f = 1/v − 1/u; focal power P = 1/f (dioptre). Lens makers’ equation: 1/f = (n − 1)(1/R₁ − 1/R₂). For a prism: A = r₁ + r₂, i + e = A + δ, prism formula n = sin[(A+δ_m)/2] / sin(A/2); thin prism δ = A(n − 1); dispersive power ω = (n_V − n_R)/(n_Y − 1). Simple microscope M = D/f to 1 + D/f (D = 25 cm); astronomical telescope M = f_o/f_e, L = f_o + f_e.',
    definitions: [
      { term: 'Total Internal Reflection', meaning: 'Complete reflection inside a denser medium when angle of incidence exceeds critical angle i_c.' },
      { term: 'Chromatic Aberration', meaning: 'Defect where a lens focuses different colours at different points along the axis.' },
    ],
    formulas: [
      { label: 'Snell & Critical Angle', expression: 'n₁ sin θ₁ = n₂ sin θ₂ · sin i_c = 1 / n' },
      { label: 'Lens Makers’ Equation', expression: '1/f = (n − 1)(1/R₁ − 1/R₂)' },
      { label: 'Prism & Telescope', expression: 'δ = A(n − 1) · M = f_o / f_e, L = f_o + f_e' },
    ],
    applications: [
      'Low-loss, EM-immune optical fibre cables carrying 90,000+ signals.',
      'Parabolic mirrors eliminating spherical aberration in headlights & telescopes.',
    ],
    examples: [
      {
        title: 'Astronomical Telescope (Ex. 9.14)',
        problem: 'Objective f_o = 1 m and normal-adjustment length L = 1.05 m. Find eyepiece focal length and magnifying power.',
        steps: [
          'L = f_o + f_e → f_e = 1.05 − 1 = 0.05 m = 5 cm.',
          'M = f_o / f_e = 1 / 0.05 = 20.',
        ],
        answer: 'f_e = 5 cm,  M = 20',
      },
    ],
    keyPoints: [
      'Chromatic aberration does NOT occur in spherical mirrors.',
      'Primary rainbow forms from 1 internal reflection (41°–43°, red outside); secondary from 2 (51°–54°, violet outside).',
      'Frequency of light stays unchanged when moving between air and glass.',
    ],
    diagramKey: 'optics-ray',
    diagramCaption: 'Trace principal rays through a convex lens to see real, inverted, and virtual images.',
  },

  // CH 10: Electrostatics (pp. 188-206)
  {
    id: 'phy-10-c1',
    chapterId: 'phy-10',
    subjectId: 'physics',
    order: 1,
    title: 'Coulomb’s Law, Electric Field, Gauss’ Law & Dipoles',
    difficulty: 'Medium',
    published: true,
    simpleExplanation:
      'Electric charge is quantized in multiples of e = 1.6×10⁻¹⁹ C and always conserved. Like charges repel and unlike charges attract via Coulomb’s inverse-square law. Gauss’ law connects closed-surface flux directly to enclosed net charge.',
    detailedExplanation:
      'Coulomb’s law: F = [1/(4πε₀ε_r)]·q₁q₂/r² where 1/(4πε₀) = 9×10⁹ N·m²/C² and ε₀ = 8.85×10⁻¹² C²/(N·m²). Relative permittivity K = ε/ε₀ = F_vac/F_med (water ≈ 80). Electric field E = F/q = Q/(4πε₀r²); uniform field between parallel plates E = V/d. Electric flux Φ_E = ∮E⃗·dS⃗ = Q/ε₀ (Gauss’ law, independent of shape/radius). Dipole moment p⃗ = q(2l⃗) from −q to +q. Torque in uniform field τ⃗ = p⃗×E⃗ (max pE at 90°). Axial field E_a = 2p/(4πε₀r³); equatorial field E_eq = p/(4πε₀r³) (E_a = 2E_eq).',
    definitions: [
      { term: 'Quantization of Charge', meaning: 'Any charge is an integral multiple of elementary charge e (q = ±ne).' },
      { term: 'Electric Dipole', meaning: 'Pair of equal and opposite charges separated by a finite distance 2l.' },
    ],
    formulas: [
      { label: 'Coulomb Law', expression: 'F = (1 / 4πε₀ε_r) · q₁q₂ / r²' },
      { label: 'Gauss Law & Flux', expression: 'Φ_E = ∮ E⃗·dS⃗ = Q / ε₀' },
      { label: 'Dipole Field & Torque', expression: 'E_a = 2 E_eq · τ = pE sin θ' },
    ],
    applications: [
      'Photocopiers, inkjet printers, and electrostatic precipitators.',
      'Earthing fuel tankers to prevent static sparks.',
    ],
    examples: [
      {
        title: 'Electrons in 1 Coulomb (Ex. 10.2)',
        problem: 'How many electrons carry a total charge of 1 C?',
        steps: [
          'n = q / e = 1 / (1.6 × 10⁻¹⁹).',
          'n = 6.25 × 10¹⁸ electrons.',
        ],
        answer: '6.25 × 10¹⁸ electrons',
      },
    ],
    keyPoints: [
      'Electric field lines never intersect and never pass inside a conductor (E = 0 inside).',
      'Electrostatic force between two protons is ~10³⁶ times stronger than gravity.',
      'Flux through concentric spheres of radii 2 cm and 4 cm enclosing the same charge has ratio 1 : 1.',
    ],
    diagramKey: 'electrostatics-dipole',
    diagramCaption: 'Visualize electric field lines from positive to negative charge around an electric dipole.',
  },

  // CH 11: Electric Current Through Conductors (pp. 207-220)
  {
    id: 'phy-11-c1',
    chapterId: 'phy-11',
    subjectId: 'physics',
    order: 1,
    title: 'Ohm’s Law, Resistors, Colour Code & Cells',
    difficulty: 'Easy',
    published: true,
    simpleExplanation:
      'Current I = q/t flows when a potential difference drives electrons at drift speed v_d. Ohm’s law relates V = IR for ohmic conductors. Resistors combine simply in series (R₁+R₂) or parallel (1/R₁+1/R₂), and batteries carry internal resistance r.',
    detailedExplanation:
      'Current density J = I/A = nev_d; drift speed v_d = eEτ/m (~10⁻⁴ m/s in copper). Ohm’s law: V = IR, resistivity ρ = RA/l = m/(ne²τ) (SI unit Ω·m), conductivity σ = 1/ρ. Temperature variation: R_T = R₀[1 + α(T − T₀)]. Power P = IV = I²R = V²/R. Resistor 4-band colour code uses B B R O Y G B V G W (0–9) with Gold (±5%), Silver (±10%). Series: R_s = ΣRᵢ. Parallel: 1/R_p = Σ(1/Rᵢ). Real cell terminal voltage V = ε − Ir; max current I_max = ε/r.',
    definitions: [
      { term: 'Drift Velocity (v_d)', meaning: 'Average steady speed of free electrons drifting opposite to the applied electric field.' },
      { term: 'Superconductivity', meaning: 'Sudden drop of resistivity to zero below a critical temperature T_c (e.g., Hg at 4.2 K).' },
    ],
    formulas: [
      { label: 'Ohm & Power', expression: 'V = IR · P = IV = I²R = V² / R' },
      { label: 'Series & Parallel', expression: 'R_s = R₁ + R₂ · 1/R_p = 1/R₁ + 1/R₂' },
      { label: 'Cell Voltage & Drift', expression: 'V = ε − Ir · I = n A v_d e' },
    ],
    applications: [
      'Domestic wiring (parallel), rheostats for current control, and LED/battery circuits.',
      'Hydrogen fuel cell electric vehicles (FCVs).',
    ],
    examples: [
      {
        title: 'Series–Parallel Network (Ex. 11.5)',
        problem: '3 Ω and 6 Ω are in parallel, connected in series with 5 Ω across a 14 V battery. Find total resistance and current.',
        steps: [
          'R_p = (3 × 6)/(3 + 6) = 2 Ω.',
          'R_T = 2 + 5 = 7 Ω.',
          'I = V / R_T = 14 / 7 = 2 A.',
        ],
        answer: 'R_T = 7 Ω,  I = 2 A',
      },
    ],
    keyPoints: [
      'Ohmic conductors (metals, nichrome) have straight-line V–I graphs through origin; diodes/electrolytes are non-ohmic.',
      '1 kWh = 1 unit of electrical energy.',
      'At constant power ratings on 230 V, a 100 W bulb has LOWER resistance than a 25 W bulb.',
    ],
    diagramKey: 'ohm-circuit',
    diagramCaption: 'Interactive Ohm’s Law & Resistor Lab: adjust V, R₁, R₂ and switch Series vs Parallel.',
  },

  // CH 12: Magnetism (pp. 221-228)
  {
    id: 'phy-12-c1',
    chapterId: 'phy-12',
    subjectId: 'physics',
    order: 1,
    title: 'Bar Magnet, Gauss’ Law & Earth’s Magnetism',
    difficulty: 'Easy',
    published: true,
    simpleExplanation:
      'Unlike electric charges, isolated magnetic poles never exist—every magnet is a dipole. Magnetic field lines always form closed loops. Earth behaves like a giant bar magnet described by declination, angle of dip, and horizontal field B_H.',
    detailedExplanation:
      'Magnetic dipole moment m⃗ = q_m(2l⃗) from South to North pole (SI unit A·m²); magnetic length 2l = (5/6) × geometric length. Flux Φ = BA (weber, Wb); field B (tesla, 1 T = 10⁴ gauss). Short bar magnet fields: axial B_a = (μ₀/4π)(2m/r³), equatorial B_eq = −(μ₀/4π)(m/r³), general point B = (μ₀/4π)(m/r³)√(3cos²θ + 1). Gauss’ law for magnetism: ∮B⃗·dS⃗ = 0 (no magnetic monopoles). Earth’s field splits into horizontal B_H = B cos φ and vertical B_V = B sin φ, so tan φ = B_V / B_H.',
    definitions: [
      { term: 'Magnetic Declination (α)', meaning: 'Angle between geographic meridian and magnetic meridian at a place.' },
      { term: 'Angle of Dip (φ)', meaning: 'Angle made by Earth’s resultant magnetic field with the horizontal.' },
    ],
    formulas: [
      { label: 'Dipole Field', expression: 'B_axis = 2 B_eq = (μ₀/4π)(2m/r³)' },
      { label: 'Gauss Law (Magnetism)', expression: '∮ B⃗ · dS⃗ = 0' },
      { label: 'Earth Field', expression: 'B_H = B cos φ,  B_V = B sin φ,  tan φ = B_V/B_H' },
    ],
    applications: [
      'Compass navigation and isomagnetic charts (isogonic/isodynamic/aclinic lines).',
    ],
    examples: [
      {
        title: 'Equal Horizontal & Vertical Components',
        problem: 'If B_H = B_V at a location, what is the angle of dip φ?',
        steps: [
          'tan φ = B_V / B_H = 1.',
          'Therefore φ = 45°.',
        ],
        answer: 'φ = 45°',
      },
    ],
    keyPoints: [
      'Inside a bar magnet, magnetic field lines run from South pole to North pole.',
      'At the magnetic equator, B_V = 0 and φ = 0°; at magnetic poles, B_H = 0 and φ = 90°.',
      'Magnetic declination in Mumbai is 0°58′ west and Delhi is 0°41′ east.',
    ],
    diagramKey: 'magnetism-field',
    diagramCaption: 'Inspect closed magnetic field loops around a bar magnet and Earth’s magnetic dipole.',
  },

  // CH 13: EM Waves and Communication System (pp. 229-241)
  {
    id: 'phy-13-c1',
    chapterId: 'phy-13',
    subjectId: 'physics',
    order: 1,
    title: 'EM Spectrum, Propagation & Modulation',
    difficulty: 'Medium',
    published: true,
    simpleExplanation:
      'Accelerated charges radiate electromagnetic waves made of perpendicular oscillating electric and magnetic fields traveling at c = 3×10⁸ m/s in vacuum. Radio, TV, and mobile networks rely on sky/space wave propagation and modulation.',
    detailedExplanation:
      'Maxwell’s four equations predict EM waves traveling along E⃗ × B⃗ with c = 1/√(μ₀ε₀) = E₀/B₀ = 3×10⁸ m/s. Energy divides equally between electric and magnetic fields. Spectrum (decreasing frequency): γ-rays → X-rays → UV → Visible (380–750 nm) → IR → Microwaves → Radio waves. Propagation modes: Ground (<2 MHz, local), Sky (3–30 MHz, reflected by ionosphere), Space (LOS >30 MHz, TV/satellite). Line-of-sight range d = √(2Rh) for antenna height h (R = 6400 km); between two towers d_max = √(2Rh_t) + √(2Rh_r). Modulation (AM, FM, PM) loads low-frequency audio onto a high-frequency carrier wave.',
    definitions: [
      { term: 'Modulation', meaning: 'Superimposing a low-frequency message signal onto a high-frequency carrier wave.' },
      { term: 'Attenuation', meaning: 'Loss of signal strength while traveling through a communication channel.' },
    ],
    formulas: [
      { label: 'Speed & Ratio', expression: 'c = 1/√(μ₀ε₀) = E₀ / B₀ = 3 × 10⁸ m/s' },
      { label: 'Line-of-Sight Range', expression: 'd = √(2 R h)  (R = 6400 km)' },
      { label: 'Dual Tower Range', expression: 'd_max = √(2Rh_t) + √(2Rh_r)' },
    ],
    applications: [
      'Microwaves for satellite communication and radar.',
      'Infrared for thermal imaging, remote controls, and greenhouse heating.',
    ],
    examples: [
      {
        title: 'TV Antenna Range (Ex. 13.8)',
        problem: 'A TV transmitting tower is 128 m tall (R = 6400 km). Find its ground coverage range.',
        steps: [
          'd = √(2 × 6.4 × 10⁶ × 128) = √(1.6384 × 10⁹).',
          'd = 4.047 × 10⁴ m = 40.47 km.',
        ],
        answer: '40.47 km',
      },
    ],
    keyPoints: [
      'Direction of EM wave propagation is always along E⃗ × B⃗.',
      'FM gives cleaner, less noisy broadcast audio than AM.',
      'Artificial communication satellites use microwaves.',
    ],
    diagramKey: 'em-spectrum',
    diagramCaption: 'Explore the full electromagnetic spectrum from radio waves to gamma rays by wavelength.',
  },

  // CH 14: Semiconductors (pp. 242-256)
  {
    id: 'phy-14-c1',
    chapterId: 'phy-14',
    subjectId: 'physics',
    order: 1,
    title: 'Band Theory, Intrinsic/Extrinsic & p-n Diode',
    difficulty: 'Easy',
    published: true,
    simpleExplanation:
      'Semiconductors like silicon and germanium sit between conductors and insulators with a small energy band gap (~1 eV). Adding tiny impurities (doping) makes n-type (extra electrons) or p-type (extra holes), which join into a one-way p-n junction diode.',
    detailedExplanation:
      'Energy gaps at 300 K: Si = 1.12 eV, Ge = 0.66 eV, Diamond = 5.47 eV. In intrinsic semiconductors, n_e = n_h. Doping with pentavalent donors (P, As, Sb) creates n-type (majority: electrons, n_e ≫ n_h). Doping with trivalent acceptors (B, Al, In) creates p-type (majority: holes, n_h ≫ n_e). Mass-action rule: n_e · n_h = n_i² (both types remain electrically neutral overall!). Joining p and n forms a depletion region with potential barrier ~0.7 V (Si) or ~0.3 V (Ge). Forward bias narrows the barrier (conducts mA — closed switch); reverse bias widens it (tiny μA leakage — open switch). Thermistors are NTC (resistance falls with T) or PTC (resistance rises with T).',
    definitions: [
      { term: 'Doping', meaning: 'Controlled addition of pentavalent or trivalent impurities to raise conductivity.' },
      { term: 'Depletion Region', meaning: 'Carrier-free zone around a p-n junction containing immobile positive and negative ions.' },
      { term: 'Knee Voltage', meaning: 'Forward voltage at which diode current rises sharply (~0.7 V Si, ~0.3 V Ge).' },
    ],
    formulas: [
      { label: 'Charge Carrier Law', expression: 'n_e · n_h = n_i²' },
      { label: 'Diode Resistances', expression: 'R_g = V/I (DC) · r_g = ΔV/ΔI (AC)' },
      { label: 'Conductivity', expression: 'σ = n q μ' },
    ],
    applications: [
      'LEDs, solar cells, photodiodes, integrated circuits (ICs), and NTC temperature sensors.',
    ],
    examples: [
      {
        title: 'Doped Silicon Carrier Density (Ex. 14.2)',
        problem: 'Pure Si has n_i = 1.5×10¹⁶ m⁻³. Indium doping raises n_h to 4.5×10²² m⁻³. Find n_e.',
        steps: [
          'Use n_e = n_i² / n_h.',
          '= (1.5 × 10¹⁶)² / (4.5 × 10²²) = (2.25 × 10³²) / (4.5 × 10²²).',
          '= 5 × 10⁹ m⁻³.',
        ],
        answer: 'n_e = 5 × 10⁹ m⁻³',
      },
    ],
    keyPoints: [
      'In semiconductors, conductivity INCREASES as temperature increases (opposite of metals).',
      'Both n-type and p-type semiconductors are electrically neutral.',
      'A reverse-biased ideal diode behaves like an open (OFF) switch.',
    ],
    diagramKey: 'semiconductor-pn',
    diagramCaption: 'Toggle forward and reverse bias across a p–n junction to inspect the depletion region.',
  },
];

export const PHYSICS_FULL_QUESTIONS: Question[] = [
  // Ch 1 c1
  { id: 'qp11-1', conceptId: 'phy-1-c1', chapterId: 'phy-1', subjectId: 'physics', difficulty: 'Easy', published: true,
    prompt: 'Light year is a unit of:', options: ['Time', 'Mass', 'Distance', 'Luminosity'], correctIndex: 2,
    explanation: 'A light year is the distance travelled by light in vacuum in one year (9.467 × 10¹⁵ m).' },
  { id: 'qp11-2', conceptId: 'phy-1-c1', chapterId: 'phy-1', subjectId: 'physics', difficulty: 'Easy', published: true,
    prompt: 'Which of the following is NOT a fundamental unit?', options: ['cm', 'kg', 'centigrade', 'volt'], correctIndex: 3,
    explanation: 'Volt is the derived SI unit of electric potential (J/C); length, mass, and temperature are fundamental.' },
  { id: 'qp11-3', conceptId: 'phy-1-c1', chapterId: 'phy-1', subjectId: 'physics', difficulty: 'Medium', published: true,
    prompt: 'The solid angle subtended by an entire sphere at its centre is:', options: ['π sr', '2π sr', '4π sr', '8π sr'], correctIndex: 2,
    explanation: 'Ω = 4πr² / r² = 4π steradians.' },
  { id: 'qp11-4', conceptId: 'phy-1-c1', chapterId: 'phy-1', subjectId: 'physics', difficulty: 'Medium', published: true,
    prompt: 'Star A is farther than star B. Which star has the larger parallax angle?', options: ['Star A', 'Star B', 'Both equal', 'Zero for both'], correctIndex: 1,
    explanation: 'Since θ = b / D, the closer star B has the larger parallax angle.' },
  { id: 'qp11-5', conceptId: 'phy-1-c1', chapterId: 'phy-1', subjectId: 'physics', difficulty: 'Hard', published: true,
    prompt: 'One parsec (pc) is approximately equal to:', options: ['1.496×10¹¹ m', '3.08×10¹⁶ m', '9.467×10¹⁵ m', '1.66×10⁻²⁷ kg'], correctIndex: 1,
    explanation: '1 pc = 1 AU / (1″ in rad) = 3.08 × 10¹⁶ m ≈ 3.26 light years.' },

  // Ch 1 c2
  { id: 'qp12-1', conceptId: 'phy-1-c2', chapterId: 'phy-1', subjectId: 'physics', difficulty: 'Easy', published: true,
    prompt: '[L¹M¹T⁻²] is the dimensional formula for:', options: ['Velocity', 'Acceleration', 'Force', 'Work'], correctIndex: 2,
    explanation: 'Force = mass × acceleration = [M¹][L¹T⁻²] = [L¹M¹T⁻²].' },
  { id: 'qp12-2', conceptId: 'phy-1-c2', chapterId: 'phy-1', subjectId: 'physics', difficulty: 'Easy', published: true,
    prompt: 'Dimensions of kinetic energy are the same as that of:', options: ['Force', 'Acceleration', 'Work', 'Pressure'], correctIndex: 2,
    explanation: 'Both kinetic energy (½mv²) and work (F·s) have dimensions [L²M¹T⁻²].' },
  { id: 'qp12-3', conceptId: 'phy-1-c2', chapterId: 'phy-1', subjectId: 'physics', difficulty: 'Medium', published: true,
    prompt: 'The error in measuring the side of a rectangle is 1%. What is the error in its area?', options: ['1%', '0.5%', '2%', '4%'], correctIndex: 2,
    explanation: 'Area = L × B → max % error = 1% + 1% = 2%.' },
  { id: 'qp12-4', conceptId: 'phy-1-c2', chapterId: 'phy-1', subjectId: 'physics', difficulty: 'Medium', published: true,
    prompt: 'How many significant figures are in 0.001405?', options: ['3', '4', '6', '7'], correctIndex: 1,
    explanation: 'Leading zeros are not significant; 1, 4, 0, and 5 give 4 significant figures.' },
  { id: 'qp12-5', conceptId: 'phy-1-c2', chapterId: 'phy-1', subjectId: 'physics', difficulty: 'Hard', published: true,
    prompt: 'For X = a⁴b³ / (c¹/³ d¹/²), if errors in a, b, c, d are 2%, 3%, 3%, 4%, the max error in X is:', options: ['12%', '16%', '20%', '24%'], correctIndex: 2,
    explanation: '4(2) + 3(3) + (1/3)(3) + (1/2)(4) = 8 + 9 + 1 + 2 = 20%.' },

  // Ch 2
  { id: 'qp2-1', conceptId: 'phy-2-c1', chapterId: 'phy-2', subjectId: 'physics', difficulty: 'Easy', published: true,
    prompt: 'The resultant of 10 N along +x and 15 N along −x is:', options: ['25 N along +x', '25 N along −x', '5 N along +x', '5 N along −x'], correctIndex: 3,
    explanation: 'Opposite vectors subtract: 15 − 10 = 5 N in the direction of the larger vector (−x).' },
  { id: 'qp2-2', conceptId: 'phy-2-c1', chapterId: 'phy-2', subjectId: 'physics', difficulty: 'Easy', published: true,
    prompt: 'For two vectors to be equal, they must have:', options: ['Same magnitude only', 'Same direction only', 'Same magnitude and direction', 'Opposite direction'], correctIndex: 2,
    explanation: 'Equality of vectors requires identical magnitude and identical direction.' },
  { id: 'qp2-3', conceptId: 'phy-2-c1', chapterId: 'phy-2', subjectId: 'physics', difficulty: 'Medium', published: true,
    prompt: 'The scalar product of two perpendicular unit vectors is:', options: ['0', '1', '−1', '2'], correctIndex: 0,
    explanation: 'cos 90° = 0, so î·ĵ = 0.' },
  { id: 'qp2-4', conceptId: 'phy-2-c1', chapterId: 'phy-2', subjectId: 'physics', difficulty: 'Medium', published: true,
    prompt: 'Magnitude of the vector product of two unit vectors inclined at 60° is:', options: ['1', '2', '3/2', '√3 / 2'], correctIndex: 3,
    explanation: '|û₁ × û₂| = (1)(1) sin 60° = √3 / 2.' },
  { id: 'qp2-5', conceptId: 'phy-2-c1', chapterId: 'phy-2', subjectId: 'physics', difficulty: 'Hard', published: true,
    prompt: 'Which vector identity is NOT correct?', options: ['A·(B+C)=A·B+A·C', 'A·B = B·A', 'A×B = B×A', 'A×(B+C)=A×B+A×C'], correctIndex: 2,
    explanation: 'Cross product is anti-commutative: A×B = −(B×A).' },

  // Ch 3
  { id: 'qp3-1', conceptId: 'phy-3-c1', chapterId: 'phy-3', subjectId: 'physics', difficulty: 'Easy', published: true,
    prompt: 'An object thrown from a moving bus is an example of:', options: ['Uniform circular motion', 'Rectilinear motion', 'Projectile motion', '1D motion'], correctIndex: 2,
    explanation: 'It combines horizontal velocity from the bus with downward gravity, tracing a parabola.' },
  { id: 'qp3-2', conceptId: 'phy-3-c1', chapterId: 'phy-3', subjectId: 'physics', difficulty: 'Easy', published: true,
    prompt: 'For a particle in uniform circular motion, which quantity stays constant?', options: ['Speed', 'Acceleration', 'Velocity', 'Displacement'], correctIndex: 0,
    explanation: 'Speed stays constant; velocity and centripetal acceleration continuously change direction.' },
  { id: 'qp3-3', conceptId: 'phy-3-c1', chapterId: 'phy-3', subjectId: 'physics', difficulty: 'Medium', published: true,
    prompt: 'The bob of a conical pendulum undergoes:', options: ['Rectilinear motion', 'Uniform motion in a horizontal circle', 'Vertical circle motion', 'Oscillatory drop'], correctIndex: 1,
    explanation: 'Its string sweeps a cone while the bob moves uniformly along a horizontal circle.' },
  { id: 'qp3-4', conceptId: 'phy-3-c1', chapterId: 'phy-3', subjectId: 'physics', difficulty: 'Medium', published: true,
    prompt: 'For uniform acceleration in rectilinear motion, which statement is NOT correct?', options: ['v–t graph is linear', 'Acceleration is slope of v–t graph', 'Area under v–t graph equals displacement', 'v–t graph is nonlinear'], correctIndex: 3,
    explanation: 'Constant acceleration produces a straight-line (linear) v–t graph.' },
  { id: 'qp3-5', conceptId: 'phy-3-c1', chapterId: 'phy-3', subjectId: 'physics', difficulty: 'Hard', published: true,
    prompt: 'A ball is thrown for a maximum horizontal range of 80 m. What maximum height does it reach?', options: ['10 m', '20 m', '40 m', '80 m'], correctIndex: 1,
    explanation: 'At θ = 45°, H = R_max / 4 = 80 / 4 = 20 m.' },

  // Ch 4
  { id: 'qp4-1', conceptId: 'phy-4-c1', chapterId: 'phy-4', subjectId: 'physics', difficulty: 'Easy', published: true,
    prompt: 'Which fundamental force is the weakest between two point masses?', options: ['Strong nuclear', 'Weak nuclear', 'Electromagnetic', 'Gravitational'], correctIndex: 3,
    explanation: 'Gravity is ~10⁻³⁹ times weaker than the strong nuclear force.' },
  { id: 'qp4-2', conceptId: 'phy-4-c1', chapterId: 'phy-4', subjectId: 'physics', difficulty: 'Easy', published: true,
    prompt: 'For a perfectly inelastic collision, the coefficient of restitution e equals:', options: ['0', '0.5', '1', '∞'], correctIndex: 0,
    explanation: 'Bodies stick together after impact, so separation speed is 0 and e = 0.' },
  { id: 'qp4-3', conceptId: 'phy-4-c1', chapterId: 'phy-4', subjectId: 'physics', difficulty: 'Medium', published: true,
    prompt: 'In an elevator accelerating downward with acceleration a, apparent weight is:', options: ['m(g + a)', 'm(g − a)', 'mg', 'zero always'], correctIndex: 1,
    explanation: 'Adding downward pseudo force effect gives N = mg − ma.' },
  { id: 'qp4-4', conceptId: 'phy-4-c1', chapterId: 'phy-4', subjectId: 'physics', difficulty: 'Medium', published: true,
    prompt: 'A lighter body A and heavier body B get the same momentum p. Which has greater kinetic energy?', options: ['A (lighter)', 'B (heavier)', 'Both equal', 'Cannot tell'], correctIndex: 0,
    explanation: 'KE = p²/(2m), so smaller mass gives larger kinetic energy.' },
  { id: 'qp4-5', conceptId: 'phy-4-c1', chapterId: 'phy-4', subjectId: 'physics', difficulty: 'Hard', published: true,
    prompt: 'A mass 2m and mass m move directly toward each other with speeds v and 2v, colliding with e = 0.5. Ratio of speeds after collision (m : 2m)?', options: ['2/3', '3/2', '2', '1/2'], correctIndex: 2,
    explanation: 'Zero total momentum means both move opposite with p₁ = p₂ → speed ratio inversely proportional to mass = 2m/m = 2.' },

  // Ch 5
  { id: 'qp5-1', conceptId: 'phy-5-c1', chapterId: 'phy-5', subjectId: 'physics', difficulty: 'Easy', published: true,
    prompt: 'The value of acceleration due to gravity g is maximum at:', options: ['Equator', 'Centre of Earth', 'Poles', 'High altitude'], correctIndex: 2,
    explanation: 'Both smaller polar radius and zero centrifugal term make g max at poles (9.8322 m/s²).' },
  { id: 'qp5-2', conceptId: 'phy-5-c1', chapterId: 'phy-5', subjectId: 'physics', difficulty: 'Easy', published: true,
    prompt: 'Weight of a particle at the centre of the Earth is:', options: ['Infinite', 'Zero', 'Same as surface', 'Double surface'], correctIndex: 1,
    explanation: 'At d = R, g_d = g(1 − R/R) = 0, so weight is zero.' },
  { id: 'qp5-3', conceptId: 'phy-5-c1', chapterId: 'phy-5', subjectId: 'physics', difficulty: 'Medium', published: true,
    prompt: 'Gravitational potential due to the Earth is minimum at:', options: ['Centre of Earth', 'Surface of Earth', 'Inside Earth', 'Infinity'], correctIndex: 0,
    explanation: 'Potential is most negative (minimum) at the centre of Earth and increases to 0 at infinity.' },
  { id: 'qp5-4', conceptId: 'phy-5-c1', chapterId: 'phy-5', subjectId: 'physics', difficulty: 'Medium', published: true,
    prompt: 'Binding energy of an orbiting satellite is 3 × 10⁹ J. What is its kinetic energy?', options: ['6 × 10⁹ J', '−3 × 10⁹ J', '−6 × 10⁹ J', '3 × 10⁹ J'], correctIndex: 3,
    explanation: 'For circular orbits, BE = +GMm/(2r) = KE = 3 × 10⁹ J.' },
  { id: 'qp5-5', conceptId: 'phy-5-c1', chapterId: 'phy-5', subjectId: 'physics', difficulty: 'Hard', published: true,
    prompt: 'Two satellites have orbital periods 1 hr and 8 hr. If r_B = 4 × 10⁴ km, what is r_A?', options: ['1 × 10⁴ km', '2 × 10⁴ km', '0.5 × 10⁴ km', '3 × 10⁴ km'], correctIndex: 0,
    explanation: 'T² ∝ r³ → (1/8)² = (r_A/r_B)³ → r_A/r_B = (1/64)^(1/3) = 1/4 → r_A = 1 × 10⁴ km.' },

  // Ch 6
  { id: 'qp6-1', conceptId: 'phy-6-c1', chapterId: 'phy-6', subjectId: 'physics', difficulty: 'Easy', published: true,
    prompt: 'On a stress–strain curve, the point where strain increases without increase in stress is:', options: ['Elastic point', 'Yield point', 'Breaking point', 'Origin'], correctIndex: 1,
    explanation: 'Yield point marks the end of elastic behaviour and onset of plastic flow.' },
  { id: 'qp6-2', conceptId: 'phy-6-c1', chapterId: 'phy-6', subjectId: 'physics', difficulty: 'Easy', published: true,
    prompt: 'Which property enables a material to resist plastic deformation / scratching?', options: ['Elasticity', 'Plasticity', 'Hardness', 'Ductility'], correctIndex: 2,
    explanation: 'Hardness resists scratching, bending, and permanent deformation (highest in diamond).' },
  { id: 'qp6-3', conceptId: 'phy-6-c1', chapterId: 'phy-6', subjectId: 'physics', difficulty: 'Medium', published: true,
    prompt: 'Ability of a material to resist fracturing when a force is applied is called:', options: ['Toughness', 'Hardness', 'Elasticity', 'Plasticity'], correctIndex: 0,
    explanation: 'Toughness measures fracture resistance under applied force.' },
  { id: 'qp6-4', conceptId: 'phy-6-c1', chapterId: 'phy-6', subjectId: 'physics', difficulty: 'Medium', published: true,
    prompt: 'Strain energy of a stretched wire is 18×10⁻³ J and strain energy density is 6×10⁻³ J/m³. Its volume is:', options: ['3 cm³', '3 m³', '6 m³', '6 cm³'], correctIndex: 1,
    explanation: 'Volume = Energy / Energy density = (18×10⁻³)/(6×10⁻³) = 3 m³.' },
  { id: 'qp6-5', conceptId: 'phy-6-c1', chapterId: 'phy-6', subjectId: 'physics', difficulty: 'Hard', published: true,
    prompt: 'Which statement about Poisson’s ratio σ is correct?', options: ['SI unit is Pa', 'SI unit is m/m²', 'It is dimensionless', 'It equals Y/K'], correctIndex: 2,
    explanation: 'Poisson’s ratio = lateral strain / linear strain is a ratio of two dimensionless quantities.' },

  // Ch 7
  { id: 'qp7-1', conceptId: 'phy-7-c1', chapterId: 'phy-7', subjectId: 'physics', difficulty: 'Easy', published: true,
    prompt: 'A glass bottle completely filled with water cracks inside a freezer because:', options: ['Bottle contracts', 'Bottle expands', 'Water expands on freezing', 'Water contracts on freezing'], correctIndex: 2,
    explanation: 'Water expands below 4 °C and upon freezing to ice, cracking the rigid glass.' },
  { id: 'qp7-2', conceptId: 'phy-7-c1', chapterId: 'phy-7', subjectId: 'physics', difficulty: 'Easy', published: true,
    prompt: 'If two temperatures differ by 25 °C, their difference on the Fahrenheit scale is:', options: ['65°', '45°', '38°', '25°'], correctIndex: 1,
    explanation: 'ΔT_F = (9/5) ΔT_C = (9/5) × 25 = 45 °F.' },
  { id: 'qp7-3', conceptId: 'phy-7-c1', chapterId: 'phy-7', subjectId: 'physics', difficulty: 'Medium', published: true,
    prompt: 'The ratio of linear (α), areal (β), and volume (γ) expansion coefficients is:', options: ['1 : 3 : 2', '1 : 2 : 3', '2 : 3 : 1', '3 : 1 : 2'], correctIndex: 1,
    explanation: 'β = 2α and γ = 3α, so α : β : γ = 1 : 2 : 3.' },
  { id: 'qp7-4', conceptId: 'phy-7-c1', chapterId: 'phy-7', subjectId: 'physics', difficulty: 'Medium', published: true,
    prompt: 'What is the typical clinical thermometer range for human body temperature?', options: ['70–100 °C', '34–42 °C', '0–100 °F', '34–80 °F'], correctIndex: 1,
    explanation: 'Clinical thermometers span approximately 34 °C to 42 °C.' },
  { id: 'qp7-5', conceptId: 'phy-7-c1', chapterId: 'phy-7', subjectId: 'physics', difficulty: 'Hard', published: true,
    prompt: 'Water falls 200 m (s = 4200 J/kg·K, g = 9.8 m/s²). Temperature rise at the bottom is:', options: ['0.96 °C', '1.02 °C', '0.46 °C', '1.16 °C'], correctIndex: 2,
    explanation: 'ΔT = gh / s = (9.8 × 200) / 4200 ≈ 0.46 °C.' },

  // Ch 8
  { id: 'qp8-1', conceptId: 'phy-8-c1', chapterId: 'phy-8', subjectId: 'physics', difficulty: 'Easy', published: true,
    prompt: 'Sound carried through air from a sitar to a listener is a:', options: ['Longitudinal stationary wave', 'Transverse progressive wave', 'Transverse stationary wave', 'Longitudinal progressive wave'], correctIndex: 3,
    explanation: 'Sound waves in air travel outward as longitudinal progressive waves.' },
  { id: 'qp8-2', conceptId: 'phy-8-c1', chapterId: 'phy-8', subjectId: 'physics', difficulty: 'Easy', published: true,
    prompt: 'When sound travels from air into water, which quantity remains constant?', options: ['Velocity', 'Frequency', 'Wavelength', 'All of above'], correctIndex: 1,
    explanation: 'Frequency depends only on the source, while speed and wavelength change with medium.' },
  { id: 'qp8-3', conceptId: 'phy-8-c1', chapterId: 'phy-8', subjectId: 'physics', difficulty: 'Medium', published: true,
    prompt: 'Laplace’s correction to Newton’s speed of sound formula assumes sound waves:', options: ['Are longitudinal', 'Propagate isothermally', 'Propagate adiabatically', 'Have long wavelength'], correctIndex: 2,
    explanation: 'Rapid compressions and rarefactions leave no time for heat exchange—an adiabatic process.' },
  { id: 'qp8-4', conceptId: 'phy-8-c1', chapterId: 'phy-8', subjectId: 'physics', difficulty: 'Medium', published: true,
    prompt: 'Speed of sound is maximum in:', options: ['Air', 'Water', 'Vacuum', 'Solid'], correctIndex: 3,
    explanation: 'Solids have highest elasticity, giving the fastest sound propagation.' },
  { id: 'qp8-5', conceptId: 'phy-8-c1', chapterId: 'phy-8', subjectId: 'physics', difficulty: 'Hard', published: true,
    prompt: 'Walls of music halls are covered with curtains and porous tiles primarily to:', options: ['Amplify sound', 'Reflect sound', 'Transmit sound', 'Absorb sound'], correctIndex: 3,
    explanation: 'Absorptive materials cut down excessive reverberation and echoes.' },

  // Ch 9
  { id: 'qp9-1', conceptId: 'phy-9-c1', chapterId: 'phy-9', subjectId: 'physics', difficulty: 'Easy', published: true,
    prompt: 'Which aberration does NOT occur for spherical mirrors?', options: ['Chromatic aberration', 'Coma', 'Distortion', 'Spherical aberration'], correctIndex: 0,
    explanation: 'Reflection does not disperse wavelengths, so mirrors have zero chromatic aberration.' },
  { id: 'qp9-2', conceptId: 'phy-9-c1', chapterId: 'phy-9', subjectId: 'physics', difficulty: 'Easy', published: true,
    prompt: 'As per recent understanding, light consists of:', options: ['Rays only', 'Waves only', 'Corpuscles only', 'Photons obeying wave rules'], correctIndex: 3,
    explanation: 'Light displays dual wave–particle nature: energy-carrying photons guided by EM wave rules.' },
  { id: 'qp9-3', conceptId: 'phy-9-c1', chapterId: 'phy-9', subjectId: 'physics', difficulty: 'Medium', published: true,
    prompt: 'A student wears spectacles of power −2 D for distant objects. The lenses are:', options: ['Bi-convex', 'Double concave', 'Concavo-convex', 'Convexo-concave'], correctIndex: 2,
    explanation: 'Per Balbharati Ch 9, concave meniscus (concavo-convex) lenses are used for negative spectacle numbers.' },
  { id: 'qp9-4', conceptId: 'phy-9-c1', chapterId: 'phy-9', subjectId: 'physics', difficulty: 'Medium', published: true,
    prompt: 'Two plane mirrors are inclined at 40°. How many images are formed (symmetrical position)?', options: ['Only 8', 'Only 9', '8 or 9', '9 or 10'], correctIndex: 0,
    explanation: 'n = 360/40 = 9 (odd); symmetrically on angle bisector gives N = n − 1 = 8 images.' },
  { id: 'qp9-5', conceptId: 'phy-9-c1', chapterId: 'phy-9', subjectId: 'physics', difficulty: 'Hard', published: true,
    prompt: 'Which phenomenon is NOT involved in rainbow formation?', options: ['Refraction', 'Angular dispersion', 'Angular deviation', 'Total internal reflection'], correctIndex: 3,
    explanation: 'Rainbows involve internal reflection (NOT total internal reflection, since r < i_c inside water drops).' },

  // Ch 10
  { id: 'qp10-1', conceptId: 'phy-10-c1', chapterId: 'phy-10', subjectId: 'physics', difficulty: 'Easy', published: true,
    prompt: 'An electron placed between two parallel charged plates will:', options: ['Move toward +ve plate', 'Move toward −ve plate', 'Remain stationary', 'Move parallel to plates'], correctIndex: 0,
    explanation: 'Negatively charged electrons are attracted toward the positive plate.' },
  { id: 'qp10-2', conceptId: 'phy-10-c1', chapterId: 'phy-10', subjectId: 'physics', difficulty: 'Easy', published: true,
    prompt: 'A +7 μC charge sits at the centre of concentric spheres of radii 2 cm and 4 cm. Ratio of fluxes is:', options: ['1 : 4', '1 : 2', '1 : 1', '1 : 16'], correctIndex: 2,
    explanation: 'By Gauss’ law, flux Φ = Q/ε₀ depends only on enclosed charge, not radius.' },
  { id: 'qp10-3', conceptId: 'phy-10-c1', chapterId: 'phy-10', subjectId: 'physics', difficulty: 'Medium', published: true,
    prompt: 'Two 1 C charges separated by 1 m in vacuum exert a force of:', options: ['1 N', '9 × 10⁹ N', '9 × 10⁻⁹ N', '10 N'], correctIndex: 1,
    explanation: 'F = 9×10⁹ × (1×1)/1² = 9 × 10⁹ N.' },
  { id: 'qp10-4', conceptId: 'phy-10-c1', chapterId: 'phy-10', subjectId: 'physics', difficulty: 'Medium', published: true,
    prompt: 'Which arrangement produces a uniform electric field?', options: ['Point charge', 'Linear charge', 'Two parallel plates', 'Circular ring'], correctIndex: 2,
    explanation: 'Between two parallel oppositely charged plates, E = V/d is uniform.' },
  { id: 'qp10-5', conceptId: 'phy-10-c1', chapterId: 'phy-10', subjectId: 'physics', difficulty: 'Hard', published: true,
    prompt: 'Two point charges experience an electrostatic force F at separation r. If the distance is changed so that the force drops to F/4, the new separation is:', options: ['r/4', '2r', '4r', 'r/2'], correctIndex: 1,
    explanation: 'By Coulomb’s inverse-square law (F ∝ 1/r²), reducing the force to F/4 requires doubling the distance to 2r.' },

  // Ch 11
  { id: 'qp11b-1', conceptId: 'phy-11-c1', chapterId: 'phy-11', subjectId: 'physics', difficulty: 'Easy', published: true,
    prompt: 'Four bulbs of 25 W, 40 W, 60 W, 100 W all run at 230 V. Which has the LOWEST resistance?', options: ['25 W', '40 W', '60 W', '100 W'], correctIndex: 3,
    explanation: 'R = V² / P; highest power (100 W) has the lowest resistance.' },
  { id: 'qp11b-2', conceptId: 'phy-11-c1', chapterId: 'phy-11', subjectId: 'physics', difficulty: 'Easy', published: true,
    prompt: 'Which of the following is an ohmic conductor?', options: ['Transistor', 'Vacuum tube', 'Electrolyte', 'Nichrome wire'], correctIndex: 3,
    explanation: 'Metallic nichrome wire obeys Ohm’s law linearly.' },
  { id: 'qp11b-3', conceptId: 'phy-11-c1', chapterId: 'phy-11', subjectId: 'physics', difficulty: 'Medium', published: true,
    prompt: 'A wire of resistance R is stretched so its radius is halved (same volume). New resistance is:', options: ['4R', '5R', '8R', '16R'], correctIndex: 3,
    explanation: 'Halving radius makes area A/4 and length 4L, so R′ = ρ(4L)/(A/4) = 16R.' },
  { id: 'qp11b-4', conceptId: 'phy-11-c1', chapterId: 'phy-11', subjectId: 'physics', difficulty: 'Medium', published: true,
    prompt: 'A cell of emf 2 V and internal resistance 0.1 Ω connects to 0.9 Ω. Terminal voltage is:', options: ['0.5 V', '1.8 V', '1.95 V', '2.0 V'], correctIndex: 1,
    explanation: 'I = 2/(0.9+0.1) = 2 A; V = ε − Ir = 2 − 2(0.1) = 1.8 V.' },
  { id: 'qp11b-5', conceptId: 'phy-11-c1', chapterId: 'phy-11', subjectId: 'physics', difficulty: 'Hard', published: true,
    prompt: '100 cells (each 5 V, 1 Ω) must drive maximum current through a 25 Ω load. Rows in parallel should be:', options: ['2', '4', '5', '100'], correctIndex: 0,
    explanation: 'Max power when nr/m = R: n·m = 100 and n/m = 25 → n = 50, m = 2 rows.' },

  // Ch 12
  { id: 'qp12b-1', conceptId: 'phy-12-c1', chapterId: 'phy-12', subjectId: 'physics', difficulty: 'Easy', published: true,
    prompt: 'Magnetic meridian is the vertical plane:', options: ['Perpendicular to magnetic axis', 'Perpendicular to geographic axis', 'Passing through magnetic axis', 'Passing through equator'], correctIndex: 2,
    explanation: 'The magnetic meridian passes vertically through Earth’s magnetic axis.' },
  { id: 'qp12b-2', conceptId: 'phy-12-c1', chapterId: 'phy-12', subjectId: 'physics', difficulty: 'Easy', published: true,
    prompt: 'Inside a bar magnet, magnetic field lines run from:', options: ['Not present', 'Parallel to cross-section', 'North to South pole', 'South to North pole'], correctIndex: 3,
    explanation: 'Magnetic field lines form closed loops, running S → N inside the magnet.' },
  { id: 'qp12b-3', conceptId: 'phy-12-c1', chapterId: 'phy-12', subjectId: 'physics', difficulty: 'Medium', published: true,
    prompt: 'Where is the vertical component of Earth’s magnetic field zero (dip = 0°)?', options: ['Geographic pole', 'Geomagnetic equator', 'Geomagnetic pole', 'Everywhere'], correctIndex: 1,
    explanation: 'At the magnetic equator, Earth’s field is purely horizontal (B_V = 0, φ = 0°).' },
  { id: 'qp12b-4', conceptId: 'phy-12-c1', chapterId: 'phy-12', subjectId: 'physics', difficulty: 'Medium', published: true,
    prompt: 'Where is the horizontal component B_H of Earth’s field zero?', options: ['Geographic equator', 'Geomagnetic equator', 'Geographic poles', 'Geomagnetic poles'], correctIndex: 3,
    explanation: 'At geomagnetic poles, dip φ = 90° so B_H = B cos 90° = 0.' },
  { id: 'qp12b-5', conceptId: 'phy-12-c1', chapterId: 'phy-12', subjectId: 'physics', difficulty: 'Hard', published: true,
    prompt: 'A magnetic needle placed non-parallel to a non-uniform magnetic field experiences:', options: ['Force only', 'Torque only', 'Both force and torque', 'Neither'], correctIndex: 2,
    explanation: 'Non-parallel alignment causes torque; non-uniformity produces a net force.' },

  // Ch 13
  { id: 'qp13-1', conceptId: 'phy-13-c1', chapterId: 'phy-13', subjectId: 'physics', difficulty: 'Easy', published: true,
    prompt: 'The direction of propagation of an EM wave is given by:', options: ['E⃗ × B⃗', 'E⃗ · B⃗', 'Along E⃗', 'Along B⃗'], correctIndex: 0,
    explanation: 'EM wave propagates perpendicular to both fields along E⃗ × B⃗.' },
  { id: 'qp13-2', conceptId: 'phy-13-c1', chapterId: 'phy-13', subjectId: 'physics', difficulty: 'Easy', published: true,
    prompt: 'Which EM waves are used by artificial satellites for communication?', options: ['Microwaves', 'AM radio waves', 'FM radio waves', 'X-rays'], correctIndex: 0,
    explanation: 'Microwaves penetrate the ionosphere with low attenuation for satellite links.' },
  { id: 'qp13-3', conceptId: 'phy-13-c1', chapterId: 'phy-13', subjectId: 'physics', difficulty: 'Medium', published: true,
    prompt: 'How does the frequency of UV light change when entering glass from air?', options: ['Increases', 'Decreases', 'Remains same', 'Becomes zero'], correctIndex: 2,
    explanation: 'Frequency of any wave stays constant across a boundary; wavelength and speed change.' },
  { id: 'qp13-4', conceptId: 'phy-13-c1', chapterId: 'phy-13', subjectId: 'physics', difficulty: 'Medium', published: true,
    prompt: 'Maximum TV reception distance from a tower of height h is proportional to:', options: ['h^(1/2)', 'h', 'h^(3/2)', 'h²'], correctIndex: 0,
    explanation: 'Line-of-sight range d = √(2Rh) ∝ h^(1/2).' },
  { id: 'qp13-5', conceptId: 'phy-13-c1', chapterId: 'phy-13', subjectId: 'physics', difficulty: 'Hard', published: true,
    prompt: 'To cover a TV telecast radius of 640 km (R = 6400 km), tower height must be:', options: ['32,000 m', '42,000 m', '53,000 m', '55,000 m'], correctIndex: 0,
    explanation: 'h = d² / (2R) = (6.4×10⁵)² / (2×6.4×10⁶) = 32,000 m.' },

  // Ch 14
  { id: 'qp14-1', conceptId: 'phy-14-c1', chapterId: 'phy-14', subjectId: 'physics', difficulty: 'Easy', published: true,
    prompt: 'Electric conduction through a semiconductor is due to:', options: ['Electrons only', 'Holes only', 'Ions only', 'Both electrons and holes'], correctIndex: 3,
    explanation: 'Both free electrons and holes carry current in opposite directions.' },
  { id: 'qp14-2', conceptId: 'phy-14-c1', chapterId: 'phy-14', subjectId: 'physics', difficulty: 'Easy', published: true,
    prompt: 'A reverse-biased ideal p-n junction diode behaves as:', options: ['An OFF (open) switch', 'An ON switch', 'A low resistor', 'A battery'], correctIndex: 0,
    explanation: 'Reverse bias widens the depletion barrier, blocking current like an open switch.' },
  { id: 'qp14-3', conceptId: 'phy-14-c1', chapterId: 'phy-14', subjectId: 'physics', difficulty: 'Medium', published: true,
    prompt: 'Energy levels of acceptor holes in p-type semiconductors lie:', options: ['Inside valence band', 'Inside conduction band', 'In band gap close to valence band', 'In band gap close to conduction band'], correctIndex: 2,
    explanation: 'Acceptor impurity levels sit just above the valence band inside the band gap.' },
  { id: 'qp14-4', conceptId: 'phy-14-c1', chapterId: 'phy-14', subjectId: 'physics', difficulty: 'Medium', published: true,
    prompt: 'What is the approximate knee voltage of a silicon p-n junction diode?', options: ['0.1 V', '0.3 V', '0.7 V', '1.8 V'], correctIndex: 2,
    explanation: 'Silicon barrier/knee voltage is ~0.7 V (germanium is ~0.3 V).' },
  { id: 'qp14-5', conceptId: 'phy-14-c1', chapterId: 'phy-14', subjectId: 'physics', difficulty: 'Hard', published: true,
    prompt: 'The potential barrier across an unbiased p-n junction forms due to:', options: ['Depletion of positive charges only', 'Accumulation of positive and negative immobile ions', 'Free electrons only', 'External voltage'], correctIndex: 1,
    explanation: 'Diffusion leaves behind immobile positive donor ions on n-side and negative acceptor ions on p-side.' },
];
