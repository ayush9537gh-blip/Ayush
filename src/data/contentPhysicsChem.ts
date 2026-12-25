import type { Concept, Question } from '../types';

export const PHYSICS_CHEM_CONCEPTS: Concept[] = [
  // PHYSICS CH 1: Units and Measurements
  {
    id: 'phy-1-c1',
    chapterId: 'phy-1',
    subjectId: 'physics',
    order: 1,
    title: 'SI System and Fundamental Quantities',
    difficulty: 'Easy',
    published: true,
    simpleExplanation:
      'To measure anything accurately, scientists around the world agree on a standard set of base units called the SI (International System of Units). Seven fundamental quantities like length, mass, and time cannot be derived from anything simpler, while every other quantity such as speed or force is built by combining them.',
    detailedExplanation:
      'A physical quantity is always expressed as the product of a numerical value and a unit (Q = n × u). In the SI system, there are seven fundamental quantities: length (metre, m), mass (kilogram, kg), time (second, s), electric current (ampere, A), thermodynamic temperature (kelvin, K), amount of substance (mole, mol), and luminous intensity (candela, cd). Two supplementary units—radian (rad) for plane angle and steradian (sr) for solid angle—complete the system. Derived quantities combine fundamental units using physical laws (for example, force = mass × acceleration gives kg·m/s², named newton).',
    definitions: [
      { term: 'Fundamental Quantity', meaning: 'A physical quantity that does not depend on any other physical quantity for its measurement.' },
      { term: 'Derived Quantity', meaning: 'A physical quantity obtained by multiplying or dividing fundamental quantities.' },
      { term: 'Plane Angle (radian)', meaning: 'Ratio of arc length to radius (dθ = ds / r); dimensionless supplementary quantity.' },
    ],
    formulas: [
      { label: 'Physical Quantity', expression: 'Q = n × u', note: 'n is numerical magnitude, u is chosen unit' },
      { label: 'Plane Angle', expression: 'dθ = ds / r', note: 'Unit: radian (rad)' },
      { label: 'Solid Angle', expression: 'dΩ = dA / r²', note: 'Unit: steradian (sr)' },
    ],
    applications: [
      'Comparing rocket thrust, orbital velocity, and fuel mass seamlessly across international space agencies.',
      'Calibrating medical thermometers, blood pressure gauges, and laboratory balances.',
    ],
    examples: [
      {
        title: 'Unit of Force from Base Units',
        problem: 'Express 1 newton (N) in terms of fundamental SI base units.',
        steps: [
          'Write Newton’s second law: F = m × a.',
          'Substitute SI units: mass in kg and acceleration in m/s².',
          'Combine to obtain kg·m·s⁻².',
        ],
        answer: '1 N = 1 kg·m·s⁻²',
      },
    ],
    keyPoints: [
      'SI has 7 fundamental units and 2 supplementary units (radian and steradian).',
      'Always write unit symbols in lowercase unless named after a scientist (e.g., N, J, K).',
      'Never use plural forms for unit symbols (write 5 kg, not 5 kgs).',
    ],
    diagramKey: 'si-dimensions',
    diagramCaption: 'Interactive Dimensional Builder: combine M, L, and T powers to inspect SI derived quantities.',
  },
  {
    id: 'phy-1-c2',
    chapterId: 'phy-1',
    subjectId: 'physics',
    order: 2,
    title: 'Dimensional Analysis and Error Estimation',
    difficulty: 'Medium',
    published: true,
    simpleExplanation:
      'Dimensions tell us what powers of mass [M], length [L], and time [T] make up a physical quantity. We can use them to check whether a formula makes physical sense—you can only add or equate quantities that share the same dimensions.',
    detailedExplanation:
      'The dimensional formula of a quantity expresses it in terms of fundamental dimensions, e.g. velocity is [M⁰L¹T⁻¹] and force is [M¹L¹T⁻²]. By the Principle of Homogeneity, every term on both sides of a valid equation must have identical dimensions. In experiments, absolute error Δa = |a_mean − a_i|, relative error = Δa_mean / a_mean, and percentage error = (Δa_mean / a_mean) × 100%. For a derived formula Z = AᵖBᑫ / Cʳ, the maximum fractional error adds up: ΔZ/Z = p(ΔA/A) + q(ΔB/B) + r(ΔC/C).',
    definitions: [
      { term: 'Principle of Homogeneity', meaning: 'Only quantities with identical dimensions can be added, subtracted, or equated.' },
      { term: 'Percentage Error', meaning: 'Relative error multiplied by 100 to express measurement uncertainty clearly.' },
    ],
    formulas: [
      { label: 'Dimensional Force', expression: '[F] = [M¹ L¹ T⁻²]' },
      { label: 'Relative Error', expression: 'δa = Δa_mean / a_mean' },
      { label: 'Error in Powers', expression: 'ΔZ/Z = p(ΔA/A) + q(ΔB/B) + r(ΔC/C)' },
    ],
    applications: [
      'Checking newly derived engineering formulas before building prototypes.',
      'Estimating uncertainty in pendulum experiments measuring acceleration due to gravity g.',
    ],
    examples: [
      {
        title: 'Percentage Error in Kinetic Energy',
        problem: 'If mass has 2% error and speed has 3% error, find the maximum percentage error in kinetic energy KE = ½mv².',
        steps: [
          'Ignore the dimensionless constant ½.',
          'Apply the power rule: %ΔKE = %Δm + 2 × (%Δv).',
          'Substitute values: 2% + 2(3%) = 8%.',
        ],
        answer: 'Maximum percentage error in KE = 8%',
      },
    ],
    keyPoints: [
      'Constants like π, 2, sin θ, and log x are dimensionless.',
      'Errors ALWAYS add in multiplication, division, addition, and subtraction.',
      'Dimensional analysis cannot find numerical constants or trigonometric terms.',
    ],
    diagramKey: 'si-dimensions',
    diagramCaption: 'Adjust M, L, T exponents to verify velocity, acceleration, force, work, and pressure.',
  },
  // PHYSICS CH 2: Mathematical Methods
  {
    id: 'phy-2-c1',
    chapterId: 'phy-2',
    subjectId: 'physics',
    order: 1,
    title: 'Vectors, Components, and Resultant Law',
    difficulty: 'Medium',
    published: true,
    simpleExplanation:
      'A scalar has only size (like temperature or mass), while a vector has both size and direction (like force or velocity). When two vectors act at an angle, we add them geometrically using the parallelogram law instead of simple arithmetic.',
    detailedExplanation:
      'If two vectors P and Q act simultaneously at a point with angle θ between them, the magnitude of their resultant R is given by R = √(P² + Q² + 2PQ cos θ). The direction α of R relative to P satisfies tan α = (Q sin θ) / (P + Q cos θ). Any vector A in a 2D plane can also be split into perpendicular rectangular components: Aₓ = A cos θ along the x-axis and Aᵧ = A sin θ along the y-axis, written A = Aₓî + Aᵧĵ.',
    definitions: [
      { term: 'Unit Vector', meaning: 'A vector of magnitude 1 used purely to specify direction (written â = A / |A|).' },
      { term: 'Resultant Vector', meaning: 'A single vector that produces the same combined effect as two or more vectors.' },
    ],
    formulas: [
      { label: 'Parallelogram Magnitude', expression: 'R = √(P² + Q² + 2PQ cos θ)' },
      { label: 'Direction Angle', expression: 'tan α = (Q sin θ) / (P + Q cos θ)' },
      { label: 'Rectangular Components', expression: 'Aₓ = A cos θ,  Aᵧ = A sin θ' },
    ],
    applications: [
      'Calculating the true ground path of an airplane flying through crosswind.',
      'Resolving forces along an inclined ramp in civil and mechanical engineering.',
    ],
    examples: [
      {
        title: 'Two Perpendicular Forces',
        problem: 'Find the resultant of two forces 6 N and 8 N acting at 90° to each other.',
        steps: [
          'Here P = 6 N, Q = 8 N, θ = 90°, so cos 90° = 0.',
          'R = √(6² + 8² + 0) = √(36 + 64) = √100.',
          'Therefore R = 10 N.',
        ],
        answer: 'Resultant force R = 10 N',
      },
    ],
    keyPoints: [
      'Resultant is maximum (P + Q) when θ = 0° and minimum |P − Q| when θ = 180°.',
      'Dot product (A·B = AB cos θ) produces a scalar; cross product (A×B = AB sin θ n̂) produces a vector.',
      'The angle between î, ĵ, and k̂ unit vectors is always 90°.',
    ],
    diagramKey: 'vector-addition',
    diagramCaption: 'Interactive Vector Parallelogram: adjust vector magnitude Q and angle θ to see R change live.',
  },
  // PHYSICS CH 3: Motion in a Plane
  {
    id: 'phy-3-c1',
    chapterId: 'phy-3',
    subjectId: 'physics',
    order: 1,
    title: 'Projectile Motion and Trajectory',
    difficulty: 'Hard',
    published: true,
    simpleExplanation:
      'When you throw a cricket ball or kick a football at an angle, it follows a smooth curved path called a parabola. Its horizontal speed stays constant (ignoring air drag), while gravity steadily pulls its vertical speed downward.',
    detailedExplanation:
      'An object launched with initial speed u at angle θ to the horizontal splits into independent motions: horizontal component uₓ = u cos θ (zero acceleration) and vertical component uᵧ = u sin θ (constant downward acceleration −g). The trajectory equation is y = x tan θ − [g / (2u² cos²θ)] x², proving it is a parabola. Key formulas include Time of Flight T = (2u sin θ)/g, Maximum Height H = (u² sin²θ)/(2g), and Horizontal Range R = (u² sin 2θ)/g.',
    definitions: [
      { term: 'Projectile', meaning: 'Any object projected into space that moves solely under gravity (neglecting air resistance).' },
      { term: 'Horizontal Range (R)', meaning: 'Total horizontal distance covered from launch point until returning to the same level.' },
    ],
    formulas: [
      { label: 'Time of Flight', expression: 'T = (2u sin θ) / g' },
      { label: 'Maximum Height', expression: 'H = (u² sin²θ) / (2g)' },
      { label: 'Horizontal Range', expression: 'R = (u² sin 2θ) / g', note: 'Maximum when θ = 45°' },
    ],
    applications: [
      'Sports biomechanics for javelin throw, long jump, and cricket fielding.',
      'Water fountain jets and firefighting hose aiming angles.',
    ],
    examples: [
      {
        title: 'Maximum Range Calculation',
        problem: 'A ball is thrown with speed 20 m/s at 45° above the horizontal (g = 10 m/s²). Find its horizontal range.',
        steps: [
          'Use R = (u² sin 2θ) / g.',
          'At θ = 45°, sin(90°) = 1.',
          'R = (20² × 1) / 10 = 400 / 10 = 40 m.',
        ],
        answer: 'Horizontal range R = 40 m',
      },
    ],
    keyPoints: [
      'At the highest point, vertical velocity is zero, but horizontal velocity u cos θ is NOT zero.',
      'Two complementary angles (θ and 90° − θ) give the exact same horizontal range R.',
      'Acceleration remains constant at g = 9.8 m/s² vertically downward throughout the entire flight.',
    ],
    diagramKey: 'projectile-motion',
    diagramCaption: 'Interactive Projectile Lab: tune launch speed u and angle θ to explore range and max height.',
  },

  // CHEMISTRY CH 1: Some Basic Concepts of Chemistry
  {
    id: 'chem-1-c1',
    chapterId: 'chem-1',
    subjectId: 'chemistry',
    order: 1,
    title: 'Mole Concept and Avogadro Number',
    difficulty: 'Easy',
    published: true,
    simpleExplanation:
      'Atoms and molecules are impossibly tiny to count one by one, so chemists count them in fixed bundles called moles—just like a dozen means 12 eggs. One mole always contains exactly 6.022 × 10²³ particles.',
    detailedExplanation:
      'One mole is defined as the amount of substance containing exactly 6.02214076 × 10²³ elementary entities (Avogadro constant, Nₐ). The mass of 1 mole of a substance expressed in grams is its molar mass (M, in g/mol), numerically equal to its atomic or molecular mass in daltons (u). At STP (0 °C and 1 atm), 1 mole of any ideal gas occupies 22.4 L (or 22.4 dm³).',
    definitions: [
      { term: 'Mole (mol)', meaning: 'SI unit of amount of substance containing 6.022 × 10²³ elementary particles.' },
      { term: 'Molar Mass (M)', meaning: 'Mass of 1 mole of a substance expressed in grams per mole (g/mol).' },
      { term: 'Molar Volume', meaning: 'Volume occupied by 1 mole of a gas at STP (22.4 dm³/mol).' },
    ],
    formulas: [
      { label: 'Number of Moles (Mass)', expression: 'n = m / M' },
      { label: 'Number of Particles', expression: 'N = n × Nₐ', note: 'Nₐ = 6.022 × 10²³ mol⁻¹' },
      { label: 'Moles of Gas at STP', expression: 'n = V / 22.4 dm³' },
    ],
    applications: [
      'Measuring exact reactant quantities in pharmaceutical tablet production.',
      'Determining atmospheric CO₂ concentrations and industrial fertilizer ratios.',
    ],
    examples: [
      {
        title: 'Moles in 36 g of Water',
        problem: 'Calculate the number of moles present in 36 g of H₂O (H = 1, O = 16).',
        steps: [
          'Molar mass of H₂O = (2 × 1) + 16 = 18 g/mol.',
          'Use n = m / M = 36 / 18.',
          'n = 2 moles of water.',
        ],
        answer: '2 mol (or 1.2044 × 10²⁴ molecules)',
      },
    ],
    keyPoints: [
      '1 mole of H₂ and 1 mole of O₂ contain the same number of molecules (Nₐ), though different masses.',
      'Always convert volume to dm³ (L) before dividing by 22.4 at STP.',
      'Atomic mass unit 1 u = 1.66 × 10⁻²⁴ g.',
    ],
    diagramKey: 'bohr-atom',
    diagramCaption: 'Explore atomic structure with Bohr energy levels and electron shells.',
  },

  // CHEMISTRY CH 4: Structure of Atom
  {
    id: 'chem-4-c1',
    chapterId: 'chem-4',
    subjectId: 'chemistry',
    order: 1,
    title: 'Bohr Atomic Model and Hydrogen Spectrum',
    difficulty: 'Medium',
    published: true,
    simpleExplanation:
      'Niels Bohr proposed that electrons travel in fixed circular orbits (shells) around the nucleus without losing energy. An electron jumps to a higher orbit when it absorbs a photon and emits light of a specific color when it drops back down.',
    detailedExplanation:
      'Bohr’s postulates for hydrogen-like species state that angular momentum is quantized: mvr = nh / (2π), where n = 1, 2, 3, ... is the principal quantum number. The radius of the nth orbit is rₙ = 0.529 × n² / Z Å, and the energy is Eₙ = −13.6 × Z² / n² eV. When an electron falls from higher shell n₂ to lower shell n₁, it emits radiation whose wave number satisfies Rydberg’s formula: ν̄ = R_H (1/n₁² − 1/n₂²).',
    definitions: [
      { term: 'Quantization', meaning: 'Restricting a physical quantity like energy or angular momentum to discrete allowed values.' },
      { term: 'Ground State', meaning: 'Lowest energy orbit (n = 1) where an electron is most stable.' },
    ],
    formulas: [
      { label: 'Quantized Angular Momentum', expression: 'mvr = nh / (2π)' },
      { label: 'Orbit Radius (H atom)', expression: 'rₙ = 0.529 × n² Å' },
      { label: 'Energy of nth Orbit', expression: 'Eₙ = −13.6 / n² eV' },
    ],
    applications: [
      'Identifying chemical elements inside distant stars through spectral emission lines.',
      'Explaining neon signs, street lamps, and laser light emission.',
    ],
    examples: [
      {
        title: 'Energy of Second Orbit in Hydrogen',
        problem: 'Find the energy of an electron in the n = 2 orbit of a hydrogen atom.',
        steps: [
          'Use Eₙ = −13.6 / n² eV.',
          'Substitute n = 2: E₂ = −13.6 / 4.',
          'E₂ = −3.4 eV.',
        ],
        answer: 'E₂ = −3.4 eV',
      },
    ],
    keyPoints: [
      'Lyman series ends at n₁ = 1 (UV); Balmer series ends at n₁ = 2 (Visible light).',
      'Negative energy means the electron is bound to the nucleus.',
      'Bohr’s model explains single-electron species (H, He⁺, Li²⁺) accurately.',
    ],
    diagramKey: 'bohr-atom',
    diagramCaption: 'Interactive Bohr Shell Model: change principal quantum number n to compute radius and energy live.',
  },

  // CHEMISTRY CH 5: Chemical Bonding
  {
    id: 'chem-5-c1',
    chapterId: 'chem-5',
    subjectId: 'chemistry',
    order: 1,
    title: 'VSEPR Theory and Molecular Geometry',
    difficulty: 'Medium',
    published: true,
    simpleExplanation:
      'Electron pairs around a central atom carry negative charge and repel each other. To stay as far apart as possible, molecules adopt predictable 3D shapes—like linear CO₂, trigonal planar BF₃, or tetrahedral CH₄.',
    detailedExplanation:
      'Valence Shell Electron Pair Repulsion (VSEPR) theory predicts molecular geometry from the total count of bonding pairs (BP) and lone pairs (LP) around the central atom. Repulsion strength follows the order: LP–LP > LP–BP > BP–BP. Lone pairs compress bond angles slightly: CH₄ (4 BP, 0 LP) is perfectly tetrahedral at 109.5°, NH₃ (3 BP, 1 LP) is trigonal pyramidal at ~107°, and H₂O (2 BP, 2 LP) is bent at ~104.5°.',
    definitions: [
      { term: 'Bond Pair (BP)', meaning: 'A pair of valence electrons shared between two bonded atoms.' },
      { term: 'Lone Pair (LP)', meaning: 'A pair of valence electrons localized on a single atom and not shared in bonding.' },
    ],
    formulas: [
      { label: 'Repulsion Order', expression: 'LP–LP > LP–BP > BP–BP' },
      { label: 'Common Bond Angles', expression: 'sp: 180° · sp²: 120° · sp³: 109.5°' },
    ],
    applications: [
      'Understanding why water is polar and can dissolve salts and sustain life.',
      'Designing enzyme-binding drug molecules that match 3D biological pockets.',
    ],
    examples: [
      {
        title: 'Why H₂O has 104.5° instead of 109.5°',
        problem: 'Compare the bond angles of methane (CH₄) and water (H₂O).',
        steps: [
          'Both central atoms have 4 electron pairs (sp³ steric number 4).',
          'CH₄ has 4 bond pairs and 0 lone pairs → symmetric 109.5° angle.',
          'H₂O has 2 lone pairs exerting stronger LP–LP and LP–BP repulsion, compressing the H–O–H angle to 104.5°.',
        ],
        answer: 'Water is bent (V-shaped) with bond angle 104.5°.',
      },
    ],
    keyPoints: [
      'CO₂ is linear (180°), BF₃ is trigonal planar (120°), CH₄ is tetrahedral (109.5°).',
      'Lone pairs occupy more angular space than shared bond pairs.',
      'Double/triple bonds count as one electron domain for basic shape prediction.',
    ],
    diagramKey: 'vsepr-shapes',
    diagramCaption: 'Interactive VSEPR Geometry Viewer: switch between Linear, Trigonal Planar, Tetrahedral, and Bent.',
  },
];

export const PHYSICS_CHEM_QUESTIONS: Question[] = [
  // phy-1-c1 (5 MCQs)
  {
    id: 'q-phy1c1-1', conceptId: 'phy-1-c1', chapterId: 'phy-1', subjectId: 'physics', difficulty: 'Easy', published: true,
    prompt: 'How many fundamental physical quantities are defined in the SI system?',
    options: ['5', '6', '7', '9'], correctIndex: 2,
    explanation: 'SI defines 7 fundamental quantities (length, mass, time, current, temperature, amount of substance, luminous intensity) plus 2 supplementary units.',
  },
  {
    id: 'q-phy1c1-2', conceptId: 'phy-1-c1', chapterId: 'phy-1', subjectId: 'physics', difficulty: 'Easy', published: true,
    prompt: 'Which of the following is the SI unit of solid angle?',
    options: ['Radian', 'Steradian', 'Candela', 'Degree'], correctIndex: 1,
    explanation: 'Steradian (sr) is the supplementary SI unit for solid angle (dΩ = dA / r²).',
  },
  {
    id: 'q-phy1c1-3', conceptId: 'phy-1-c1', chapterId: 'phy-1', subjectId: 'physics', difficulty: 'Medium', published: true,
    prompt: 'Which of the following is a derived physical quantity?',
    options: ['Electric current', 'Luminous intensity', 'Pressure', 'Thermodynamic temperature'], correctIndex: 2,
    explanation: 'Pressure = Force / Area is derived from mass, length, and time.',
  },
  {
    id: 'q-phy1c1-4', conceptId: 'phy-1-c1', chapterId: 'phy-1', subjectId: 'physics', difficulty: 'Medium', published: true,
    prompt: '1 newton expressed in SI fundamental base units is:',
    options: ['kg·m·s⁻¹', 'kg·m·s⁻²', 'kg·m²·s⁻²', 'kg⁻¹·m·s⁻²'], correctIndex: 1,
    explanation: 'From F = ma, mass has unit kg and acceleration has unit m·s⁻², giving kg·m·s⁻².',
  },
  {
    id: 'q-phy1c1-5', conceptId: 'phy-1-c1', chapterId: 'phy-1', subjectId: 'physics', difficulty: 'Hard', published: true,
    prompt: 'Which pair lists correctly formatted SI unit representations?',
    options: ['5 kgs and 10 N', '5 kg and 10 N', '5 kg and 10 Newtons', '5 Kg and 10 n'], correctIndex: 1,
    explanation: 'SI unit symbols are never pluralized and symbols named after scientists are capitalized (N for newton).',
  },

  // phy-1-c2 (5 MCQs)
  {
    id: 'q-phy1c2-1', conceptId: 'phy-1-c2', chapterId: 'phy-1', subjectId: 'physics', difficulty: 'Easy', published: true,
    prompt: 'What is the dimensional formula of force?',
    options: ['[M¹L¹T⁻¹]', '[M¹L¹T⁻²]', '[M¹L²T⁻²]', '[M⁰L¹T⁻²]'], correctIndex: 1,
    explanation: 'Force = mass × acceleration = [M¹] × [L¹T⁻²] = [M¹L¹T⁻²].',
  },
  {
    id: 'q-phy1c2-2', conceptId: 'phy-1-c2', chapterId: 'phy-1', subjectId: 'physics', difficulty: 'Medium', published: true,
    prompt: 'Which pair of physical quantities shares the exact same dimensions?',
    options: ['Force and Power', 'Work and Torque', 'Speed and Acceleration', 'Pressure and Impulse'], correctIndex: 1,
    explanation: 'Both work (F·d) and torque (r × F) have dimensions [M¹L²T⁻²].',
  },
  {
    id: 'q-phy1c2-3', conceptId: 'phy-1-c2', chapterId: 'phy-1', subjectId: 'physics', difficulty: 'Medium', published: true,
    prompt: 'If the percentage error in measuring the side of a cube is 2%, what is the percentage error in its volume?',
    options: ['2%', '4%', '6%', '8%'], correctIndex: 2,
    explanation: 'Volume V = L³, so maximum percentage error = 3 × (ΔL/L × 100%) = 3 × 2% = 6%.',
  },
  {
    id: 'q-phy1c2-4', conceptId: 'phy-1-c2', chapterId: 'phy-1', subjectId: 'physics', difficulty: 'Hard', published: true,
    prompt: 'If error in mass is 1% and error in speed is 3%, what is the maximum percentage error in kinetic energy ½mv²?',
    options: ['4%', '5%', '7%', '10%'], correctIndex: 2,
    explanation: '%ΔKE = %Δm + 2(%Δv) = 1% + 2(3%) = 7%.',
  },
  {
    id: 'q-phy1c2-5', conceptId: 'phy-1-c2', chapterId: 'phy-1', subjectId: 'physics', difficulty: 'Hard', published: true,
    prompt: 'Which limitation applies to dimensional analysis?',
    options: [
      'It cannot verify unit consistency',
      'It cannot determine dimensionless numerical constants like ½ or 2π',
      'It cannot find dimensions of derived quantities',
      'It works only for temperature',
    ], correctIndex: 1,
    explanation: 'Dimensional analysis checks powers of M, L, T but cannot predict pure numerical constants or trigonometric ratios.',
  },

  // phy-2-c1 (5 MCQs)
  {
    id: 'q-phy2c1-1', conceptId: 'phy-2-c1', chapterId: 'phy-2', subjectId: 'physics', difficulty: 'Easy', published: true,
    prompt: 'Which of the following is a vector quantity?',
    options: ['Speed', 'Distance', 'Displacement', 'Mass'], correctIndex: 2,
    explanation: 'Displacement has both magnitude and a definite direction, making it a vector.',
  },
  {
    id: 'q-phy2c1-2', conceptId: 'phy-2-c1', chapterId: 'phy-2', subjectId: 'physics', difficulty: 'Easy', published: true,
    prompt: 'Two perpendicular forces of 3 N and 4 N act at a point. Their resultant magnitude is:',
    options: ['1 N', '5 N', '7 N', '12 N'], correctIndex: 1,
    explanation: 'At θ = 90°, R = √(3² + 4²) = √25 = 5 N.',
  },
  {
    id: 'q-phy2c1-3', conceptId: 'phy-2-c1', chapterId: 'phy-2', subjectId: 'physics', difficulty: 'Medium', published: true,
    prompt: 'When is the magnitude of the resultant of two vectors P and Q minimum?',
    options: ['θ = 0°', 'θ = 60°', 'θ = 90°', 'θ = 180°'], correctIndex: 3,
    explanation: 'At θ = 180°, cos 180° = −1, giving the minimum resultant |P − Q|.',
  },
  {
    id: 'q-phy2c1-4', conceptId: 'phy-2-c1', chapterId: 'phy-2', subjectId: 'physics', difficulty: 'Medium', published: true,
    prompt: 'What is the value of the dot product î · ĵ?',
    options: ['0', '1', '−1', 'k̂'], correctIndex: 0,
    explanation: 'î and ĵ are perpendicular (θ = 90°), so î · ĵ = (1)(1) cos 90° = 0.',
  },
  {
    id: 'q-phy2c1-5', conceptId: 'phy-2-c1', chapterId: 'phy-2', subjectId: 'physics', difficulty: 'Hard', published: true,
    prompt: 'Two equal vectors of magnitude F act at an angle of 120° to each other. Their resultant has magnitude:',
    options: ['0', 'F', '√2 F', '2F'], correctIndex: 1,
    explanation: 'R = √(F² + F² + 2F² cos 120°) = √(2F² − F²) = F.',
  },

  // phy-3-c1 (5 MCQs)
  {
    id: 'q-phy3c1-1', conceptId: 'phy-3-c1', chapterId: 'phy-3', subjectId: 'physics', difficulty: 'Easy', published: true,
    prompt: 'Neglecting air resistance, the path followed by an oblique projectile is a:',
    options: ['Straight line', 'Circle', 'Parabola', 'Hyperbola'], correctIndex: 2,
    explanation: 'Its trajectory equation y = x tan θ − (gx²)/(2u² cos²θ) is quadratic in x, representing a parabola.',
  },
  {
    id: 'q-phy3c1-2', conceptId: 'phy-3-c1', chapterId: 'phy-3', subjectId: 'physics', difficulty: 'Easy', published: true,
    prompt: 'At which projection angle is horizontal range maximum for a given launch speed?',
    options: ['30°', '45°', '60°', '90°'], correctIndex: 1,
    explanation: 'R = (u² sin 2θ)/g is maximum when sin 2θ = 1, i.e., 2θ = 90°, so θ = 45°.',
  },
  {
    id: 'q-phy3c1-3', conceptId: 'phy-3-c1', chapterId: 'phy-3', subjectId: 'physics', difficulty: 'Medium', published: true,
    prompt: 'At the topmost point of a projectile trajectory, which statement is true?',
    options: [
      'Both velocity and acceleration are zero',
      'Horizontal velocity is zero',
      'Vertical velocity is zero and acceleration is g downward',
      'Acceleration becomes zero',
    ], correctIndex: 2,
    explanation: 'At the peak vᵧ = 0, while horizontal velocity u cos θ and downward acceleration g remain nonzero.',
  },
  {
    id: 'q-phy3c1-4', conceptId: 'phy-3-c1', chapterId: 'phy-3', subjectId: 'physics', difficulty: 'Medium', published: true,
    prompt: 'Which pair of projection angles gives the same horizontal range for equal initial speed?',
    options: ['20° and 40°', '30° and 60°', '45° and 75°', '15° and 45°'], correctIndex: 1,
    explanation: 'Complementary angles (θ and 90° − θ) have equal values of sin 2θ; 30° + 60° = 90°.',
  },
  {
    id: 'q-phy3c1-5', conceptId: 'phy-3-c1', chapterId: 'phy-3', subjectId: 'physics', difficulty: 'Hard', published: true,
    prompt: 'A stone is thrown at 20 m/s at 30° above the horizontal (g = 10 m/s²). What is its time of flight?',
    options: ['1 s', '2 s', '3 s', '4 s'], correctIndex: 1,
    explanation: 'T = (2u sin θ)/g = (2 × 20 × 0.5)/10 = 20/10 = 2 s.',
  },

  // chem-1-c1 (5 MCQs)
  {
    id: 'q-chem1c1-1', conceptId: 'chem-1-c1', chapterId: 'chem-1', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'How many particles are contained in 1 mole of any substance?',
    options: ['6.022 × 10²²', '6.022 × 10²³', '3.011 × 10²³', '1.66 × 10⁻²⁴'], correctIndex: 1,
    explanation: 'By definition, 1 mole contains Avogadro’s number Nₐ = 6.022 × 10²³ elementary entities.',
  },
  {
    id: 'q-chem1c1-2', conceptId: 'chem-1-c1', chapterId: 'chem-1', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'What is the molar mass of CO₂ (C = 12, O = 16)?',
    options: ['28 g/mol', '32 g/mol', '44 g/mol', '56 g/mol'], correctIndex: 2,
    explanation: 'M(CO₂) = 12 + (2 × 16) = 44 g/mol.',
  },
  {
    id: 'q-chem1c1-3', conceptId: 'chem-1-c1', chapterId: 'chem-1', subjectId: 'chemistry', difficulty: 'Medium', published: true,
    prompt: 'At STP (0 °C, 1 atm), what volume does 1 mole of any ideal gas occupy?',
    options: ['11.2 dm³', '22.4 dm³', '24.8 dm³', '44.8 dm³'], correctIndex: 1,
    explanation: 'The standard molar volume of an ideal gas at STP is 22.4 L (22.4 dm³).',
  },
  {
    id: 'q-chem1c1-4', conceptId: 'chem-1-c1', chapterId: 'chem-1', subjectId: 'chemistry', difficulty: 'Medium', published: true,
    prompt: 'How many moles are present in 54 g of water (H₂O = 18 g/mol)?',
    options: ['1 mol', '2 mol', '3 mol', '4 mol'], correctIndex: 2,
    explanation: 'n = m / M = 54 / 18 = 3 moles.',
  },
  {
    id: 'q-chem1c1-5', conceptId: 'chem-1-c1', chapterId: 'chem-1', subjectId: 'chemistry', difficulty: 'Hard', published: true,
    prompt: 'Which sample contains the greatest number of molecules?',
    options: ['2 g of H₂', '16 g of O₂', '22 g of CO₂', '14 g of N₂'], correctIndex: 0,
    explanation: '2 g H₂ is 1 mol (most moles), while 16 g O₂, 22 g CO₂, and 14 g N₂ are each 0.5 mol.',
  },

  // chem-4-c1 (5 MCQs)
  {
    id: 'q-chem4c1-1', conceptId: 'chem-4-c1', chapterId: 'chem-4', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'According to Bohr’s model, electron angular momentum in the nth orbit equals:',
    options: ['nh / π', 'nh / (2π)', 'n²h / (2π)', '2π / nh'], correctIndex: 1,
    explanation: 'Bohr’s quantization postulate states mvr = nh / (2π).',
  },
  {
    id: 'q-chem4c1-2', conceptId: 'chem-4-c1', chapterId: 'chem-4', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'Which spectral series of hydrogen lies in the visible region?',
    options: ['Lyman series', 'Balmer series', 'Paschen series', 'Brackett series'], correctIndex: 1,
    explanation: 'Electronic transitions terminating at n₁ = 2 form the Balmer series in visible light.',
  },
  {
    id: 'q-chem4c1-3', conceptId: 'chem-4-c1', chapterId: 'chem-4', subjectId: 'chemistry', difficulty: 'Medium', published: true,
    prompt: 'What is the energy of an electron in the ground state (n = 1) of a hydrogen atom?',
    options: ['−13.6 eV', '−3.4 eV', '−1.51 eV', '+13.6 eV'], correctIndex: 0,
    explanation: 'E₁ = −13.6 / 1² = −13.6 eV.',
  },
  {
    id: 'q-chem4c1-4', conceptId: 'chem-4-c1', chapterId: 'chem-4', subjectId: 'chemistry', difficulty: 'Medium', published: true,
    prompt: 'As the principal quantum number n increases, the radius of Bohr’s orbit varies as:',
    options: ['Directly as n', 'Directly as n²', 'Inversely as n', 'Inversely as n²'], correctIndex: 1,
    explanation: 'Since rₙ = 0.529 × n² Å, the orbit radius increases proportionally to n².',
  },
  {
    id: 'q-chem4c1-5', conceptId: 'chem-4-c1', chapterId: 'chem-4', subjectId: 'chemistry', difficulty: 'Hard', published: true,
    prompt: 'What is the ratio of the radii of the 1st and 3rd Bohr orbits of hydrogen?',
    options: ['1 : 3', '1 : 6', '1 : 9', '3 : 1'], correctIndex: 2,
    explanation: 'r₁ : r₃ = 1² : 3² = 1 : 9.',
  },

  // chem-5-c1 (5 MCQs)
  {
    id: 'q-chem5c1-1', conceptId: 'chem-5-c1', chapterId: 'chem-5', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'According to VSEPR theory, which repulsion is the strongest?',
    options: ['BP–BP', 'LP–BP', 'LP–LP', 'All three are equal'], correctIndex: 2,
    explanation: 'Lone pair–lone pair (LP–LP) repulsion is strongest because lone pairs are held closer to the central nucleus.',
  },
  {
    id: 'q-chem5c1-2', conceptId: 'chem-5-c1', chapterId: 'chem-5', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'What is the molecular geometry of methane (CH₄)?',
    options: ['Linear', 'Trigonal planar', 'Tetrahedral', 'Bent'], correctIndex: 2,
    explanation: 'CH₄ has 4 bond pairs and 0 lone pairs around carbon, producing a tetrahedral shape (109.5°).',
  },
  {
    id: 'q-chem5c1-3', conceptId: 'chem-5-c1', chapterId: 'chem-5', subjectId: 'chemistry', difficulty: 'Medium', published: true,
    prompt: 'Which molecule has a bond angle of 120°?',
    options: ['CO₂', 'BF₃', 'NH₃', 'H₂O'], correctIndex: 1,
    explanation: 'BF₃ is trigonal planar (sp²) with three bond pairs separated by 120°.',
  },
  {
    id: 'q-chem5c1-4', conceptId: 'chem-5-c1', chapterId: 'chem-5', subjectId: 'chemistry', difficulty: 'Medium', published: true,
    prompt: 'Why is the bond angle in H₂O (104.5°) smaller than in NH₃ (107°)?',
    options: [
      'Oxygen has more lone pairs (2 LP vs 1 LP)',
      'Hydrogen atoms are heavier',
      'Water is ionic',
      'Oxygen has smaller electronegativity',
    ], correctIndex: 0,
    explanation: 'Water has 2 lone pairs causing stronger LP–LP repulsion that compresses the bond angle more than the 1 lone pair in NH₃.',
  },
  {
    id: 'q-chem5c1-5', conceptId: 'chem-5-c1', chapterId: 'chem-5', subjectId: 'chemistry', difficulty: 'Hard', published: true,
    prompt: 'What is the shape and bond angle of CO₂?',
    options: ['Bent, 104.5°', 'Linear, 180°', 'Trigonal planar, 120°', 'Tetrahedral, 109.5°'], correctIndex: 1,
    explanation: 'Carbon in CO₂ has 2 double-bond electron domains and 0 lone pairs, giving a linear 180° structure.',
  },
];
