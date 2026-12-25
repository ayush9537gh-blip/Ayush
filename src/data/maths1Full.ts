import type { Concept, Question } from '../types';

export const MATHS1_FULL_CONCEPTS: Concept[] = [
  // CH 1: Angle and its Measurement (book pp. 1-13)
  {
    id: 'm1-1-c1',
    chapterId: 'm1-1',
    subjectId: 'maths1',
    order: 1,
    title: 'Directed Angles, Degree & Radian Measures',
    difficulty: 'Easy',
    published: true,
    simpleExplanation:
      'A directed angle tracks both how much a ray turns and which way it turns: anticlockwise is positive, clockwise is negative. Angles are measured in degrees (sexagesimal) or radians (circular), connected by πᶜ = 180°.',
    detailedExplanation:
      'In standard position, the vertex sits at the origin and the initial arm lies along the positive X-axis. Two angles in standard position with the same terminal arm are co-terminal, differing by an integral multiple of 360°. In the sexagesimal system, 1 rotation = 360°, 1° = 60′, and 1′ = 60″. In the circular system, 1 radian (1ᶜ) is the central angle subtended by an arc of length equal to the radius r (independent of r). Conversion rule: r/π = θ/180°, so 1ᶜ = (180/π)° ≈ 57°17′48″ (using 355/113) or 57°19′29″ (using π = 3.14), and 1° ≈ 0.01745ᶜ. On a clock face, the minute hand rotates 6°/min while the hour hand rotates ½°/min.',
    definitions: [
      { term: 'Directed Angle', meaning: 'Ordered pair of rays (OA, OB) together with the rotation of initial arm OA to terminal arm OB.' },
      { term: 'Co-terminal Angles', meaning: 'Angles in standard position sharing the same terminal ray; their difference is an integral multiple of 360°.' },
      { term: 'One Radian (1ᶜ)', meaning: 'Central angle subtended by a circular arc whose length equals the circle’s radius.' },
    ],
    formulas: [
      { label: 'Degree ↔ Radian', expression: 'θ° = (θ × π/180)ᶜ  ·  rᶜ = (r × 180/π)°' },
      { label: 'Standard Constants', expression: '1ᶜ ≈ 57°17′48″  ·  1° ≈ 0.01745ᶜ' },
      { label: 'Clock Hand Speeds', expression: 'Minute hand: 6°/min  ·  Hour hand: ½°/min' },
    ],
    applications: [
      'Navigation bearings, astronomy angular separations, and analog clock geometry.',
      'All calculus derivatives of sin x and cos x require angles strictly in radians.',
    ],
    examples: [
      {
        title: 'Angle Between Clock Hands (Ex. 8)',
        problem: 'Find the angle between the hour hand and minute hand at quarter past five (5:15).',
        steps: [
          'At 5:15, minute hand points to 3 (90° from 12).',
          'Hour hand starts at 5 (150°) and advances in 15 min by 15 × ½° = 7.5°.',
          'Angle between hands = (150° + 7.5°) − 90° = 67.5°.',
        ],
        answer: '67.5°',
      },
    ],
    keyPoints: [
      'Common conversions: 30° = π/6, 45° = π/4, 60° = π/3, 90° = π/2, 180° = π, 360° = 2π.',
      'Exterior angle of a regular polygon of n sides is (360/n)°.',
      'Minute hand gains 5°30′ (5.5°) over the hour hand every minute.',
    ],
    diagramKey: 'unit-circle',
    diagramCaption: 'Rotate the terminal ray from 0° to 360° to observe quadrants and radian equivalents.',
  },
  {
    id: 'm1-1-c2',
    chapterId: 'm1-1',
    subjectId: 'maths1',
    order: 2,
    title: 'Arc Length & Area of a Sector',
    difficulty: 'Easy',
    published: true,
    simpleExplanation:
      'When angle θ is measured in radians, the curved arc length is simply radius times angle (s = rθ), and the pie-slice sector area is ½ r²θ. Always convert degree angles to radians before plugging them into these formulas.',
    detailedExplanation:
      'By proportionality on a circle of radius r: θ / (2π) = s / (2πr) gives arc length s = rθ, and θ / (2π) = A / (πr²) gives sector area A = ½ r²θ = ½ r s. The perimeter of a circular sector is P = 2r + s = r(2 + θ). To find the area of a segment enclosed by an arc and its chord, subtract the area of triangle OAB (½ r² sin θ) from the sector area.',
    definitions: [
      { term: 'Sector of a Circle', meaning: 'Region bounded by two radii and the intercepted arc of the circle.' },
      { term: 'Circular Segment', meaning: 'Region enclosed between a chord of a circle and its corresponding arc.' },
    ],
    formulas: [
      { label: 'Arc Length', expression: 's = r θ', note: 'θ strictly in radians' },
      { label: 'Area of Sector', expression: 'A = ½ r² θ = ½ r s' },
      { label: 'Sector Perimeter', expression: 'P = 2r + s = r(2 + θ)' },
    ],
    applications: [
      'Measuring distance swept by an oscillating pendulum bob.',
      'Calculating wire fencing needed for curved garden beds and running tracks.',
    ],
    examples: [
      {
        title: 'Oscillating Pendulum Path (Ex. 5)',
        problem: 'A pendulum of length 21 cm oscillates through 36°. Find the length of its path (use π = 22/7).',
        steps: [
          'Convert angle: θ = 36 × π/180 = π/5 rad.',
          'Arc length s = rθ = 21 × (π/5) = (21/5) × (22/7).',
          's = 66/5 = 13.2 cm.',
        ],
        answer: '13.2 cm',
      },
    ],
    keyPoints: [
      'For arcs of equal length in two circles, r₁θ₁ = r₂θ₂ (radii inversely proportional to angles).',
      'If sector perimeter equals half circumference (πr), then 2 + θ = π → θ = (π − 2)ᶜ.',
      'If two angles have ratio a:b inside the same circle, their sector areas also have ratio a:b.',
    ],
    diagramKey: 'directed-angle-sector',
    diagramCaption: 'Adjust central angle θ in radians to see arc length s = rθ and sector area A = ½r²θ.',
  },

  // CH 2: Trigonometry - I (book pp. 14-34)
  {
    id: 'm1-2-c1',
    chapterId: 'm1-2',
    subjectId: 'maths1',
    order: 1,
    title: 'Unit Circle, ASTC Signs, Domain/Range & Polar Coordinates',
    difficulty: 'Medium',
    published: true,
    simpleExplanation:
      'On a unit circle (r = 1), every angle θ lands at point P(cos θ, sin θ). Signs follow the ASTC rule across quadrants I–IV. Fundamental identities link all six trig functions, and polar coordinates locate any point using distance r and angle θ.',
    detailedExplanation:
      'For a point P(x, y) at distance r = √(x² + y²) on the terminal arm of angle θ: cos θ = x/r, sin θ = y/r, tan θ = y/x (x ≠ 0), and reciprocals sec θ, cosec θ, cot θ. Signs follow ASTC: Q-I (All +), Q-II (sin/cosec +), Q-III (tan/cot +), Q-IV (cos/sec +). Negative angle rules: sin(−θ) = −sin θ, cos(−θ) = cos θ, tan(−θ) = −tan θ. Fundamental identities: sin²θ + cos²θ = 1, 1 + tan²θ = sec²θ, 1 + cot²θ = cosec²θ. Period of sin, cos, sec, cosec is 2π; period of tan and cot is π. Range of sin θ and cos θ is [−1, 1]; range of sec θ and cosec θ is R − (−1, 1). Polar coordinates P(r, θ) relate to Cartesian via x = r cos θ, y = r sin θ.',
    definitions: [
      { term: 'Periodic Function', meaning: 'A function f satisfying f(x + p) = f(x) for a smallest positive fundamental period p.' },
      { term: 'Polar Coordinates (r, θ)', meaning: 'Ordered pair giving radial distance r from the pole and directed angle θ from the polar axis.' },
    ],
    formulas: [
      { label: 'Fundamental Identities', expression: 'sin²θ+cos²θ=1 · 1+tan²θ=sec²θ · 1+cot²θ=cosec²θ' },
      { label: 'Periods', expression: 'sin/cos/sec/cosec: 2π  ·  tan/cot: π' },
      { label: 'Polar ↔ Cartesian', expression: 'x = r cos θ,  y = r sin θ  ·  r = √(x²+y²),  tan θ = y/x' },
    ],
    applications: [
      'Signal waves, AC voltage oscillations, and radar polar plots.',
      'Eliminating parameter θ to trace circles (x²+y²=r²) and ellipses (x²/a²+y²/b²=1).',
    ],
    examples: [
      {
        title: 'Polar Coordinates from Cartesian (Ex. p. 30)',
        problem: 'Find the polar coordinates of P(3, 3).',
        steps: [
          'Radius r = √(3² + 3²) = √18 = 3√2.',
          'Since P is in Quadrant I, tan θ = 3/3 = 1 → θ = 45° (π/4).',
        ],
        answer: '(3√2, 45°)',
      },
    ],
    keyPoints: [
      'sin θ and cos θ never exceed 1 in magnitude (−1 ≤ sin θ, cos θ ≤ 1).',
      'sec θ − tan θ = 1 / (sec θ + tan θ) and cosec θ − cot θ = 1 / (cosec θ + cot θ).',
      'cos 4° > 0 while cos 4ᶜ < 0 (since 4 rad ≈ 229°, Quadrant III).',
    ],
    diagramKey: 'unit-circle',
    diagramCaption: 'Slide θ across all four quadrants to verify ASTC signs and (cos θ, sin θ) coordinates.',
  },

  // CH 3: Trigonometry - II (book pp. 35-58)
  {
    id: 'm1-3-c1',
    chapterId: 'm1-3',
    subjectId: 'maths1',
    order: 1,
    title: 'Compound, Allied, Multiple Angles & Factorization',
    difficulty: 'Hard',
    published: true,
    simpleExplanation:
      'Trigonometry II lets you break big angles into sums or doubles—like finding cos 15° from cos(45° − 30°)—and convert sums of sines/cosines into products using factorization formulas.',
    detailedExplanation:
      'Compound angle formulas: cos(A ± B) = cos A cos B ∓ sin A sin B; sin(A ± B) = sin A cos B ± cos A sin B; tan(A ± B) = (tan A ± tan B)/(1 ∓ tan A tan B). Allied angles are integer multiples of π/2 ± θ (e.g., sin(π − θ) = sin θ, cos(π − θ) = −cos θ, sin(π/2 + θ) = cos θ). Double angles: sin 2θ = 2 sin θ cos θ = 2t/(1+t²), cos 2θ = cos²θ − sin²θ = 2cos²θ − 1 = 1 − 2sin²θ = (1−t²)/(1+t²), tan 2θ = 2tan θ/(1−tan²θ). Triple angles: sin 3θ = 3sin θ − 4sin³θ, cos 3θ = 4cos³θ − 3cos θ, tan 3θ = (3tan θ − tan³θ)/(1 − 3tan²θ). Factorization: sin C + sin D = 2 sin[(C+D)/2] cos[(C−D)/2]; cos C + cos D = 2 cos[(C+D)/2] cos[(C−D)/2]; cos C − cos D = 2 sin[(C+D)/2] sin[(D−C)/2]. In any ΔABC (A+B+C = π): tan A + tan B + tan C = tan A tan B tan C.',
    definitions: [
      { term: 'Compound Angle', meaning: 'An angle expressed as the algebraic sum or difference of two or more angles (A ± B).' },
      { term: 'Allied Angles', meaning: 'Two angles whose sum or difference is zero or an integral multiple of π/2.' },
    ],
    formulas: [
      { label: 'Double Angle', expression: 'sin 2θ = 2sinθ cosθ · cos 2θ = 2cos²θ − 1 = 1 − 2sin²θ' },
      { label: 'Triple Angle', expression: 'sin 3θ = 3sinθ − 4sin³θ · cos 3θ = 4cos³θ − 3cosθ' },
      { label: 'Useful Values', expression: 'sin 18° = (√5−1)/4 · cos 15° = (√3+1)/(2√2) · tan 22.5° = √2−1' },
    ],
    applications: [
      'Audio beat frequencies via sum-to-product factorization formulas.',
      'Solving projectile maximum range using sin 2θ = 2 sin θ cos θ.',
    ],
    examples: [
      {
        title: 'Exact Value of cos 15° (Ex. 1, p. 37)',
        problem: 'Evaluate cos 15° without a calculator.',
        steps: [
          'Write cos 15° = cos(45° − 30°) = cos 45° cos 30° + sin 45° sin 30°.',
          '= (1/√2)(√3/2) + (1/√2)(1/2).',
          '= (√3 + 1) / (2√2).',
        ],
        answer: '(√3 + 1) / (2√2)',
      },
    ],
    keyPoints: [
      'Half-angle identities: 1 + cos 2θ = 2cos²θ and 1 − cos 2θ = 2sin²θ.',
      'cos A cos(60° − A) cos(60° + A) = ¼ cos 3A.',
      'For acute-angled ΔABC, cot A cot B cot C > 0.',
    ],
    diagramKey: 'trig-identities-wave',
    diagramCaption: 'Compare sine and cosine waveforms across quadrants to visualize phase shift and period.',
  },

  // CH 4: Determinants and Matrices (book pp. 59-102)
  {
    id: 'm1-4-c1',
    chapterId: 'm1-4',
    subjectId: 'maths1',
    order: 1,
    title: 'Order-3 Determinants, Properties & Cramer’s Rule',
    difficulty: 'Medium',
    published: true,
    simpleExplanation:
      'A determinant turns a square grid of numbers into a single value. Its 7 properties let you simplify huge determinants fast. Cramer’s rule solves 3 linear equations in 3 unknowns and checks triangle area and collinearity.',
    detailedExplanation:
      'For any element a_ij, the minor M_ij is the determinant left after deleting row i and column j, and its cofactor is C_ij = (−1)^(i+j) M_ij. Expanding along Row 1: D = a₁₁C₁₁ + a₁₂C₁₂ + a₁₃C₁₃. Key properties: (1) Transpose leaves D unchanged; (2) Swapping two rows/columns flips the sign; (3) Two identical or proportional rows/columns give D = 0; (4) Scaling a row by k scales D by k; (5) Sum in a row splits into sum of two determinants; (6) R_i → R_i + kR_j leaves D unchanged; (7) For triangular determinants, D equals product of main diagonal elements. Cramer’s rule solves a₁x+b₁y+c₁z=d₁ via x = Dx/D, y = Dy/D, z = Dz/D (for D ≠ 0). Area of triangle with vertices (x₁,y₁), (x₂,y₂), (x₃,y₃) is ½ |det([xᵢ, yᵢ, 1])|; zero area proves collinearity.',
    definitions: [
      { term: 'Minor (M_ij)', meaning: 'Determinant obtained by omitting the ith row and jth column containing a_ij.' },
      { term: 'Cofactor (C_ij)', meaning: 'Signed minor given by C_ij = (−1)^(i+j) M_ij.' },
    ],
    formulas: [
      { label: 'Cramer’s Rule', expression: 'x = Dx/D,  y = Dy/D,  z = Dz/D  (D ≠ 0)' },
      { label: 'Area of Triangle', expression: 'A = ½ | det([x₁ y₁ 1; x₂ y₂ 1; x₃ y₃ 1]) |' },
      { label: 'Consistency Condition', expression: 'det([a₁ b₁ c₁; a₂ b₂ c₂; a₃ b₃ c₃]) = 0  (necessary)' },
    ],
    applications: [
      'Solving electrical mesh-current systems and cost word problems.',
      'Testing whether three GPS coordinates lie on a single straight line.',
    ],
    examples: [
      {
        title: 'Area of Triangle (Ex. 1, p. 73)',
        problem: 'Find the area of ΔABC with vertices A(−2, −3), B(3, 2), and C(−1, −8).',
        steps: [
          'Expand det([−2 −3 1; 3 2 1; −1 −8 1]) = −2(2+8) + 3(3+1) + 1(−24+2).',
          '= −20 + 12 − 22 = −30.',
          'Take absolute value and halve: ½ |−30| = 15 sq. units.',
        ],
        answer: '15 sq. units',
      },
    ],
    keyPoints: [
      'A determinant is a NUMBER associated with a square matrix—never write it as a matrix.',
      'Area is always positive, so keep ± signs when solving for an unknown vertex coordinate.',
      'Three equations with zero determinant are consistent only if they share a common solution (not parallel lines).',
    ],
    diagramKey: 'determinant-matrix',
    diagramCaption: 'Visualize the 2×2 determinant as the signed area of the parallelogram spanned by columns.',
  },
  {
    id: 'm1-4-c2',
    chapterId: 'm1-4',
    subjectId: 'maths1',
    order: 2,
    title: 'Types of Matrices, Algebra & Transpose',
    difficulty: 'Medium',
    published: true,
    simpleExplanation:
      'A matrix is a rectangular array of m rows and n columns. You can add same-sized matrices, multiply conformable matrices (AB ≠ BA in general!), and split any square matrix into a symmetric plus a skew-symmetric part.',
    detailedExplanation:
      'Types include row (1×n), column (m×1), zero/null (O), square (n×n), diagonal, scalar, identity (Iₙ), upper/lower triangular, singular (|A| = 0), and non-singular (|A| ≠ 0). Addition A + B is commutative and associative for equal orders. Matrix product AB exists only when columns of A equal rows of B; in general AB ≠ BA, and AB = O does not force A = O or B = O. Transpose Aᵀ swaps rows and columns: (Aᵀ)ᵀ = A, (kA)ᵀ = kAᵀ, (A ± B)ᵀ = Aᵀ ± Bᵀ, and reversal law (AB)ᵀ = BᵀAᵀ. A matrix is symmetric if Aᵀ = A, skew-symmetric if Aᵀ = −A (all diagonal elements are 0). Every square matrix decomposes uniquely as A = ½(A + Aᵀ) + ½(A − Aᵀ).',
    definitions: [
      { term: 'Singular Matrix', meaning: 'A square matrix whose determinant equals zero (|A| = 0).' },
      { term: 'Skew-Symmetric Matrix', meaning: 'A square matrix satisfying Aᵀ = −A, forcing all main diagonal elements to be zero.' },
    ],
    formulas: [
      { label: 'Transpose Reversal Law', expression: '(AB)ᵀ = Bᵀ Aᵀ' },
      { label: 'Unique Decomposition', expression: 'A = ½(A + Aᵀ) + ½(A − Aᵀ)' },
      { label: 'Determinant Product', expression: '|AB| = |A| · |B|  and  |Aⁿ| = |A|ⁿ' },
    ],
    applications: [
      'Retail sales tracking, 3D computer graphics transforms, and coding matrices.',
    ],
    examples: [
      {
        title: 'Parameter for Singular Matrix (Ex. 4B-1)',
        problem: 'Find λ such that A − λI is singular for A = [[1, 3], [2, 2]].',
        steps: [
          'A − λI = [[1−λ, 3], [2, 2−λ]].',
          'Set det = 0: (1−λ)(2−λ) − 6 = 0.',
          'Simplify: λ² − 3λ − 4 = 0 → (λ − 4)(λ + 1) = 0.',
        ],
        answer: 'λ² − 3λ − 4 = 0  (λ = 4 or −1)',
      },
    ],
    keyPoints: [
      'Matrix multiplication is NOT commutative (AB ≠ BA) in general.',
      'Reversal rule: (AB)ᵀ = BᵀAᵀ, NOT AᵀBᵀ.',
      'Every diagonal element of a real skew-symmetric matrix is strictly zero.',
    ],
    diagramKey: 'determinant-matrix',
    diagramCaption: 'Inspect row/column scaling and determinant value via the geometric parallelogram area.',
  },

  // CH 5: Straight Line (book pp. 103-126)
  {
    id: 'm1-5-c1',
    chapterId: 'm1-5',
    subjectId: 'maths1',
    order: 1,
    title: 'Locus, Slope, Forms of a Line & Distance Formulas',
    difficulty: 'Medium',
    published: true,
    simpleExplanation:
      'A locus is the path traced by a moving point following a rule. A straight line has constant slope m = tan θ, six standard equation forms, and neat perpendicular distance formulas from the origin, a point, or a parallel line.',
    detailedExplanation:
      'If the origin shifts to O′(h, k) keeping axes parallel, old coordinates (x, y) and new coordinates (x′, y′) obey x = x′ + h, y = y′ + k. Line inclination θ satisfies 0° ≤ θ < 180°, slope m = tan θ = (y₂ − y₁)/(x₂ − x₁). Lines are parallel iff m₁ = m₂, perpendicular iff m₁m₂ = −1, and meet at acute angle tan θ = |(m₁ − m₂)/(1 + m₁m₂)|. Forms: Point-slope (y−y₁) = m(x−x₁); Slope-intercept y = mx + c; Two-point (x−x₁)/(x₂−x₁) = (y−y₁)/(y₂−y₁); Double-intercept x/a + y/b = 1; Normal x cos α + y sin α = p (p > 0); General ax + by + c = 0 (slope −a/b). Distance from point (x₁, y₁) to ax+by+c=0 is |ax₁+by₁+c|/√(a²+b²). Distance between parallel lines ax+by+c₁=0 and ax+by+c₂=0 is |c₁−c₂|/√(a²+b²). Family of lines through intersection of u=0 and v=0 is u + kv = 0.',
    definitions: [
      { term: 'Locus', meaning: 'Set of all points in a plane satisfying a given geometrical condition.' },
      { term: 'Inclination (θ)', meaning: 'Smallest anticlockwise angle made by a line with the positive X-axis (0° ≤ θ < 180°).' },
    ],
    formulas: [
      { label: 'Angle Between Lines', expression: 'tan θ = | (m₁ − m₂) / (1 + m₁m₂) |' },
      { label: 'Point–Line Distance', expression: 'p = |ax₁ + by₁ + c| / √(a² + b²)' },
      { label: 'Parallel Lines Gap', expression: 'p = |c₁ − c₂| / √(a² + b²)' },
    ],
    applications: [
      'Shortest path distances in architecture, road layouts, and computer collision checks.',
      'Shifting coordinate origins to simplify equations of circles and conics.',
    ],
    examples: [
      {
        title: 'Distance Between Parallel Lines (Ex. 3, p. 120)',
        problem: 'Find the distance between 6x + 8y + 21 = 0 and 3x + 4y + 7 = 0.',
        steps: [
          'Match x and y coefficients: multiply second line by 2 → 6x + 8y + 14 = 0.',
          'Apply formula: p = |21 − 14| / √(6² + 8²).',
          'p = 7 / 10 = 0.7 units.',
        ],
        answer: '7/10 units',
      },
    ],
    keyPoints: [
      'Always equalize coefficients of x and y before using |c₁ − c₂| / √(a² + b²).',
      'Perpendicular bisector of AB is the locus where PA = PB.',
      'For shift of origin to (h, k), substitute x = X + h and y = Y + k.',
    ],
    diagramKey: 'straight-line',
    diagramCaption: 'Interactive Line Plotter: adjust slope m and y-intercept c to inspect angle θ and intercepts.',
  },

  // CH 6: Circle (book pp. 127-139)
  {
    id: 'm1-6-c1',
    chapterId: 'm1-6',
    subjectId: 'maths1',
    order: 1,
    title: 'Equation Forms, Tangents & Director Circle',
    difficulty: 'Medium',
    published: true,
    simpleExplanation:
      'A circle keeps every point at equal distance r from centre (h, k). Its general equation identifies centre (−g, −f) and radius √(g²+f²−c). A line touches the circle iff its perpendicular distance from the centre equals the radius.',
    detailedExplanation:
      'Standard form (origin centre): x² + y² = r². Centre-radius form: (x − h)² + (y − k)² = r². Diameter form with endpoints (x₁,y₁) and (x₂,y₂): (x−x₁)(x−x₂) + (y−y₁)(y−y₂) = 0. General form: x² + y² + 2gx + 2fy + c = 0 (coeff of x² = coeff of y², no xy term), centre (−g, −f), radius r = √(g² + f² − c) (real if >0, point if =0, imaginary if <0). Parametric form: x = h + r cos θ, y = k + r sin θ. Tangent at point (x₁, y₁) on x² + y² = r² is xx₁ + yy₁ = r². Line y = mx + c touches x² + y² = r² iff c² = r²(1 + m²), with contact point (−r²m/c, r²/c). Locus of intersection of perpendicular tangents is the director circle x² + y² = 2r².',
    definitions: [
      { term: 'Director Circle', meaning: 'Locus of points from which two mutually perpendicular tangents can be drawn to a circle (x²+y²=2r²).' },
      { term: 'Concyclic Points', meaning: 'Four or more points lying on the circumference of the same circle.' },
    ],
    formulas: [
      { label: 'General Circle', expression: 'x² + y² + 2gx + 2fy + c = 0  ·  C(−g, −f), r = √(g²+f²−c)' },
      { label: 'Tangent Condition', expression: 'c² = r²(m² + 1)  ·  y = mx ± r√(1 + m²)' },
      { label: 'Director Circle', expression: 'x² + y² = 2r²' },
    ],
    applications: [
      'Gears, circular roundabouts, satellite footprints, and radar sweep ranges.',
    ],
    examples: [
      {
        title: 'Tangents Parallel to a Line (Misc Ex 6-4)',
        problem: 'Find tangents to x² + y² = 4 parallel to x + 2y + 3 = 0.',
        steps: [
          'Slope m = −1/2 and radius r = 2.',
          'Tangency condition: y = mx ± r√(1 + m²) = −½x ± 2√(1 + 1/4).',
          'Multiply by 2: 2y = −x ± 2√5 → x + 2y = ±2√5.',
        ],
        answer: 'x + 2y = ±2√5',
      },
    ],
    keyPoints: [
      'If two parallel lines are tangents to a circle, distance between them equals the diameter (2r).',
      'Four points are concyclic if the 4th satisfies the circle found through the first three.',
      'To write tangent equation at (x₁, y₁), replace x²→xx₁, y²→yy₁, 2x→x+x₁, 2y→y+y₁.',
    ],
    diagramKey: 'circle-tangents',
    diagramCaption: 'Explore a circle, perpendicular radius at tangency, and tangent line equation.',
  },

  // CH 7: Conic Sections (book pp. 140-178)
  {
    id: 'm1-7-c1',
    chapterId: 'm1-7',
    subjectId: 'maths1',
    order: 1,
    title: 'Parabola, Ellipse & Hyperbola Standard Equations',
    difficulty: 'Hard',
    published: true,
    simpleExplanation:
      'Every conic section is sliced from a double cone and defined by one ratio: eccentricity e = SP / PM. Parabola has e = 1, Ellipse has 0 < e < 1, and Hyperbola has e > 1.',
    detailedExplanation:
      'Focus-directrix property: SP = e · PM. (1) Parabola (e = 1): y² = 4ax has vertex (0,0), focus (a,0), directrix x + a = 0, latus rectum 4a, parametric (at², 2at), focal distance x₁ + a. (2) Ellipse (0 < e < 1): x²/a² + y²/b² = 1 (a > b) with b² = a²(1 − e²), foci (±ae, 0), directrices x = ±a/e, latus rectum 2b²/a, parametric (a cos θ, b sin θ), sum of focal distances SP + S′P = 2a. (3) Hyperbola (e > 1): x²/a² − y²/b² = 1 with b² = a²(e² − 1), foci (±ae, 0), directrices x = ±a/e, latus rectum 2b²/a, parametric (a sec θ, b tan θ), difference |SP − S′P| = 2a. For rectangular hyperbola (a = b), eccentricity e = √2.',
    definitions: [
      { term: 'Eccentricity (e)', meaning: 'Constant ratio of distance from focus SP to perpendicular distance from directrix PM.' },
      { term: 'Latus Rectum', meaning: 'Focal chord perpendicular to the axis of symmetry of a conic section.' },
    ],
    formulas: [
      { label: 'Parabola (e = 1)', expression: 'y² = 4ax  ·  Focus (a, 0)  ·  LR = 4a' },
      { label: 'Ellipse (0 < e < 1)', expression: 'x²/a² + y²/b² = 1  ·  b² = a²(1 − e²)  ·  LR = 2b²/a' },
      { label: 'Hyperbola (e > 1)', expression: 'x²/a² − y²/b² = 1  ·  b² = a²(e² − 1)  ·  LR = 2b²/a' },
    ],
    applications: [
      'Parabolic headlights and satellite dishes focusing parallel rays.',
      'Elliptical planetary orbits and hyperbolic navigation (LORAN) towers.',
    ],
    examples: [
      {
        title: 'Standard Ellipse Parameters (Ex. 1, p. 155)',
        problem: 'Find eccentricity, foci, and latus rectum of x²/16 + y²/9 = 1.',
        steps: [
          'a² = 16 (a = 4), b² = 9 (b = 3).',
          'b² = a²(1 − e²) → 9 = 16(1 − e²) → e = √7/4.',
          'Foci (±ae, 0) = (±√7, 0); LR = 2b²/a = 18/4 = 9/2.',
        ],
        answer: 'e = √7/4, foci (±√7, 0), LR = 9/2',
      },
    ],
    keyPoints: [
      'Parabola: e = 1; Ellipse: 0 < e < 1; Hyperbola: e > 1; Rectangular hyperbola: e = √2.',
      'Ellipse sum of focal distances = 2a; Hyperbola difference = 2a.',
      'Distance between directrices of ellipse or hyperbola is 2a/e.',
    ],
    diagramKey: 'conic-sections',
    diagramCaption: 'Drag eccentricity e from 0.2 to 2.0 to morph between Ellipse, Parabola, and Hyperbola live.',
  },
  {
    id: 'm1-7-c2',
    chapterId: 'm1-7',
    subjectId: 'maths1',
    order: 2,
    title: 'Tangents, Condition of Tangency & Director Circles',
    difficulty: 'Hard',
    published: true,
    simpleExplanation:
      'One clean table rules every tangent question in Chapter 7: compare y = mx + c against the tangency condition (c = a/m for parabola, c² = a²m² + b² for ellipse, c² = a²m² − b² for hyperbola).',
    detailedExplanation:
      'Tangents at (x₁, y₁): Parabola yy₁ = 2a(x + x₁); Ellipse xx₁/a² + yy₁/b² = 1; Hyperbola xx₁/a² − yy₁/b² = 1. Slope tangency conditions for y = mx + c: Parabola c = a/m, contact (a/m², 2a/m); Ellipse c² = a²m² + b², contact (−a²m/c, b²/c); Hyperbola c² = a²m² − b², contact (−a²m/c, −b²/c). Locus of intersection of perpendicular tangents (director circle/line): Parabola → directrix x = −a; Ellipse → x² + y² = a² + b²; Hyperbola → x² + y² = a² − b² (a > b). Auxiliary circle for both ellipse and hyperbola is x² + y² = a².',
    definitions: [
      { term: 'Auxiliary Circle', meaning: 'Circle drawn with the major axis (ellipse) or transverse axis (hyperbola) as diameter: x² + y² = a².' },
      { term: 'Asymptote', meaning: 'Straight line x/a = ±y/b that a hyperbola approaches closer and closer without touching.' },
    ],
    formulas: [
      { label: 'Tangency Conditions', expression: 'P: c = a/m  ·  E: c² = a²m² + b²  ·  H: c² = a²m² − b²' },
      { label: 'Director Circles', expression: 'P: x = −a  ·  E: x²+y² = a²+b²  ·  H: x²+y² = a²−b²' },
      { label: 'Auxiliary Circle', expression: 'x² + y² = a²  (for Ellipse & Hyperbola)' },
    ],
    applications: [
      'Designing reflective optical telescopes using tangent reflection properties.',
    ],
    examples: [
      {
        title: 'Tangency Check on Ellipse (Ex. 2, p. 162)',
        problem: 'Verify that 2x + 3y = 12 touches 4x² + 9y² = 72.',
        steps: [
          'Standard form: x²/18 + y²/8 = 1 → a² = 18, b² = 8.',
          'Line form: y = −(2/3)x + 4 → m = −2/3, c = 4.',
          'Check c² = 16 and a²m² + b² = 18(4/9) + 8 = 8 + 8 = 16. Match!',
        ],
        answer: 'Line is tangent (c² = a²m² + b² = 16)',
      },
    ],
    keyPoints: [
      'Perpendicular tangents to a parabola ALWAYS meet on its directrix x = −a.',
      'For ellipse 3x² + 5y² = 15 (a²=5, b²=3), director circle is x² + y² = 8.',
      'For circle x² + y² = r², director circle is x² + y² = 2r².',
    ],
    diagramKey: 'conic-sections',
    diagramCaption: 'Observe focus, directrix, and conic curvature as eccentricity e changes.',
  },

  // CH 8: Measures of Dispersion (book pp. 179-192)
  {
    id: 'm1-8-c1',
    chapterId: 'm1-8',
    subjectId: 'maths1',
    order: 1,
    title: 'Range, Variance, Standard Deviation & C.V.',
    difficulty: 'Medium',
    published: true,
    simpleExplanation:
      'Averages hide consistency—two batsmen can both average 50 runs while one swings wildly. Range (L − S), Variance (σ²), and Standard Deviation (σ) measure spread, while Coefficient of Variation (C.V.) compares consistency fairly across different units.',
    detailedExplanation:
      'Range = L − S (largest minus smallest observation). Variance Var(X) = σ² = (Σ(x_i − x̄)²)/n = (Σx_i²)/n − x̄². Standard Deviation σ = √Var(X). For frequency distributions, replace n by N = Σf_i and include f_i weights. Change of origin & scale: shifting every value by constant A does NOT change σ (σ_d = σ_x); dividing by class width h (u = (x−A)/h) scales σ_x = h·σ_u and σ_x² = h²·σ_u². Combined SD for two groups: σ_c = √[(n₁(σ₁²+d₁²) + n₂(σ₂²+d₂²))/(n₁+n₂)] where d_k = x̄_k − x̄_c. Coefficient of Variation: C.V. = 100 × (σ / x̄). Smaller C.V. means more consistent/homogeneous data.',
    definitions: [
      { term: 'Variance (σ²)', meaning: 'Arithmetic mean of the squares of deviations of observations from their arithmetic mean.' },
      { term: 'Standard Deviation (σ)', meaning: 'Positive square root of variance, expressed in the same units as the data.' },
      { term: 'Coefficient of Variation', meaning: 'Unitless percentage C.V. = 100 × (σ / x̄) used to compare variability between two series.' },
    ],
    formulas: [
      { label: 'Variance', expression: 'σ² = (Σxᵢ² / n) − x̄²  ·  σ = √Var(X)' },
      { label: 'Step-Deviation Scaling', expression: 'σ_x = h · σ_u  ·  σ_x² = h² · σ_u²' },
      { label: 'Coefficient of Variation', expression: 'C.V. = 100 × (σ / x̄) %' },
    ],
    applications: [
      'Comparing consistency of stock prices, cricket batsmen, and factory machine tolerances.',
    ],
    examples: [
      {
        title: 'Variance & SD of Raw Data (Ex. 1, p. 182)',
        problem: 'Find variance and SD of 9, 12, 15, 18, 21, 24, 27.',
        steps: [
          'Mean x̄ = 126 / 7 = 18.',
          'Squared deviations: 81 + 36 + 9 + 0 + 9 + 36 + 81 = 252.',
          'Var(X) = 252 / 7 = 36 → S.D. σ = √36 = 6.',
        ],
        answer: 'σ² = 36,  σ = 6',
      },
    ],
    keyPoints: [
      'If all observations are equal, S.D. = 0 and Variance = 0.',
      'Adding or subtracting the same number from every value leaves σ and σ² completely unchanged.',
      'SD of first n natural numbers is √[(n² − 1) / 12].',
    ],
    diagramKey: 'dispersion-curve',
    diagramCaption: 'Compare narrow vs wide frequency distributions to see how standard deviation measures spread.',
  },

  // CH 9: Probability (book pp. 193-215)
  {
    id: 'm1-9-c1',
    chapterId: 'm1-9',
    subjectId: 'maths1',
    order: 1,
    title: 'Addition, Conditional, Bayes’ Theorem & Odds',
    difficulty: 'Hard',
    published: true,
    simpleExplanation:
      'Probability counts favourable outcomes over total equally likely outcomes: P(A) = n(A)/n(S). Conditional probability shrinks the sample space to what already happened, Bayes’ theorem reverses causes, and odds compare favourable vs unfavourable chances.',
    detailedExplanation:
      'Axioms: 0 ≤ P(A) ≤ 1, P(S) = 1, P(A′) = 1 − P(A). Addition theorem: P(A∪B) = P(A) + P(B) − P(A∩B); for mutually exclusive events P(A∩B) = 0. Conditional probability: P(A/B) = P(A∩B)/P(B) (P(B) ≠ 0). Multiplication theorem: P(A∩B) = P(A)·P(B/A). Events A and B are independent iff P(A∩B) = P(A)·P(B) (which implies A & B′ and A′ & B′ are also independent). Bayes’ theorem for mutually exclusive & exhaustive events E₁…Eₙ: P(Eᵢ/A) = [P(Eᵢ)·P(A/Eᵢ)] / Σ[P(E_k)·P(A/E_k)]. Odds in favour of A = P(A):P(A′) = m:(n−m); odds against A = P(A′):P(A) = (n−m):m.',
    definitions: [
      { term: 'Mutually Exclusive Events', meaning: 'Two events with no common outcomes (A ∩ B = ∅).' },
      { term: 'Independent Events', meaning: 'Events where the occurrence of one does not alter the probability of the other.' },
      { term: 'Bayes’ Theorem', meaning: 'Rule to calculate posterior probability P(Eᵢ/A) from prior probabilities and likelihoods.' },
    ],
    formulas: [
      { label: 'Addition & Conditional', expression: 'P(A∪B) = P(A)+P(B)−P(A∩B) · P(A/B) = P(A∩B)/P(B)' },
      { label: 'Bayes’ Theorem', expression: 'P(Eᵢ/A) = [P(Eᵢ)P(A/Eᵢ)] / Σ[P(E_k)P(A/E_k)]' },
      { label: 'Odds Ratio', expression: 'In favour: P(A):P(A′)  ·  Against: P(A′):P(A)' },
    ],
    applications: [
      'Medical diagnostic testing (false positives vs true sufferers).',
      'Quality control across multiple factory production machines.',
    ],
    examples: [
      {
        title: 'Two Aces Without Replacement (Ex. 1, p. 203)',
        problem: 'Two cards are drawn one after another without replacement from 52 cards. Find P(both Aces).',
        steps: [
          'First card Ace: P(A) = 4/52 = 1/13.',
          'Given first was Ace, 51 cards remain with 3 Aces: P(B/A) = 3/51 = 1/17.',
          'P(A ∩ B) = (1/13) × (1/17) = 1/221.',
        ],
        answer: '1/221',
      },
    ],
    keyPoints: [
      'Odds in favour m : k gives probability P(A) = m / (m + k).',
      'For a fair leap year, P(53 Sundays) = 2/7; for a non-leap year, 1/7.',
      'P(at least one occurs) = 1 − P(none occur).',
    ],
    diagramKey: 'probability-bayes',
    diagramCaption: 'Trace conditional branch probabilities through a two-stage Bayes probability tree.',
  },
];

export const MATHS1_FULL_QUESTIONS: Question[] = [
  // Ch 1 c1 (Misc Ex-1 Ans: 1-B, 2-B, 5-D, 7-B, 9-A)
  { id: 'qm1-1-1', conceptId: 'm1-1-c1', chapterId: 'm1-1', subjectId: 'maths1', difficulty: 'Easy', published: true,
    prompt: '(22π/15)ᶜ is equal to:', options: ['246°', '264°', '224°', '426°'], correctIndex: 1,
    explanation: '(22π/15) × (180/π) = 22 × 12 = 264°.' },
  { id: 'qm1-1-2', conceptId: 'm1-1-c1', chapterId: 'm1-1', subjectId: 'maths1', difficulty: 'Easy', published: true,
    prompt: '156° expressed in radians is:', options: ['(17π/15)ᶜ', '(13π/15)ᶜ', '(11π/15)ᶜ', '(7π/15)ᶜ'], correctIndex: 1,
    explanation: '156 × (π/180) = 13π/15 radians.' },
  { id: 'qm1-1-3', conceptId: 'm1-1-c1', chapterId: 'm1-1', subjectId: 'maths1', difficulty: 'Medium', published: true,
    prompt: 'If the angles of a triangle are in the ratio 1:2:3, the smallest angle in radians is:', options: ['π/3', 'π/6', 'π/2', 'π/9'], correctIndex: 1,
    explanation: 'Angles are 30°, 60°, 90°. Smallest = 30° = π/6 rad.' },
  { id: 'qm1-1-4', conceptId: 'm1-1-c1', chapterId: 'm1-1', subjectId: 'maths1', difficulty: 'Medium', published: true,
    prompt: 'Angle between hands of a clock when it shows 9:45 is:', options: ['7.5°', '12.5°', '17.5°', '22.5°'], correctIndex: 3,
    explanation: 'Minute hand at 9 (270°). Hour hand moved past 9 by 45 × ½° = 22.5°.' },
  { id: 'qm1-1-5', conceptId: 'm1-1-c1', chapterId: 'm1-1', subjectId: 'maths1', difficulty: 'Hard', published: true,
    prompt: 'Find the angle between hour hand and minute hand at twenty minutes past two (2:20):', options: ['50°', '60°', '54°', '65°'], correctIndex: 0,
    explanation: 'Minute hand at 120°; hour hand at 60° + 20(½°) = 70°. Difference = 120° − 70° = 50°.' },

  // Ch 1 c2 (Misc Ex-1 Ans: 3-A, 4-D, 6-C, 8-B, 10-C)
  { id: 'qm1-2-1', conceptId: 'm1-1-c2', chapterId: 'm1-1', subjectId: 'maths1', difficulty: 'Easy', published: true,
    prompt: 'A horse tied to a post moves 88 m along a circular arc subtending 72° at the centre. Rope length is:', options: ['70 m', '55 m', '40 m', '35 m'], correctIndex: 0,
    explanation: '72° = 2π/5 rad. s = rθ → r = 88 / (2×22 / (7×5)) = 70 m.' },
  { id: 'qm1-2-2', conceptId: 'm1-1-c2', chapterId: 'm1-1', subjectId: 'maths1', difficulty: 'Easy', published: true,
    prompt: 'If a 14 cm pendulum oscillates through 12°, the length of its path is:', options: ['13π/14', '14π/13', '15π/14', '14π/15'], correctIndex: 3,
    explanation: '12° = π/15 rad → s = rθ = 14π/15 cm.' },
  { id: 'qm1-2-3', conceptId: 'm1-1-c2', chapterId: 'm1-1', subjectId: 'maths1', difficulty: 'Medium', published: true,
    prompt: '20 m of wire fences a circular sector of radius 5 m. Its area (in sq. m) is:', options: ['15', '20', '25', '30'], correctIndex: 2,
    explanation: 'Arc s = 20 − 2(5) = 10 m → Area = ½ r s = ½(5)(10) = 25 sq. m.' },
  { id: 'qm1-2-4', conceptId: 'm1-1-c2', chapterId: 'm1-1', subjectId: 'maths1', difficulty: 'Medium', published: true,
    prompt: 'A semicircle is divided into two sectors with central angles in the ratio 4:5. The ratio of their areas is:', options: ['5:1', '4:5', '5:4', '3:4'], correctIndex: 1,
    explanation: 'In the same circle, sector area is directly proportional to central angle → 4:5.' },
  { id: 'qm1-2-5', conceptId: 'm1-1-c2', chapterId: 'm1-1', subjectId: 'maths1', difficulty: 'Hard', published: true,
    prompt: 'A sector of a circle of area 9π sq. cm has central angle 60°. The perimeter of the sector is:', options: ['π', '3 + π', '6 + π', '6'], correctIndex: 2,
    explanation: 'πr² = 9π → r = 3. Arc s = 3(π/3) = π → Perimeter = 2r + s = 6 + π.' },

  // Ch 2 (Misc Ex-2 Ans: 1-B, 2-A, 4-B, 6-B, 10-B)
  { id: 'qm2-1', conceptId: 'm1-2-c1', chapterId: 'm1-2', subjectId: 'maths1', difficulty: 'Easy', published: true,
    prompt: 'The value of cos 1° · cos 2° · cos 3° · … · cos 179° is:', options: ['−1', '0', '1/√2', '1'], correctIndex: 1,
    explanation: 'The factor cos 90° = 0 appears in the product, making the entire product 0.' },
  { id: 'qm2-2', conceptId: 'm1-2-c1', chapterId: 'm1-2', subjectId: 'maths1', difficulty: 'Easy', published: true,
    prompt: 'The value of tan 1° · tan 2° · tan 3° · … · tan 89° is:', options: ['−1', '1', 'π/2', '2'], correctIndex: 1,
    explanation: 'Pairs like tan 1°·tan 89° = tan 1°·cot 1° = 1 cancel out, leaving tan 45° = 1.' },
  { id: 'qm2-3', conceptId: 'm1-2-c1', chapterId: 'm1-2', subjectId: 'maths1', difficulty: 'Medium', published: true,
    prompt: 'tan A / (1 + sec A) + (1 + sec A) / tan A is equal to:', options: ['2 cosec A', '2 sec A', '2 sin A', '2 cos A'], correctIndex: 0,
    explanation: 'Combining fractions gives [tan²A + 1 + 2secA + sec²A] / [tanA(1+secA)] = 2secA(1+secA)/[tanA(1+secA)] = 2 cosec A.' },
  { id: 'qm2-4', conceptId: 'm1-2-c1', chapterId: 'm1-2', subjectId: 'maths1', difficulty: 'Medium', published: true,
    prompt: 'If θ = 60°, then (1 + tan²θ) / (2 tan θ) equals:', options: ['√3 / 2', '2 / √3', '1 / √3', '√3'], correctIndex: 1,
    explanation: 'sec²60° / (2 tan 60°) = 4 / (2√3) = 2 / √3.' },
  { id: 'qm2-5', conceptId: 'm1-2-c1', chapterId: 'm1-2', subjectId: 'maths1', difficulty: 'Hard', published: true,
    prompt: 'If cosec θ + cot θ = 5/2, then the value of tan θ is:', options: ['14/25', '20/21', '21/20', '15/16'], correctIndex: 1,
    explanation: 'cosec θ − cot θ = 2/5. Subtracting gives 2 cot θ = 21/10 → cot θ = 21/20 → tan θ = 20/21.' },

  // Ch 3 (Misc Ex-3 Ans: 1-B, 4-C, 5-C, 9-A, 10-A)
  { id: 'qm3-1', conceptId: 'm1-3-c1', chapterId: 'm1-3', subjectId: 'maths1', difficulty: 'Easy', published: true,
    prompt: 'sin(n+1)A sin(n+2)A + cos(n+1)A cos(n+2)A equals:', options: ['sin A', 'cos A', '−cos A', 'sin 2A'], correctIndex: 1,
    explanation: 'Using cos(X − Y) = cos X cos Y + sin X sin Y, this simplifies to cos[(n+2)A − (n+1)A] = cos A.' },
  { id: 'qm3-2', conceptId: 'm1-3-c1', chapterId: 'm1-3', subjectId: 'maths1', difficulty: 'Easy', published: true,
    prompt: 'In ΔABC, if cot A · cot B · cot C > 0, then the triangle is:', options: ['Acute angled', 'Right angled', 'Obtuse angled', 'Isosceles right'], correctIndex: 0,
    explanation: 'For an acute triangle, all three cotangents are positive, so their product is positive.' },
  { id: 'qm3-3', conceptId: 'm1-3-c1', chapterId: 'm1-3', subjectId: 'maths1', difficulty: 'Medium', published: true,
    prompt: 'The value of cos θ / (1 + sin θ) is equal to:', options: ['tan(θ/2 − π/4)', 'tan(−π/4 − θ/2)', 'tan(π/4 − θ/2)', 'tan(π/4 + θ/2)'], correctIndex: 2,
    explanation: 'Write cos θ = cos²(θ/2)−sin²(θ/2) and 1+sin θ = (cos(θ/2)+sin(θ/2))² → (1−tan(θ/2))/(1+tan(θ/2)) = tan(π/4 − θ/2).' },
  { id: 'qm3-4', conceptId: 'm1-3-c1', chapterId: 'm1-3', subjectId: 'maths1', difficulty: 'Medium', published: true,
    prompt: 'cos A · cos(60° − A) · cos(60° + A) is equal to:', options: ['½ cos 3A', 'cos 3A', '¼ cos 3A', '4 cos 3A'], correctIndex: 2,
    explanation: 'Standard triple-angle identity: cos A cos(60°−A) cos(60°+A) = ¼ cos 3A.' },
  { id: 'qm3-5', conceptId: 'm1-3-c1', chapterId: 'm1-3', subjectId: 'maths1', difficulty: 'Hard', published: true,
    prompt: 'The numerical value of tan 20° · tan 80° · cot 50° is:', options: ['√3', '1/√3', '2√3', '1/(2√3)'], correctIndex: 0,
    explanation: 'cot 50° = tan 40°. tan 20° tan(60°−20°) tan(60°+20°) = tan(3×20°) = tan 60° = √3.' },

  // Ch 4 c1 (Misc Ex-4A Ans: 1-B, 7-C, 8-D, 9-D, 10-C)
  { id: 'qm4-1-1', conceptId: 'm1-4-c1', chapterId: 'm1-4', subjectId: 'maths1', difficulty: 'Easy', published: true,
    prompt: 'Which of the following statements is correct?', options: ['Determinant is a square matrix', 'Determinant is a number linked to any matrix', 'Determinant is a number linked to a square matrix', 'None of these'], correctIndex: 2,
    explanation: 'Only square matrices have an associated scalar determinant value.' },
  { id: 'qm4-1-2', conceptId: 'm1-4-c1', chapterId: 'm1-4', subjectId: 'maths1', difficulty: 'Easy', published: true,
    prompt: 'If A(0, 0), B(1, 3), and C(k, 0) form a triangle of area 3 sq. units, then k equals:', options: ['2', '−3', '3 or −3', '−2 or +2'], correctIndex: 3,
    explanation: '½ |k × 3| = 3 → |k| = 2 → k = ±2.' },
  { id: 'qm4-1-3', conceptId: 'm1-4-c1', chapterId: 'm1-4', subjectId: 'maths1', difficulty: 'Medium', published: true,
    prompt: 'Determinant |a, b, a+b; b, c, b+c; a+b, b+c, 0| = 0 if a, b, c are in:', options: ['A.P.', 'G.P.', 'H.P.', 'Equal only'], correctIndex: 1,
    explanation: 'Using C₃ → C₃ − (C₁ + C₂) and expanding yields (ac − b²)(−2b − a − c) = 0, so b² = ac (a, b, c are in G.P.).' },
  { id: 'qm4-1-4', conceptId: 'm1-4-c1', chapterId: 'm1-4', subjectId: 'maths1', difficulty: 'Medium', published: true,
    prompt: 'If x = −9 is a root of |x, 3, 7; 2, x, 2; 7, 6, x| = 0, the other two roots are:', options: ['2, −7', '−2, 7', '2, 7', '−2, −7'], correctIndex: 2,
    explanation: 'Expanding gives x³ − 67x + 126 = (x + 9)(x − 2)(x − 7) = 0, so the other two roots are 2 and 7.' },
  { id: 'qm4-1-5', conceptId: 'm1-4-c1', chapterId: 'm1-4', subjectId: 'maths1', difficulty: 'Hard', published: true,
    prompt: 'If |6i, −3i, 1; 4, 3i, −1; 20, 3, i| = x + iy, then (x, y) equals:', options: ['(3, 1)', '(1, 3)', '(0, 3)', '(0, 0)'], correctIndex: 3,
    explanation: 'Expanding along row 1 gives 6i(−3+3) + 3i(4i+20) + (12−60i) = −12 + 60i + 12 − 60i = 0.' },

  // Ch 4 c2 (Misc Ex-4B Ans: 1-B, 3-A, 5-A, 7-B, 9-A)
  { id: 'qm4-2-1', conceptId: 'm1-4-c2', chapterId: 'm1-4', subjectId: 'maths1', difficulty: 'Easy', published: true,
    prompt: 'If A and B are square matrices of equal order, which relation is always true?', options: ['A + B = B + A', 'A + B = A − B', 'A − B = B − A', 'AB = BA'], correctIndex: 0,
    explanation: 'Matrix addition is commutative (A + B = B + A); multiplication is generally not.' },
  { id: 'qm4-2-2', conceptId: 'm1-4-c2', chapterId: 'm1-4', subjectId: 'maths1', difficulty: 'Easy', published: true,
    prompt: 'For suitable matrices A and B, which transpose statement is FALSE?', options: ['(AB)ᵀ = AᵀBᵀ', '(Aᵀ)ᵀ = A', '(A − B)ᵀ = Aᵀ − Bᵀ', '(A + B)ᵀ = Aᵀ + Bᵀ'], correctIndex: 0,
    explanation: 'Transpose obeys the reversal law: (AB)ᵀ = BᵀAᵀ.' },
  { id: 'qm4-2-3', conceptId: 'm1-4-c2', chapterId: 'm1-4', subjectId: 'maths1', difficulty: 'Medium', published: true,
    prompt: 'If A = [[α, 2], [2, α]] and |A³| = 125, then α equals:', options: ['±3', '±2', '±5', '0'], correctIndex: 0,
    explanation: '|A|³ = 125 → |A| = 5 → α² − 4 = 5 → α² = 9 → α = ±3.' },
  { id: 'qm4-2-4', conceptId: 'm1-4-c2', chapterId: 'm1-4', subjectId: 'maths1', difficulty: 'Medium', published: true,
    prompt: 'If A + B = [[7, 4], [8, 9]] and A − B = [[1, 2], [0, 3]], then matrix A is:', options: ['[[3, 1], [4, 3]]', '[[4, 3], [4, 6]]', '[[6, 2], [8, 6]]', '[[7, 6], [8, 12]]'], correctIndex: 1,
    explanation: 'A = ½[(A+B) + (A−B)] = ½[[8, 6], [8, 12]] = [[4, 3], [4, 6]].' },
  { id: 'qm4-2-5', conceptId: 'm1-4-c2', chapterId: 'm1-4', subjectId: 'maths1', difficulty: 'Hard', published: true,
    prompt: 'Given A = [[1, 3], [2, 2]], if A − λI is singular, then:', options: ['λ = 0', 'λ² − 3λ − 4 = 0', 'λ² + 3λ − 4 = 0', 'λ² − 3λ − 6 = 0'], correctIndex: 1,
    explanation: 'det(A − λI) = (1−λ)(2−λ) − 6 = λ² − 3λ − 4 = 0.' },

  // Ch 5 (Misc Ex-5 Ans: 1-B, 2-C, 4-D, 8-B, 10-D)
  { id: 'qm5-1', conceptId: 'm1-5-c1', chapterId: 'm1-5', subjectId: 'maths1', difficulty: 'Easy', published: true,
    prompt: 'Equation of the line through (1, 2) making equal intercepts on both axes is:', options: ['x + y = 1', 'x + y = 2', 'x + y = 4', 'x + y = 3'], correctIndex: 3,
    explanation: 'x/a + y/a = 1 → x + y = a. Substituting (1, 2) gives a = 3 → x + y = 3.' },
  { id: 'qm5-2', conceptId: 'm1-5-c1', chapterId: 'm1-5', subjectId: 'maths1', difficulty: 'Easy', published: true,
    prompt: 'If (1, 1) lies on the line through (a, 0) and (0, b), then 1/a + 1/b equals:', options: ['−1', '0', '1', '1/(ab)'], correctIndex: 2,
    explanation: 'Line is x/a + y/b = 1. Plugging in (1, 1) directly yields 1/a + 1/b = 1.' },
  { id: 'qm5-3', conceptId: 'm1-5-c1', chapterId: 'm1-5', subjectId: 'maths1', difficulty: 'Medium', published: true,
    prompt: 'If A = (5, −3) and B lies on the x-axis with slope of AB = −2, then B is:', options: ['(7, 2)', '(7/2, 0)', '(0, 7/2)', '(2/7, 0)'], correctIndex: 1,
    explanation: '(0 − (−3)) / (x − 5) = −2 → 3 = −2x + 10 → x = 7/2.' },
  { id: 'qm5-4', conceptId: 'm1-5-c1', chapterId: 'm1-5', subjectId: 'maths1', difficulty: 'Medium', published: true,
    prompt: 'The acute angle between √3x − y − 2 = 0 and x − √3y + 1 = 0 is:', options: ['15°', '30°', '45°', '60°'], correctIndex: 1,
    explanation: 'm₁ = √3, m₂ = 1/√3. tan θ = |(√3 − 1/√3)/(1 + 1)| = 1/√3 → θ = 30°.' },
  { id: 'qm5-5', conceptId: 'm1-5-c1', chapterId: 'm1-5', subjectId: 'maths1', difficulty: 'Hard', published: true,
    prompt: 'Distance between the parallel lines y = 2x + 7 and y = 2x + 5 is:', options: ['√2 / √5', '1 / √5', '√5 / 2', '2 / √5'], correctIndex: 3,
    explanation: 'Rewrite as 2x−y+7=0 and 2x−y+5=0. Gap = |7−5|/√(4+1) = 2/√5.' },

  // Ch 6 (Misc Ex-6 Ans: 1-C, 4-C, 5-A, 6-C, 7-D)
  { id: 'qm6-1', conceptId: 'm1-6-c1', chapterId: 'm1-6', subjectId: 'maths1', difficulty: 'Easy', published: true,
    prompt: 'Area of the circle with centre (1, 2) passing through (4, 6) is:', options: ['5π', '10π', '25π', '100π'], correctIndex: 2,
    explanation: 'r² = (4−1)² + (6−2)² = 9 + 16 = 25 → Area = πr² = 25π.' },
  { id: 'qm6-2', conceptId: 'm1-6-c1', chapterId: 'm1-6', subjectId: 'maths1', difficulty: 'Easy', published: true,
    prompt: 'Centre of the circle passing through (0, 0), (a, 0), and (0, b) is:', options: ['(−a/2, −b/2)', '(a/2, −b/2)', '(−a/2, b/2)', '(a/2, b/2)'], correctIndex: 3,
    explanation: 'Midpoint of hypotenuse joining (a, 0) and (0, b) is (a/2, b/2).' },
  { id: 'qm6-3', conceptId: 'm1-6-c1', chapterId: 'm1-6', subjectId: 'maths1', difficulty: 'Medium', published: true,
    prompt: 'Equation of the circle passing through (3, 6) and touching both axes is:', options: ['x²+y²+6x+6y+3=0', 'x²+y²−6x−6y−9=0', 'x²+y²−6x−6y+9=0', 'x²+y²−6x+6y−3=0'], correctIndex: 2,
    explanation: 'Touching both axes in Q-I: (x−r)² + (y−r)² = r². With (3,6), r = 3 satisfies (3−3)²+(6−3)²=9.' },
  { id: 'qm6-4', conceptId: 'm1-6-c1', chapterId: 'm1-6', subjectId: 'maths1', difficulty: 'Medium', published: true,
    prompt: 'Tangents to x² + y² = 4 parallel to x + 2y + 3 = 0 are:', options: ['x − 2y = 2', 'x + 2y = ±2√3', 'x + 2y = ±2√5', 'x − 2y = ±2√5'], correctIndex: 2,
    explanation: 'c² = r²(1 + m²) = 4(1 + ¼) = 5 → y = −½x ± √5 → x + 2y = ±2√5.' },
  { id: 'qm6-5', conceptId: 'm1-6-c1', chapterId: 'm1-6', subjectId: 'maths1', difficulty: 'Hard', published: true,
    prompt: 'If 3x − 4y + 4 = 0 and 6x − 8y − 7 = 0 are tangents to a circle, its radius is:', options: ['3/4', '4/3', '1/4', '7/4'], correctIndex: 0,
    explanation: 'Diameter = distance between 3x−4y+4=0 and 3x−4y−3.5=0 → 7.5/5 = 1.5 → r = 0.75 = 3/4.' },

  // Ch 7 c1 (Misc Ex-7 Ans: 2-C, 3-A, 5-A, 18-A, 20-A)
  { id: 'qm7-1-1', conceptId: 'm1-7-c1', chapterId: 'm1-7', subjectId: 'maths1', difficulty: 'Easy', published: true,
    prompt: 'If the focus of a parabola is (0, −3) and its directrix is y = 3, its equation is:', options: ['x² = −12y', 'x² = 12y', 'y² = 12x', 'y² = −12x'], correctIndex: 0,
    explanation: 'Vertex is (0, 0), opening downward with b = 3 → x² = −4by = −12y.' },
  { id: 'qm7-1-2', conceptId: 'm1-7-c1', chapterId: 'm1-7', subjectId: 'maths1', difficulty: 'Easy', published: true,
    prompt: 'End points of the latus rectum of the parabola y² = 24x are:', options: ['(6, ±12)', '(12, ±6)', '(6, ±6)', '(3, ±6)'], correctIndex: 0,
    explanation: '4a = 24 → a = 6. Endpoints are (a, ±2a) = (6, ±12).' },
  { id: 'qm7-1-3', conceptId: 'm1-7-c1', chapterId: 'm1-7', subjectId: 'maths1', difficulty: 'Medium', published: true,
    prompt: 'The length of latus rectum of the parabola x² − 4x − 8y + 12 = 0 is:', options: ['4', '6', '8', '10'], correctIndex: 2,
    explanation: 'Complete square: (x − 2)² = 8(y − 1). So 4b = 8.' },
  { id: 'qm7-1-4', conceptId: 'm1-7-c1', chapterId: 'm1-7', subjectId: 'maths1', difficulty: 'Medium', published: true,
    prompt: 'Centre of the ellipse 9x² + 5y² − 36x − 50y − 164 = 0 is at:', options: ['(2, 5)', '(1, −2)', '(−2, 1)', '(0, 0)'], correctIndex: 0,
    explanation: 'Group terms: 9(x−2)² + 5(y−5)² = 325 → centre is (2, 5).' },
  { id: 'qm7-1-5', conceptId: 'm1-7-c1', chapterId: 'm1-7', subjectId: 'maths1', difficulty: 'Hard', published: true,
    prompt: 'The foci of the hyperbola 4x² − 9y² − 36 = 0 are:', options: ['(±√13, 0)', '(±√11, 0)', '(±√12, 0)', '(0, ±√12)'], correctIndex: 0,
    explanation: 'Standard form x²/9 − y²/4 = 1 → a²e² = a² + b² = 13 → foci (±√13, 0).' },

  // Ch 7 c2 (Misc Ex-7 Ans: 1-A, 14-B, 15-B, 19-C + rectangular hyperbola e = √2)
  { id: 'qm7-2-1', conceptId: 'm1-7-c2', chapterId: 'm1-7', subjectId: 'maths1', difficulty: 'Easy', published: true,
    prompt: 'The eccentricity of a rectangular hyperbola (a = b) is:', options: ['1', '√2', '√3', '2'], correctIndex: 1,
    explanation: 'For a = b, e = √(1 + b²/a²) = √(1 + 1) = √2.' },
  { id: 'qm7-2-2', conceptId: 'm1-7-c2', chapterId: 'm1-7', subjectId: 'maths1', difficulty: 'Easy', published: true,
    prompt: 'The line y = mx + 1 is tangent to the parabola y² = 4x if m equals:', options: ['1', '2', '3', '4'], correctIndex: 0,
    explanation: 'a = 1, c = 1. Tangency condition c = a/m → 1 = 1/m → m = 1.' },
  { id: 'qm7-2-3', conceptId: 'm1-7-c2', chapterId: 'm1-7', subjectId: 'maths1', difficulty: 'Medium', published: true,
    prompt: 'Equations of tangents to the ellipse 16x² + 25y² = 400 parallel to the major axis are:', options: ['x = ±4', 'y = ±4', 'x = ±5', 'y = ±5'], correctIndex: 1,
    explanation: 'x²/25 + y²/16 = 1 → b = 4. Horizontal tangents at minor-axis vertices are y = ±4.' },
  { id: 'qm7-2-4', conceptId: 'm1-7-c2', chapterId: 'm1-7', subjectId: 'maths1', difficulty: 'Medium', published: true,
    prompt: 'If 4x − 3y + k = 0 touches the ellipse 5x² + 9y² = 45, then k equals:', options: ['±21', '±3√21', '±3', '±9'], correctIndex: 1,
    explanation: 'a² = 9, b² = 5, m = 4/3, c = k/3. c² = 9(16/9) + 5 = 21 → k = ±3√21.' },
  { id: 'qm7-2-5', conceptId: 'm1-7-c2', chapterId: 'm1-7', subjectId: 'maths1', difficulty: 'Hard', published: true,
    prompt: 'If 2x − y = 4 touches the hyperbola 4x² − 3y² = 24, the point of contact is:', options: ['(1, 2)', '(2, 3)', '(3, 2)', '(−2, −3)'], correctIndex: 2,
    explanation: 'Substitute (3, 2): 2(3)−2 = 4 and 4(9)−3(4) = 24; tangent at (3, 2) is 12x−6y=24 → 2x−y=4.' },

  // Ch 8 (Misc Ex-8 Ans: 1-C, 3-B, 5-A, 7-B, 10-B)
  { id: 'qm8-1', conceptId: 'm1-8-c1', chapterId: 'm1-8', subjectId: 'maths1', difficulty: 'Easy', published: true,
    prompt: 'If there are 10 values each equal to 10, their standard deviation is:', options: ['100', '20', '0', '10'], correctIndex: 2,
    explanation: 'Zero spread from the mean means S.D. = 0.' },
  { id: 'qm8-2', conceptId: 'm1-8-c1', chapterId: 'm1-8', subjectId: 'maths1', difficulty: 'Easy', published: true,
    prompt: 'The range of −4, −20, −30, −44, −36 is:', options: ['−48', '40', '−40', '48'], correctIndex: 1,
    explanation: 'Range = L − S = (−4) − (−44) = 40.' },
  { id: 'qm8-3', conceptId: 'm1-8-c1', chapterId: 'm1-8', subjectId: 'maths1', difficulty: 'Medium', published: true,
    prompt: 'The variance of 19, 21, 23, 25, 27 is 8. The variance of 14, 16, 18, 20, 22 is:', options: ['Greater than 8', '8', 'Less than 8', '3'], correctIndex: 1,
    explanation: 'Variance is independent of change of origin (subtracting 5 from every observation).' },
  { id: 'qm8-4', conceptId: 'm1-8-c1', chapterId: 'm1-8', subjectId: 'maths1', difficulty: 'Medium', published: true,
    prompt: 'If S.D. of data is 12 and mean is 72, the coefficient of variation is:', options: ['13.67%', '16.67%', '14.67%', '15.67%'], correctIndex: 1,
    explanation: 'C.V. = 100 × (12 / 72) = 16.67%.' },
  { id: 'qm8-5', conceptId: 'm1-8-c1', chapterId: 'm1-8', subjectId: 'maths1', difficulty: 'Hard', published: true,
    prompt: 'If the S.D. of the first n natural numbers is √2, then n equals:', options: ['5', '4', '7', '6'], correctIndex: 0,
    explanation: '(n² − 1) / 12 = 2 → n² = 25 → n = 5.' },

  // Ch 9 (Misc Ex-9 Ans: 1-D, 2-A, 3-A, 6-C, 7-D)
  { id: 'qm9-1', conceptId: 'm1-9-c1', chapterId: 'm1-9', subjectId: 'maths1', difficulty: 'Easy', published: true,
    prompt: 'Two dice are thrown simultaneously. Probability that the product of numbers is even is:', options: ['3/4', '1/4', '5/7', '1/2'], correctIndex: 0,
    explanation: 'Product is odd only if both dice are odd (P = ½ × ½ = ¼). So P(even) = 1 − ¼ = 3/4.' },
  { id: 'qm9-2', conceptId: 'm1-9-c1', chapterId: 'm1-9', subjectId: 'maths1', difficulty: 'Easy', published: true,
    prompt: 'A jar has 5 black and 3 green marbles. Two drawn without replacement. P(both black) is:', options: ['5/14', '5/8', '3/8', '5/16'], correctIndex: 0,
    explanation: 'P(both black) = (5/8) × (4/7) = 20/56 = 5/14.' },
  { id: 'qm9-3', conceptId: 'm1-9-c1', chapterId: 'm1-9', subjectId: 'maths1', difficulty: 'Medium', published: true,
    prompt: 'Chances of A and B getting selected independently are 2/5 and 4/7. Probability both are selected is:', options: ['34/35', '1/35', '8/35', '27/35'], correctIndex: 2,
    explanation: 'Independent events: P(A∩B) = (2/5) × (4/7) = 8/35.' },
  { id: 'qm9-4', conceptId: 'm1-9-c1', chapterId: 'm1-9', subjectId: 'maths1', difficulty: 'Medium', published: true,
    prompt: '5 girls and 2 boys sit in a row. Probability that no two boys sit together is:', options: ['1/21', '4/7', '2/7', '5/7'], correctIndex: 3,
    explanation: 'Arrange 5 girls in 5! ways leaving 6 gaps for 2 boys: (5! × ⁶P₂) / 7! = 30/42 = 5/7.' },
  { id: 'qm9-5', conceptId: 'm1-9-c1', chapterId: 'm1-9', subjectId: 'maths1', difficulty: 'Hard', published: true,
    prompt: 'A student knows the correct answer with P = 2/3, else guesses (correct with P = 1/4). Given correct, P(knew) is:', options: ['5/6', '6/7', '7/8', '8/9'], correctIndex: 3,
    explanation: 'By Bayes’ theorem: (2/3) / [2/3 + (1/3)(1/4)] = (8/12) / (9/12) = 8/9.' },
];
