import type { Concept, Question } from '../types';

export const MATHS_BIO_CONCEPTS: Concept[] = [
  // MATHS I CH 1: Angle and its Measurement
  {
    id: 'm1-1-c1',
    chapterId: 'm1-1',
    subjectId: 'maths1',
    order: 1,
    title: 'Degree, Radian Measure, and Arc Length',
    difficulty: 'Easy',
    published: true,
    simpleExplanation:
      'In trigonometry and calculus, angles are often measured in radians instead of degrees. One radian is the angle formed at the center of a circle when the arc length equals the circle’s radius.',
    detailedExplanation:
      'A complete rotation equals 360° or 2π radians, so 180° = π radians. To convert degrees to radians, multiply by π / 180; to convert radians to degrees, multiply by 180 / π. For a circle of radius r and central angle θ (always in radians!), arc length is s = rθ and sector area is A = ½ r²θ = ½ rs.',
    definitions: [
      { term: '1 Radian', meaning: 'Central angle subtended by an arc whose length equals the radius of the circle (≈ 57.3°).' },
      { term: 'Directed Angle', meaning: 'Angle measured anticlockwise is positive; clockwise rotation is negative.' },
    ],
    formulas: [
      { label: 'Conversion Rule', expression: 'π rad = 180°' },
      { label: 'Arc Length', expression: 's = r θ', note: 'θ must be in radians' },
      { label: 'Area of Sector', expression: 'A = ½ r² θ = ½ r s' },
    ],
    applications: [
      'Calculating angular wheel speed and odometer distance in automobiles.',
      'Determining satellite scan arcs and radar sweep zones.',
    ],
    examples: [
      {
        title: 'Arc Length of a Circle',
        problem: 'Find the arc length of a circle of radius 10 cm subtended by a central angle of 72°.',
        steps: [
          'Convert 72° to radians: θ = 72 × (π / 180) = 2π / 5 rad.',
          'Apply s = rθ = 10 × (2π / 5).',
          'Simplify: s = 4π cm (≈ 12.57 cm).',
        ],
        answer: 's = 4π cm',
      },
    ],
    keyPoints: [
      'Always convert θ to radians BEFORE applying s = rθ or A = ½r²θ.',
      'Useful values: 30° = π/6, 45° = π/4, 60° = π/3, 90° = π/2.',
      '1° = 60 minutes (60′) and 1′ = 60 seconds (60″).',
    ],
    diagramKey: 'unit-circle',
    diagramCaption: 'Interactive Unit Circle: drag angle θ to see radians, sin θ, cos θ, and quadrant sign change live.',
  },
  // MATHS I CH 2: Trigonometry - I
  {
    id: 'm1-2-c1',
    chapterId: 'm1-2',
    subjectId: 'maths1',
    order: 1,
    title: 'Unit Circle and Fundamental Identities',
    difficulty: 'Medium',
    published: true,
    simpleExplanation:
      'Place a circle of radius 1 at the origin of the coordinate plane. For any angle θ, the point on the circle has coordinates (cos θ, sin θ)—making it effortless to remember signs in all four quadrants.',
    detailedExplanation:
      'In the standard unit circle x² + y² = 1, cos θ = x and sin θ = y, while tan θ = y / x (x ≠ 0). By Pythagoras, three fundamental identities hold for all valid angles: sin²θ + cos²θ = 1, 1 + tan²θ = sec²θ, and 1 + cot²θ = cosec²θ. Use the ASTC rule to remember positive ratios per quadrant: Quadrant I (All positive), II (Sin/Cosec), III (Tan/Cot), IV (Cos/Sec).',
    definitions: [
      { term: 'Unit Circle', meaning: 'A circle centered at the origin (0, 0) with radius 1.' },
      { term: 'ASTC Rule', meaning: 'Quadrant sign mnemonic: All (I), Sin (II), Tan (III), Cos (IV) are positive.' },
    ],
    formulas: [
      { label: 'Identity 1', expression: 'sin²θ + cos²θ = 1' },
      { label: 'Identity 2', expression: '1 + tan²θ = sec²θ' },
      { label: 'Identity 3', expression: '1 + cot²θ = cosec²θ' },
    ],
    applications: [
      'Modeling alternating current (AC) waveforms and sound harmonics.',
      'Game physics rotation, camera angles, and architectural roof pitches.',
    ],
    examples: [
      {
        title: 'Finding cos θ in Quadrant II',
        problem: 'If sin θ = 3/5 and θ lies in the second quadrant, find cos θ.',
        steps: [
          'Use sin²θ + cos²θ = 1 → cos²θ = 1 − (9/25) = 16/25.',
          'Take square root: cos θ = ±4/5.',
          'Since θ is in Quadrant II where cosine is negative, choose cos θ = −4/5.',
        ],
        answer: 'cos θ = −4/5',
      },
    ],
    keyPoints: [
      'Values of sin θ and cos θ always stay between −1 and +1.',
      'tan θ is undefined at odd multiples of π/2 (90°, 270°, ...).',
      'Period of sin θ and cos θ is 2π; period of tan θ is π.',
    ],
    diagramKey: 'unit-circle',
    diagramCaption: 'Drag θ across all four quadrants to verify the ASTC rule and Pythagorean identity.',
  },

  // MATHS II CH 1: Complex Numbers
  {
    id: 'm2-1-c1',
    chapterId: 'm2-1',
    subjectId: 'maths2',
    order: 1,
    title: 'Complex Numbers, Modulus, and Argand Plane',
    difficulty: 'Medium',
    published: true,
    simpleExplanation:
      'Real numbers cannot solve x² + 1 = 0, so mathematicians introduced the imaginary unit i = √(−1). Combining a real part a and imaginary part b forms a complex number z = a + ib, plotted cleanly as point (a, b) on a 2D plane.',
    detailedExplanation:
      'The powers of i repeat every 4 steps: i¹ = i, i² = −1, i³ = −i, i⁴ = 1. For z = a + ib, its complex conjugate is z̄ = a − ib, and its modulus (distance from the origin on the Argand diagram) is |z| = √(a² + b²). Notably, z · z̄ = a² + b² = |z|², which is used to rationalize complex denominators during division.',
    definitions: [
      { term: 'Imaginary Unit (i)', meaning: 'Defined such that i² = −1, extending the real number line into 2D.' },
      { term: 'Complex Conjugate (z̄)', meaning: 'Obtained by flipping the sign of the imaginary part: z̄ = a − ib.' },
      { term: 'Modulus |z|', meaning: 'Straight-line distance of point (a, b) from the origin: √(a² + b²).' },
    ],
    formulas: [
      { label: 'Core Rule', expression: 'i² = −1,  i⁴ = 1' },
      { label: 'Modulus', expression: '|z| = √(a² + b²)' },
      { label: 'Conjugate Product', expression: 'z · z̄ = a² + b² = |z|²' },
    ],
    applications: [
      'AC circuit impedance calculations in electrical engineering.',
      'Signal processing, radar analysis, and fractal geometry.',
    ],
    examples: [
      {
        title: 'Modulus of a Complex Number',
        problem: 'Find the conjugate and modulus of z = 3 − 4i.',
        steps: [
          'Flip the sign of the imaginary part: z̄ = 3 + 4i.',
          'Compute modulus: |z| = √(3² + (−4)²) = √(9 + 16) = √25.',
          'Result: |z| = 5.',
        ],
        answer: 'z̄ = 3 + 4i,  |z| = 5',
      },
    ],
    keyPoints: [
      'Two complex numbers are equal if and only if their real parts and imaginary parts match separately.',
      'A complex number has no ordering (you cannot write 2 + i > 1 + 3i).',
      'On the Argand diagram, the horizontal axis is Real and vertical axis is Imaginary.',
    ],
    diagramKey: 'argand-plane',
    diagramCaption: 'Interactive Argand Diagram: adjust real part a and imaginary part b to inspect z, z̄, and |z|.',
  },

  // MATHS II CH 7: Limits
  {
    id: 'm2-7-c1',
    chapterId: 'm2-7',
    subjectId: 'maths2',
    order: 1,
    title: 'Evaluating Limits and Standard Forms',
    difficulty: 'Hard',
    published: true,
    simpleExplanation:
      'A limit asks what value a function gets close to as x approaches a target number a—even if the function has a hole (0/0) right at x = a. Factoring or applying standard limit laws reveals the smooth value.',
    detailedExplanation:
      'For lim(x→a) f(x) to exist, the Left-Hand Limit (LHL, x→a⁻) and Right-Hand Limit (RHL, x→a⁺) must both exist and be equal. When direct substitution gives an indeterminate form like 0/0, simplify via factorization, rationalization, or standard theorems: lim(x→a) (xⁿ − aⁿ)/(x − a) = n aⁿ⁻¹, and lim(x→0) (sin x)/x = 1 (with x in radians).',
    definitions: [
      { term: 'Indeterminate Form', meaning: 'An expression like 0/0 whose limiting value cannot be determined without simplification.' },
      { term: 'Existence of Limit', meaning: 'Limit exists at x = a only when LHL = RHL = a finite real number.' },
    ],
    formulas: [
      { label: 'Algebraic Limit', expression: 'lim(x→a) (xⁿ − aⁿ)/(x − a) = n aⁿ⁻¹' },
      { label: 'Trigonometric Limit', expression: 'lim(x→0) (sin x) / x = 1', note: 'x in radians' },
      { label: 'Exponential Limit', expression: 'lim(x→0) (eˣ − 1) / x = 1' },
    ],
    applications: [
      'Foundation of instantaneous velocity and differentiation in physics.',
      'Measuring marginal cost and smooth optimization curves in economics.',
    ],
    examples: [
      {
        title: 'Standard Polynomial Limit',
        problem: 'Evaluate lim(x→2) (x³ − 8) / (x − 2).',
        steps: [
          'Notice direct substitution gives 0/0 (indeterminate).',
          'Write 8 = 2³, matching (xⁿ − aⁿ)/(x − a) with n = 3, a = 2.',
          'Apply theorem: n·aⁿ⁻¹ = 3 × 2² = 12.',
        ],
        answer: 'Limit = 12',
      },
    ],
    keyPoints: [
      'Always check direct substitution first before applying factorization.',
      'In lim(x→0) sin(kx)/x, the limit equals k (when x is in radians).',
      'If LHL ≠ RHL, the limit does not exist at that point.',
    ],
    diagramKey: 'argand-plane',
    diagramCaption: 'Explore coordinate plane visualization while reviewing algebraic vs geometric behavior.',
  },

  // BIOLOGY CH 5: Cell Structure and Organization
  {
    id: 'bio-5-c1',
    chapterId: 'bio-5',
    subjectId: 'biology',
    order: 1,
    title: 'Eukaryotic Cell Organelles and Functions',
    difficulty: 'Easy',
    published: true,
    simpleExplanation:
      'Think of a eukaryotic cell as a miniature city. The nucleus is the command center storing DNA, mitochondria generate ATP power, the endoplasmic reticulum manufactures proteins and lipids, and chloroplasts capture sunlight in plants.',
    detailedExplanation:
      'Unlike prokaryotic cells (bacteria, lacking membrane-bound organelles), eukaryotic cells possess a true double-membrane nucleus and specialized compartments. Key organelles include the plasma membrane (fluid mosaic phospholipid bilayer controlling transport), mitochondria (semi-autonomous ATP synthesis powerhouse containing circular DNA and 70S ribosomes), Golgi apparatus (packaging and secretion), lysosomes (hydrolytic digestion), and—unique to plants—cell wall (cellulose), large central vacuole, and plastids (chloroplasts).',
    definitions: [
      { term: 'Mitochondria', meaning: 'Double-membraned organelle responsible for aerobic respiration and ATP production.' },
      { term: 'Fluid Mosaic Model', meaning: 'Singer and Nicolson model describing a flexible phospholipid bilayer with embedded proteins.' },
      { term: 'Plastids', meaning: 'Plant organelles including chloroplasts (photosynthesis), chromoplasts, and leucoplasts.' },
    ],
    formulas: [
      { label: 'Plant Cell Exclusive', expression: 'Cell Wall + Large Central Vacuole + Chloroplasts' },
      { label: 'Endomembrane System', expression: 'ER → Golgi → Lysosome / Vacuole' },
    ],
    applications: [
      'Understanding antibiotic targets that block bacterial 70S ribosomes without harming human 80S ribosomes.',
      'Diagnosing mitochondrial energy disorders and lysosomal storage diseases.',
    ],
    examples: [
      {
        title: 'Identifying Semi-Autonomous Organelles',
        problem: 'Which two eukaryotic organelles contain their own DNA and ribosomes?',
        steps: [
          'Recall organelles capable of synthesizing part of their own proteins.',
          'Mitochondria (in plants & animals) and chloroplasts (in plants) both contain circular DNA and 70S ribosomes.',
          'They replicate independently by binary fission inside the cell.',
        ],
        answer: 'Mitochondria and Chloroplasts',
      },
    ],
    keyPoints: [
      'Ribosomes are non-membranous organelles made of rRNA and proteins (80S in eukaryotic cytosol).',
      'Rough ER has ribosomes for protein synthesis; Smooth ER synthesizes lipids and detoxifies.',
      'Plant cell walls are composed primarily of cellulose.',
    ],
    diagramKey: 'plant-cell',
    diagramCaption: 'Interactive Plant Cell Inspector: tap any organelle to view its membrane type and function.',
  },

  // BIOLOGY CH 7: Cell Division
  {
    id: 'bio-7-c1',
    chapterId: 'bio-7',
    subjectId: 'biology',
    order: 1,
    title: 'Mitosis and the Cell Cycle',
    difficulty: 'Medium',
    published: true,
    simpleExplanation:
      'To grow and heal wounds, cells copy their DNA carefully and divide into two identical daughter cells. This process—mitosis—keeps the chromosome number unchanged (equational division).',
    detailedExplanation:
      'The cell cycle consists of Interphase (G1 growth, S DNA replication, G2 preparation) followed by M-phase (karyokinesis + cytokinesis). Mitosis progresses through four distinct phases: Prophase (chromosomes condense, spindle forms, nuclear envelope dissolves), Metaphase (chromosomes align neatly along the equatorial metaphase plate), Anaphase (sister chromatids separate toward opposite poles), and Telophase (nuclear envelopes reform and chromatin decondenses).',
    definitions: [
      { term: 'S-Phase (Synthesis)', meaning: 'Interphase stage where DNA content doubles from 2C to 4C while chromosome number stays 2n.' },
      { term: 'Equational Division', meaning: 'Cell division producing two diploid (2n) daughter cells identical to the parent cell.' },
    ],
    formulas: [
      { label: 'Cell Cycle Sequence', expression: 'G₁ → S → G₂ → M (P → M → A → T)' },
      { label: 'Chromosome Count', expression: 'Parent (2n) → 2 Daughter Cells (2n each)' },
    ],
    applications: [
      'Tissue repair, skin regeneration, and plant meristem growth.',
      'Understanding cancer biology when cell-cycle checkpoints fail.',
    ],
    examples: [
      {
        title: 'Best Stage to Study Chromosome Shape',
        problem: 'During which mitotic stage are chromosomes best counted and photographed?',
        steps: [
          'Chromosomes condense most tightly and line up flat at the cell equator.',
          'This exact alignment occurs during Metaphase.',
          'Hence metaphase is used for karyotyping.',
        ],
        answer: 'Metaphase',
      },
    ],
    keyPoints: [
      'Mitosis preserves ploidy (2n → 2n); Meiosis halves ploidy (2n → n) to form gametes.',
      'Centromeres split during Anaphase, pulling sister chromatids apart.',
      'Cytokinesis occurs via cleavage furrow in animal cells and cell plate in plant cells.',
    ],
    diagramKey: 'mitosis-stages',
    diagramCaption: 'Interactive Mitosis Stepper: step through Prophase, Metaphase, Anaphase, and Telophase.',
  },
];

export const MATHS_BIO_QUESTIONS: Question[] = [
  // m1-1-c1
  {
    id: 'q-m11c1-1', conceptId: 'm1-1-c1', chapterId: 'm1-1', subjectId: 'maths1', difficulty: 'Easy', published: true,
    prompt: 'What is 60° expressed in radians?',
    options: ['π / 6', 'π / 4', 'π / 3', 'π / 2'], correctIndex: 2,
    explanation: 'Multiply by π / 180: 60 × (π / 180) = π / 3 radians.',
  },
  {
    id: 'q-m11c1-2', conceptId: 'm1-1-c1', chapterId: 'm1-1', subjectId: 'maths1', difficulty: 'Easy', published: true,
    prompt: 'What is the degree equivalent of π / 4 radians?',
    options: ['30°', '45°', '60°', '90°'], correctIndex: 1,
    explanation: '(π / 4) × (180 / π) = 45°.',
  },
  {
    id: 'q-m11c1-3', conceptId: 'm1-1-c1', chapterId: 'm1-1', subjectId: 'maths1', difficulty: 'Medium', published: true,
    prompt: 'A circle of radius 6 cm has a central angle of π / 3 radians. What is the arc length?',
    options: ['π cm', '2π cm', '3π cm', '6π cm'], correctIndex: 1,
    explanation: 's = rθ = 6 × (π / 3) = 2π cm.',
  },
  {
    id: 'q-m11c1-4', conceptId: 'm1-1-c1', chapterId: 'm1-1', subjectId: 'maths1', difficulty: 'Medium', published: true,
    prompt: 'If radius is 4 cm and central angle is 1 radian, what is the area of the sector?',
    options: ['4 cm²', '8 cm²', '16 cm²', '2 cm²'], correctIndex: 1,
    explanation: 'A = ½ r²θ = ½ × 16 × 1 = 8 cm².',
  },
  {
    id: 'q-m11c1-5', conceptId: 'm1-1-c1', chapterId: 'm1-1', subjectId: 'maths1', difficulty: 'Hard', published: true,
    prompt: 'What is the radian measure of a clockwise rotation of 210°?',
    options: ['7π / 6', '−7π / 6', '−5π / 6', '5π / 6'], correctIndex: 1,
    explanation: 'Clockwise angles are negative: −210 × (π / 180) = −7π / 6 radians.',
  },

  // m1-2-c1
  {
    id: 'q-m12c1-1', conceptId: 'm1-2-c1', chapterId: 'm1-2', subjectId: 'maths1', difficulty: 'Easy', published: true,
    prompt: 'Which trigonometric identity is valid for all real values of θ?',
    options: ['sin²θ − cos²θ = 1', 'sin²θ + cos²θ = 1', 'tan²θ + sec²θ = 1', 'sin θ + cos θ = 1'], correctIndex: 1,
    explanation: 'By Pythagoras on the unit circle, x² + y² = 1 gives cos²θ + sin²θ = 1.',
  },
  {
    id: 'q-m12c1-2', conceptId: 'm1-2-c1', chapterId: 'm1-2', subjectId: 'maths1', difficulty: 'Easy', published: true,
    prompt: 'In which quadrant are tan θ and cot θ positive while sin θ and cos θ are negative?',
    options: ['Quadrant I', 'Quadrant II', 'Quadrant III', 'Quadrant IV'], correctIndex: 2,
    explanation: 'In Quadrant III (ASTC: T), both x and y are negative so tan θ = y/x is positive.',
  },
  {
    id: 'q-m12c1-3', conceptId: 'm1-2-c1', chapterId: 'm1-2', subjectId: 'maths1', difficulty: 'Medium', published: true,
    prompt: 'If cos θ = 5/13 and θ is in Quadrant IV, what is sin θ?',
    options: ['12/13', '−12/13', '5/12', '−5/12'], correctIndex: 1,
    explanation: 'sin θ = −√(1 − 25/169) = −12/13 (negative in Quadrant IV).',
  },
  {
    id: 'q-m12c1-4', conceptId: 'm1-2-c1', chapterId: 'm1-2', subjectId: 'maths1', difficulty: 'Medium', published: true,
    prompt: 'What is the value of 1 + tan²(π/4)?',
    options: ['1', '√2', '2', '4'], correctIndex: 2,
    explanation: '1 + tan²(π/4) = sec²(π/4) = (√2)² = 2.',
  },
  {
    id: 'q-m12c1-5', conceptId: 'm1-2-c1', chapterId: 'm1-2', subjectId: 'maths1', difficulty: 'Hard', published: true,
    prompt: 'What is the exact value of sin(150°)?',
    options: ['−1/2', '1/2', '√3/2', '−√3/2'], correctIndex: 1,
    explanation: '150° = 180° − 30° lies in Quadrant II where sine is positive: sin(150°) = sin(30°) = 1/2.',
  },

  // m2-1-c1
  {
    id: 'q-m21c1-1', conceptId: 'm2-1-c1', chapterId: 'm2-1', subjectId: 'maths2', difficulty: 'Easy', published: true,
    prompt: 'What is the value of i²?',
    options: ['1', '−1', 'i', '−i'], correctIndex: 1,
    explanation: 'By definition of the imaginary unit, i = √(−1), so i² = −1.',
  },
  {
    id: 'q-m21c1-2', conceptId: 'm2-1-c1', chapterId: 'm2-1', subjectId: 'maths2', difficulty: 'Easy', published: true,
    prompt: 'What is the complex conjugate of z = 5 + 2i?',
    options: ['−5 − 2i', '5 − 2i', '−5 + 2i', '2 + 5i'], correctIndex: 1,
    explanation: 'Flip only the sign of the imaginary part to get z̄ = 5 − 2i.',
  },
  {
    id: 'q-m21c1-3', conceptId: 'm2-1-c1', chapterId: 'm2-1', subjectId: 'maths2', difficulty: 'Medium', published: true,
    prompt: 'What is the modulus of z = 6 − 8i?',
    options: ['2', '10', '14', '100'], correctIndex: 1,
    explanation: '|z| = √(6² + (−8)²) = √(36 + 64) = √100 = 10.',
  },
  {
    id: 'q-m21c1-4', conceptId: 'm2-1-c1', chapterId: 'm2-1', subjectId: 'maths2', difficulty: 'Medium', published: true,
    prompt: 'Simplify i²³:',
    options: ['1', '−1', 'i', '−i'], correctIndex: 3,
    explanation: '23 = 4(5) + 3, so i²³ = i³ = −i.',
  },
  {
    id: 'q-m21c1-5', conceptId: 'm2-1-c1', chapterId: 'm2-1', subjectId: 'maths2', difficulty: 'Hard', published: true,
    prompt: 'For z = 3 + 4i, what is the product z · z̄?',
    options: ['7', '25', '9 − 16i', '−7'], correctIndex: 1,
    explanation: 'z · z̄ = a² + b² = 3² + 4² = 9 + 16 = 25.',
  },

  // m2-7-c1
  {
    id: 'q-m27c1-1', conceptId: 'm2-7-c1', chapterId: 'm2-7', subjectId: 'maths2', difficulty: 'Easy', published: true,
    prompt: 'Evaluate lim(x→0) (sin x) / x (where x is in radians):',
    options: ['0', '1', 'π', 'Undefined'], correctIndex: 1,
    explanation: 'Standard trigonometric limit: lim(x→0) (sin x)/x = 1.',
  },
  {
    id: 'q-m27c1-2', conceptId: 'm2-7-c1', chapterId: 'm2-7', subjectId: 'maths2', difficulty: 'Easy', published: true,
    prompt: 'When does lim(x→a) f(x) exist?',
    options: [
      'When f(a) is positive',
      'When Left-Hand Limit equals Right-Hand Limit (finite)',
      'When f(a) = 0',
      'When x approaches infinity',
    ], correctIndex: 1,
    explanation: 'A limit exists at x = a precisely when LHL = RHL = a finite real value.',
  },
  {
    id: 'q-m27c1-3', conceptId: 'm2-7-c1', chapterId: 'm2-7', subjectId: 'maths2', difficulty: 'Medium', published: true,
    prompt: 'Evaluate lim(x→3) (x² − 9) / (x − 3):',
    options: ['0', '3', '6', '9'], correctIndex: 2,
    explanation: 'Factor numerator (x − 3)(x + 3) / (x − 3) = x + 3 → at x = 3 gives 6.',
  },
  {
    id: 'q-m27c1-4', conceptId: 'm2-7-c1', chapterId: 'm2-7', subjectId: 'maths2', difficulty: 'Medium', published: true,
    prompt: 'Evaluate lim(x→0) (sin 5x) / x:',
    options: ['1/5', '1', '5', '0'], correctIndex: 2,
    explanation: 'Multiply and divide by 5: 5 × lim(x→0) (sin 5x)/(5x) = 5 × 1 = 5.',
  },
  {
    id: 'q-m27c1-5', conceptId: 'm2-7-c1', chapterId: 'm2-7', subjectId: 'maths2', difficulty: 'Hard', published: true,
    prompt: 'Evaluate lim(x→2) (x⁴ − 16) / (x − 2):',
    options: ['8', '16', '32', '64'], correctIndex: 2,
    explanation: 'Using n·aⁿ⁻¹ with n = 4 and a = 2 gives 4 × 2³ = 4 × 8 = 32.',
  },

  // bio-5-c1
  {
    id: 'q-bio5c1-1', conceptId: 'bio-5-c1', chapterId: 'bio-5', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'Which organelle is known as the powerhouse of the cell because it synthesizes ATP?',
    options: ['Ribosome', 'Mitochondrion', 'Lysosome', 'Golgi apparatus'], correctIndex: 1,
    explanation: 'Mitochondria carry out aerobic respiration to generate cellular ATP.',
  },
  {
    id: 'q-bio5c1-2', conceptId: 'bio-5-c1', chapterId: 'bio-5', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'The plant cell wall is composed primarily of:',
    options: ['Chitin', 'Cellulose', 'Glycogen', 'Peptidoglycan'], correctIndex: 1,
    explanation: 'Plant cell walls gain structural rigidity mainly from cellulose microfibrils.',
  },
  {
    id: 'q-bio5c1-3', conceptId: 'bio-5-c1', chapterId: 'bio-5', subjectId: 'biology', difficulty: 'Medium', published: true,
    prompt: 'Who proposed the Fluid Mosaic Model of the plasma membrane?',
    options: ['Robert Hooke', 'Singer and Nicolson', 'Watson and Crick', 'Schleiden and Schwann'], correctIndex: 1,
    explanation: 'S. J. Singer and G. L. Nicolson proposed the Fluid Mosaic Model in 1972.',
  },
  {
    id: 'q-bio5c1-4', conceptId: 'bio-5-c1', chapterId: 'bio-5', subjectId: 'biology', difficulty: 'Medium', published: true,
    prompt: 'Which organelle lacks a surrounding membrane?',
    options: ['Nucleus', 'Lysosome', 'Ribosome', 'Chloroplast'], correctIndex: 2,
    explanation: 'Ribosomes are non-membranous complexes composed of rRNA and proteins.',
  },
  {
    id: 'q-bio5c1-5', conceptId: 'bio-5-c1', chapterId: 'bio-5', subjectId: 'biology', difficulty: 'Hard', published: true,
    prompt: 'Which pair of organelles in plant cells are semi-autonomous with their own circular DNA?',
    options: ['Golgi & ER', 'Mitochondria & Chloroplasts', 'Vacuole & Lysosome', 'Nucleolus & Ribosome'], correctIndex: 1,
    explanation: 'Both mitochondria and chloroplasts contain circular DNA and 70S ribosomes.',
  },

  // bio-7-c1
  {
    id: 'q-bio7c1-1', conceptId: 'bio-7-c1', chapterId: 'bio-7', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'During which phase of the cell cycle does DNA replication take place?',
    options: ['G₁ phase', 'S phase', 'G₂ phase', 'M phase'], correctIndex: 1,
    explanation: 'DNA synthesis (replication) doubles DNA content during the S (Synthesis) phase of interphase.',
  },
  {
    id: 'q-bio7c1-2', conceptId: 'bio-7-c1', chapterId: 'bio-7', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'Why is mitosis called equational division?',
    options: [
      'It halves chromosome number',
      'Daughter cells keep the same chromosome number as the parent',
      'It occurs only in gametes',
      'It skips DNA replication',
    ], correctIndex: 1,
    explanation: 'Each mitotic daughter cell inherits an identical diploid (2n) chromosome complement.',
  },
  {
    id: 'q-bio7c1-3', conceptId: 'bio-7-c1', chapterId: 'bio-7', subjectId: 'biology', difficulty: 'Medium', published: true,
    prompt: 'In which phase of mitosis do chromosomes align along the equatorial plate?',
    options: ['Prophase', 'Metaphase', 'Anaphase', 'Telophase'], correctIndex: 1,
    explanation: 'Spindle fibers align maximally condensed chromosomes at the metaphase plate.',
  },
  {
    id: 'q-bio7c1-4', conceptId: 'bio-7-c1', chapterId: 'bio-7', subjectId: 'biology', difficulty: 'Medium', published: true,
    prompt: 'Centromeres split and sister chromatids move to opposite poles during:',
    options: ['Prophase', 'Metaphase', 'Anaphase', 'Telophase'], correctIndex: 2,
    explanation: 'During anaphase, splitting of centromeres frees sister chromatids to migrate poleward.',
  },
  {
    id: 'q-bio7c1-5', conceptId: 'bio-7-c1', chapterId: 'bio-7', subjectId: 'biology', difficulty: 'Hard', published: true,
    prompt: 'How does cytokinesis differ in plant cells compared to animal cells?',
    options: [
      'Plant cells form a cell plate from the center outward',
      'Plant cells pinch inward with a cleavage furrow',
      'Plant cells do not divide cytoplasm',
      'Animal cells build a cellulose wall',
    ], correctIndex: 0,
    explanation: 'Rigid plant cell walls prevent furrowing, so cytokinesis forms a cell plate outward from the center.',
  },
];
