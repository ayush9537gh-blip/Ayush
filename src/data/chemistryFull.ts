import type { Concept, Question } from '../types';

/**
 * Complete Class XI Chemistry curriculum verified from the uploaded
 * Maharashtra State Board (Balbharati) English Medium textbook (16 chapters).
 */
export const CHEMISTRY_FULL_CONCEPTS: Concept[] = [
  // Chapter 1: Some Basic Concepts of Chemistry
  {
    id: 'chem-1-c1',
    chapterId: 'chem-1',
    subjectId: 'chemistry',
    order: 1,
    title: 'Matter, SI Units, Chemical Laws & Mole Concept',
    simpleExplanation:
      'Chemistry studies matter and its transformations using the seven SI base units, five fundamental laws of chemical combination, and the mole — the chemist’s counting unit equal to 6.022 × 10²³ entities.',
    detailedExplanation:
      'Pure substances (elements and compounds) have definite composition, while mixtures (homogeneous and heterogeneous) can vary. Temperature converts via °F = (9/5)°C + 32 and K = °C + 273.15. Five classical laws govern reactions: Conservation of Mass (Lavoisier), Definite Proportions (Proust), Multiple Proportions (Dalton), Gay-Lussac’s Law of Gaseous Volumes, and Avogadro’s Law. One atomic mass unit (1 u or amu) equals 1.66056 × 10⁻²⁴ g (1/12th the mass of one ¹²C atom). One mole of any ideal gas occupies 22.4 dm³ at old STP (1 atm, 0 °C) and 22.71 L at IUPAC STP (1 bar, 0 °C).',
    definitions: [
      { term: 'Mole (mol)', meaning: 'Amount of substance containing exactly 6.0221367 × 10²³ elementary entities (Avogadro constant N_A).' },
      { term: 'Law of Multiple Proportions', meaning: 'When two elements form more than one compound, the masses of one element combining with a fixed mass of the other bear small whole-number ratios.' },
      { term: 'Molar Volume', meaning: 'Volume occupied by 1 mole of a gas at STP (22.4 dm³ mol⁻¹ at 1 atm; 22.71 L mol⁻¹ at 1 bar).' },
      { term: '1 amu (u)', meaning: 'One-twelfth the mass of a single carbon-12 atom (1.66056 × 10⁻²⁴ g).' },
    ],
    formulas: [
      { label: 'Temperature Scales', expression: '°F = (9/5)°C + 32  |  K = °C + 273.15' },
      { label: 'Moles from Mass', expression: 'n = m / M' },
      { label: 'Moles from Particles', expression: 'n = N / N_A', note: 'N_A = 6.022 × 10²³ mol⁻¹' },
      { label: 'Moles from Gas Volume', expression: 'n = V / 22.4 dm³', note: 'At STP (0 °C, 1 atm)' },
    ],
    applications: [
      'Formulating accurate medicine dosages using molar mass and mole ratios.',
      'Industrial synthesis planning with gaseous volume ratios (e.g., Haber ammonia plant).',
      'Calibrating thermometers across Celsius, Fahrenheit, and Kelvin scales.',
    ],
    examples: [
      {
        title: 'Molecules in 22.4 cm³ of N₂ at STP',
        problem: 'Calculate the number of nitrogen molecules in 22.4 cm³ of N₂ gas at STP.',
        steps: [
          'Convert volume: 22.4 cm³ = 0.0224 dm³.',
          'Moles n = 0.0224 / 22.4 = 0.001 mol = 10⁻³ mol.',
          'Molecules N = n × N_A = 10⁻³ × 6.022 × 10²³.',
        ],
        answer: '6.022 × 10²⁰ molecules',
      },
    ],
    keyPoints: [
      'At −40°, the Celsius and Fahrenheit scales read the exact same value.',
      'Electric current has SI base unit ampere (A).',
      'Mass percentage of oxygen in H₂O is (16/18) × 100 = 88.9%.',
      'Equal volumes of gases at the same T and P contain equal numbers of molecules (Avogadro law).',
    ],
    diagramKey: 'mole-map',
    diagramCaption: 'Convert between mass, moles, number of particles, and molar volume at STP using the mole map.',
    difficulty: 'Easy',
    published: true,
  },

  // Chapter 2: Introduction to Analytical Chemistry
  {
    id: 'chem-2-c1',
    chapterId: 'chem-2',
    subjectId: 'chemistry',
    order: 1,
    title: 'Significant Figures, Empirical Formula & Stoichiometry',
    simpleExplanation:
      'Analytical chemistry measures exact composition using precision, accuracy, significant figures, empirical/molecular formulas, limiting reagents, and solution concentration units.',
    detailedExplanation:
      'Qualitative analysis identifies what is present (e.g., colour or ions); quantitative analysis measures how much is present. Accuracy shows closeness to the true value, while precision measures repeatability. Empirical formula gives the simplest whole-number ratio of atoms; molecular formula = r × (empirical formula), where r = molar mass / empirical formula mass. The limiting reagent is completely consumed first and limits the product formed. Molarity (M = mol/L) depends on temperature because volume expands with heat, whereas molality (m = mol/kg solvent) and mole fraction are temperature-independent.',
    definitions: [
      { term: 'Accuracy vs Precision', meaning: 'Accuracy is nearness to the accepted true value; precision is closeness among repeated measurements.' },
      { term: 'Empirical Formula', meaning: 'Simplest whole-number atomic ratio of elements in a compound.' },
      { term: 'Limiting Reagent', meaning: 'Reactant that is completely consumed first and governs the maximum product yield.' },
      { term: 'Molality (m)', meaning: 'Moles of solute dissolved per kilogram of solvent (independent of temperature).' },
    ],
    formulas: [
      { label: 'Molecular Ratio', expression: 'r = Molar mass / Empirical formula mass' },
      { label: 'Molarity (M)', expression: 'M = moles of solute / volume of solution (dm³)' },
      { label: 'Molality (m)', expression: 'm = moles of solute / mass of solvent (kg)' },
      { label: 'Mole Fraction', expression: 'x_A = n_A / (n_A + n_B)' },
    ],
    applications: [
      'Checking purity of pharmaceuticals and drinking water samples.',
      'Preparing standard laboratory titrants with known molarity.',
      'Determining exact formulas of newly synthesized organic compounds.',
    ],
    examples: [
      {
        title: 'Thermal Decomposition of CaCO₃',
        problem: 'Find the mass of CaO produced by strongly heating 25 g of pure CaCO₃ (M = 100 g/mol).',
        steps: [
          'Equation: CaCO₃(s) → CaO(s) + CO₂(g).',
          'Moles of CaCO₃ = 25 / 100 = 0.25 mol.',
          '1:1 mole ratio gives 0.25 mol CaO.',
          'Mass of CaO = 0.25 × 56 = 14.0 g.',
        ],
        answer: '14.0 g of CaO',
      },
    ],
    keyPoints: [
      'Trailing zeros after a decimal point are significant (1.50 × 10⁴ has 3 sig figs).',
      'Colour is a qualitative property, not quantitative.',
      'Molarity changes with temperature; molality and mass percent do not.',
      'Water of crystallization in CuSO₄·5H₂O is (90 / 249.5) × 100 ≈ 36%.',
    ],
    diagramKey: 'stoichiometry-flow',
    diagramCaption: 'Follow the stoichiometric conversion path from reactant mass to product yield.',
    difficulty: 'Medium',
    published: true,
  },

  // Chapter 3: Some Analytical Techniques
  {
    id: 'chem-3-c1',
    chapterId: 'chem-3',
    subjectId: 'chemistry',
    order: 1,
    title: 'Purification Techniques & Chromatography',
    simpleExplanation:
      'Pure chemical samples are isolated using filtration, crystallization, distillation, solvent extraction, and chromatography based on differences in solubility, boiling point, or polarity.',
    detailedExplanation:
      'Simple filtration uses a fluted paper; suction filtration speeds it up with a Buchner funnel and vacuum pump. Fractional crystallization separates solids with different solubilities in the same solvent. Simple distillation separates liquids with large boiling-point differences; fractional distillation uses a fractionating column for close-boiling liquids like acetone and benzene; distillation under reduced pressure purifies high-boiling heat-sensitive liquids such as glycerol from spent soap lye. Chromatography separates components between a stationary phase and a mobile phase: column and TLC use adsorption, while paper chromatography (Whatman No. 1) uses partition. Colourless spots are visualized using UV light, iodine chamber, or spraying reagents like ninhydrin.',
    definitions: [
      { term: 'Fractional Crystallization', meaning: 'Separation of two or more solids with different solubilities in a single solvent by controlled cooling.' },
      { term: 'Retention Factor (R_f)', meaning: 'Ratio of distance travelled by the solute to the distance travelled by the solvent front.' },
      { term: 'Chromatography', meaning: 'Technique separating mixtures by differential migration between a stationary phase and a mobile phase.' },
    ],
    formulas: [
      { label: 'Retention Factor', expression: 'R_f = d_solute / d_solvent front', note: 'Always ≤ 1, dimensionless' },
    ],
    applications: [
      'Recovering pure glycerol from soap manufacturing using reduced-pressure distillation.',
      'Separating amino acids, plant pigments, and forensic ink samples by TLC and paper chromatography.',
      'Refining crude petroleum into petrol, kerosene, and diesel via fractional distillation.',
    ],
    examples: [
      {
        title: 'Calculating R_f Value',
        problem: 'In paper chromatography, a pigment moves 4.2 cm while the solvent front advances 6.0 cm. Find R_f.',
        steps: [
          'Apply R_f = distance travelled by solute / distance travelled by solvent front.',
          'R_f = 4.2 / 6.0 = 0.70.',
        ],
        answer: 'R_f = 0.70',
      },
    ],
    keyPoints: [
      'TLC and column chromatography rely on adsorption; paper chromatography relies on partition.',
      'Colourless spots in chromatography are revealed by UV light, iodine vapour, or ninhydrin — NOT infrared light.',
      'Acetone (56 °C) and benzene (80 °C) are separated by fractional distillation.',
    ],
    diagramKey: 'separation-chromatography',
    diagramCaption: 'Inspect differential solvent migration and Rf values in paper chromatography.',
    difficulty: 'Easy',
    published: true,
  },

  // Chapter 4: Structure of Atom
  {
    id: 'chem-4-c1',
    chapterId: 'chem-4',
    subjectId: 'chemistry',
    order: 1,
    title: 'Atomic Models, Hydrogen Spectrum & Quantum Numbers',
    simpleExplanation:
      'Atoms contain protons, neutrons, and electrons. Electrons occupy quantized energy levels described by four quantum numbers (n, l, m_l, m_s) and distinct orbital shapes.',
    detailedExplanation:
      'Thomson discovered electrons (1897), Rutherford discovered the nucleus/proton (1911/1919), and Chadwick discovered neutrons (1932). Bohr’s model quantizes angular momentum (mvr = nh/2π), giving radius r_n = 52.9 n²/Z pm and energy E_n = −2.18 × 10⁻¹⁸ (Z²/n²) J. The Rydberg formula gives hydrogen spectral lines: Lyman (n₁ = 1, UV), Balmer (n₁ = 2, Visible), Paschen/Brackett/Pfund (IR). Wave-particle duality follows de Broglie λ = h/(mv) and Heisenberg’s uncertainty principle Δx·Δp_x ≥ h/(4π). Electron filling follows Aufbau (n + l) rule, Pauli exclusion principle, and Hund’s rule of maximum multiplicity. Exceptional configurations: Cr = [Ar] 4s¹ 3d⁵ and Cu = [Ar] 4s¹ 3d¹⁰ (half-filled/fully-filled stability).',
    definitions: [
      { term: 'Isotopes / Isobars / Isotones', meaning: 'Same Z (isotopes), same mass number A (isobars), or same neutron number N (isotones).' },
      { term: 'Pauli Exclusion Principle', meaning: 'No two electrons in the same atom can have identical values for all four quantum numbers.' },
      { term: 'Hund’s Rule', meaning: 'Pairing in degenerate orbitals begins only after each orbital holds one electron with parallel spin.' },
    ],
    formulas: [
      { label: 'Rydberg Equation', expression: 'ν̄ = 109677 (1/n₁² − 1/n₂²) cm⁻¹' },
      { label: 'Bohr Radius & Energy', expression: 'r_n = 52.9 n²/Z pm  |  E_n = −2.18×10⁻¹⁸ (Z²/n²) J' },
      { label: 'de Broglie Wavelength', expression: 'λ = h / (mv)', note: 'h = 6.626 × 10⁻³⁴ J·s' },
      { label: 'Heisenberg Uncertainty', expression: 'Δx · Δp_x ≥ h / (4π)' },
    ],
    applications: [
      'Identifying stars and elements using atomic emission spectra.',
      'Electron microscopy powered by de Broglie wave nature of electrons.',
      'MRI imaging and lasers based on quantized atomic transitions.',
    ],
    examples: [
      {
        title: 'First Line of Balmer Series',
        problem: 'Find the wave number ν̄ for an electron transition in H from n₂ = 3 to n₁ = 2.',
        steps: [
          'Use ν̄ = 109677 × (1/2² − 1/3²) cm⁻¹.',
          '1/4 − 1/9 = 5/36 ≈ 0.1389.',
          'ν̄ = 109677 × 5 / 36 ≈ 15233 cm⁻¹ (red light, 656 nm).',
        ],
        answer: '15,233 cm⁻¹',
      },
    ],
    keyPoints: [
      'Energy gap ΔE between consecutive Bohr shells decreases as n increases.',
      'Principal quantum number (n) defines shell size and energy; l defines shape (s spherical, p dumbbell, d double-dumbbell).',
      'Half-filled (d⁵) and fully-filled (d¹⁰) subshells give Cr and Cu anomalous stability.',
    ],
    diagramKey: 'bohr-atom',
    diagramCaption: 'Select energy level n to inspect Bohr shell radius, energy, and spectral region.',
    difficulty: 'Medium',
    published: true,
  },

  // Chapter 5: Chemical Bonding
  {
    id: 'chem-5-c1',
    chapterId: 'chem-5',
    subjectId: 'chemistry',
    order: 1,
    title: 'VSEPR Geometry, Hybridization & Molecular Orbitals',
    simpleExplanation:
      'Atoms bond to lower their energy. VSEPR predicts 3D molecular shapes from electron-pair repulsions, while VBT hybridization and MOT explain bonding strength and magnetism.',
    detailedExplanation:
      'Kossel–Lewis theory introduced the octet rule, formal charge FC = VE − NE − BE/2, and exceptions (incomplete: BF₃, BeCl₂; expanded: PCl₅, SF₆; odd-electron: NO, NO₂). VSEPR repulsion order is LP–LP > LP–BP > BP–BP, compressing bond angles from 109.5° (CH₄) to 107°18′ (NH₃, 1 LP) and 104°35′ (H₂O, 2 LP). VBT describes head-on σ and sideways π overlap with sp (linear), sp² (trigonal planar), and sp³ (tetrahedral) hybridization. Molecular Orbital Theory (LCAO) calculates bond order BO = (N_b − N_a)/2 and correctly explains why O₂ (BO = 2) is paramagnetic due to two unpaired electrons in π*2p orbitals, while N₂ (BO = 3) is diamagnetic.',
    definitions: [
      { term: 'Formal Charge (FC)', meaning: 'FC = Valence e⁻ − Non-bonding e⁻ − (Bonding e⁻ / 2).' },
      { term: 'Bond Order (BO)', meaning: 'Half the difference between bonding and antibonding electrons: (N_b − N_a) / 2.' },
      { term: 'Dipole Moment (μ)', meaning: 'Product of magnitude of charge and separation distance (μ = Q × r), expressed in Debye (D).' },
    ],
    formulas: [
      { label: 'Formal Charge', expression: 'FC = VE − NE − (BE / 2)' },
      { label: 'MO Bond Order', expression: 'BO = (N_b − N_a) / 2' },
      { label: 'Dipole Moment', expression: 'μ = Q × r', note: '1 D = 3.3356 × 10⁻³⁰ C·m' },
    ],
    applications: [
      'Predicting polarity and solubility of solvents (like dissolves like).',
      'Explaining why liquid oxygen sticks between poles of a strong magnet.',
      'Designing drugs that match 3D shapes of enzyme active sites.',
    ],
    examples: [
      {
        title: 'Bond Order & Magnetism of O₂',
        problem: 'Using MOT, determine the bond order and magnetic behaviour of O₂ (16 electrons).',
        steps: [
          'Fill MOs: σ1s², σ*1s², σ2s², σ*2s², σ2p_z², π2p_x²=π2p_y², π*2p_x¹=π*2p_y¹.',
          'Count: N_b = 10 bonding e⁻, N_a = 6 antibonding e⁻.',
          'BO = (10 − 6) / 2 = 2.',
          'Two unpaired electrons in π* orbitals make O₂ paramagnetic.',
        ],
        answer: 'BO = 2, Paramagnetic',
      },
    ],
    keyPoints: [
      'Bond strength order: covalent bond > hydrogen bond > van der Waals forces.',
      'CO₂ has polar C=O bonds yet is a linear non-polar molecule (μ = 0).',
      'NH₃ (1.47 D) has a higher dipole moment than NF₃ (0.23 D) because bond dipoles reinforce the lone pair dipole.',
    ],
    diagramKey: 'vsepr-shapes',
    diagramCaption: 'Switch between CO₂, BF₃, CH₄, and H₂O to compare bond angles and lone-pair repulsion.',
    difficulty: 'Hard',
    published: true,
  },

  // Chapter 6: Redox Reactions
  {
    id: 'chem-6-c1',
    chapterId: 'chem-6',
    subjectId: 'chemistry',
    order: 1,
    title: 'Oxidation Numbers, Balancing Redox & Electrode Potentials',
    simpleExplanation:
      'Redox reactions transfer electrons simultaneously: oxidation is loss of electrons (ON rises), while reduction is gain of electrons (ON falls).',
    detailedExplanation:
      'Oxidation number (ON) rules: elements in free state = 0; fluorine is always −1; oxygen is usually −2 (−1 in peroxides, −½ in superoxides like KO₂, +2 in OF₂); hydrogen is +1 (−1 in metal hydrides). Stock notation writes the metal ON in Roman numerals (e.g., Mn(IV)O₂). Equations are balanced by the oxidation-number method or ion-electron (half-reaction) method. Standard electrode potential (E°) ranks redox strength: F₂/F⁻ (+2.87 V) is the strongest oxidizing agent, while Li⁺/Li (−3.05 V) makes Li the strongest reducing agent.',
    definitions: [
      { term: 'Oxidizing Agent (Oxidant)', meaning: 'Species that accepts electrons and gets reduced itself while oxidizing another.' },
      { term: 'Stock Notation', meaning: 'Writing the oxidation state of a metal as a Roman numeral in parentheses, e.g., Fe(III)Cl₃.' },
      { term: 'Standard Electrode Potential (E°)', meaning: 'Potential difference at 298 K, 1 M concentration, and 1 atm measured relative to SHE (0.00 V).' },
    ],
    formulas: [
      { label: 'Cell EMF', expression: 'E°_cell = E°_cathode − E°_anode' },
      { label: 'Example Balanced Redox', expression: 'Cr₂O₇²⁻ + 6Fe²⁺ + 14H⁺ → 2Cr³⁺ + 6Fe³⁺ + 7H₂O' },
    ],
    applications: [
      'Electrochemical batteries, fuel cells, and mobile power banks.',
      'Corrosion protection of iron bridges and ships via galvanization.',
      'Industrial bleaching (CaOCl₂) and wastewater disinfection.',
    ],
    examples: [
      {
        title: 'Oxidation Number of Cl in Bleaching Powder',
        problem: 'Find the oxidation numbers of the two chlorine atoms in CaOCl₂.',
        steps: [
          'Write bleaching powder as Ca²⁺(OCl)⁻Cl⁻.',
          'In Cl⁻ ion, ON of Cl = −1.',
          'In (OCl)⁻: (−2) + Cl = −1 ⇒ ON of Cl = +1.',
        ],
        answer: '−1 and +1',
      },
    ],
    keyPoints: [
      'Double displacement reactions like BaCl₂ + H₂SO₄ → BaSO₄↓ + 2HCl are NOT redox reactions.',
      'Fluorine always exhibits an oxidation state of −1 in all its compounds.',
      'In H₂CO₃, carbon has oxidation number +4.',
    ],
    diagramKey: 'redox-cell',
    diagramCaption: 'Trace electron flow from the oxidizing anode to the reducing cathode in a Daniell cell.',
    difficulty: 'Medium',
    published: true,
  },

  // Chapter 7: Modern Periodic Table
  {
    id: 'chem-7-c1',
    chapterId: 'chem-7',
    subjectId: 'chemistry',
    order: 1,
    title: 'Periodic Law, Blocks & Periodic Trends',
    simpleExplanation:
      'Henry Moseley arranged the 118 elements into 7 periods and 18 groups by atomic number (Z), revealing smooth periodic trends in atomic size, ionization enthalpy, and electronegativity.',
    detailedExplanation:
      'Elements are grouped into four blocks by subshell receiving the last electron: s-block (Groups 1–2), p-block (Groups 13–18), d-block (Groups 3–12), and f-block (lanthanides & actinides placed below). Across a period, effective nuclear charge (Z_eff = Z − σ) increases: atomic radius decreases while ionization enthalpy (Δ_iH), electronegativity, and non-metallic character increase. Down a group, extra shells increase radius and lower Δ_iH. Key anomalies: Be > B and N > O in Δ_iH (stable filled s² and half-filled p³); Cl has a more negative electron gain enthalpy than F due to compact 2p repulsion.',
    definitions: [
      { term: 'Effective Nuclear Charge (Z_eff)', meaning: 'Net positive nuclear pull felt by valence electrons after inner-shell shielding (Z − σ).' },
      { term: 'Ionization Enthalpy (Δ_iH)', meaning: 'Minimum energy needed to remove the most loosely bound electron from an isolated gaseous atom.' },
      { term: 'Electronegativity', meaning: 'Relative ability of a bonded atom to attract shared electrons toward itself (F = 4.0 on Pauling scale).' },
    ],
    formulas: [
      { label: 'Screening Formula', expression: 'Z_eff = Z − σ' },
      { label: 'Ionic Size Trend', expression: 'r(cation) < r(atom) < r(anion)' },
    ],
    applications: [
      'Predicting chemical reactivity and formula of unknown compounds.',
      'Selecting semiconductor dopants from Groups 13 and 15 (Ga, As, B, P).',
      'Forecasting acidic, basic, or amphoteric nature of metal/non-metal oxides.',
    ],
    examples: [
      {
        title: 'Ranking Metallic Character',
        problem: 'Arrange K, Mg, Al, and B in decreasing order of metallic character.',
        steps: [
          'Metallic character increases down a group and decreases left to right across a period.',
          'K (Group 1, Period 4) is most metallic.',
          'Mg (Group 2, Period 3) > Al (Group 13, Period 3) > B (Group 13, Period 2, metalloid).',
        ],
        answer: 'K > Mg > Al > B',
      },
    ],
    keyPoints: [
      'The period number equals the highest principal quantum number (n) of the atom.',
      'General outer configuration of halogens (Group 17) is ns² np⁵.',
      'Atomic numbers 13 (Al) and 31 (Ga) lie in the same group and share similar properties.',
    ],
    diagramKey: 'periodic-trends',
    diagramCaption: 'Explore across-period and down-group trends for radius, Δ_iH, Δ_egH, and electronegativity.',
    difficulty: 'Medium',
    published: true,
  },

  // Chapter 8: Elements of Groups 1 and 2
  {
    id: 'chem-8-c1',
    chapterId: 'chem-8',
    subjectId: 'chemistry',
    order: 1,
    title: 'Hydrogen, Alkali & Alkaline Earth Metals',
    simpleExplanation:
      'Groups 1 (ns¹) and 2 (ns²) are highly reactive s-block metals. Small Li and Be show diagonal similarity to Mg and Al respectively due to comparable charge-to-size ratios.',
    detailedExplanation:
      'Hydrogen has three isotopes: protium (¹H), deuterium (²H), and radioactive tritium (³H, t½ = 12.4 yr). Alkali metals (Li–Fr) and alkaline earth metals (Be–Ra) dissolve in liquid NH₃ to give deep blue conducting solutions containing ammoniated electrons. Diagonal relationships connect Li ~ Mg and Be ~ Al (both BeO and Al₂O₃ are amphoteric; BeCl₂ is a covalent Lewis acid). Important compounds include washing soda (Na₂CO₃·10H₂O via Solvay process), caustic soda (NaOH via Castner–Kellner cell), hydrogen peroxide (H₂O₂, acting as both oxidant and reductant), and lithium aluminium hydride (LiAlH₄).',
    definitions: [
      { term: 'Diagonal Relationship', meaning: 'Similarity in properties between a Period 2 element and the diagonally adjacent Period 3 element (Li–Mg, Be–Al).' },
      { term: 'Amphoteric Oxide', meaning: 'Oxide such as BeO or Al₂O₃ that reacts with both acids and strong bases.' },
      { term: 'Syngas', meaning: 'Mixture of CO and H₂ used industrially to manufacture methanol and hydrogen.' },
    ],
    formulas: [
      { label: 'Water-Gas Shift', expression: 'CO(g) + H₂O(g) → CO₂(g) + H₂(g)', note: '673 K, FeCrO₄ catalyst' },
      { label: 'Washing Soda Dehydration', expression: 'Na₂CO₃·10H₂O → Na₂CO₃·H₂O + 9H₂O' },
    ],
    applications: [
      'Sodium carbonate in glass, soap, and water-softening industries.',
      'H₂O₂ (30% ≈ 100 vol) as an antiseptic, bleaching agent, and rocket propellant.',
      'Lithium-ion batteries powering phones, laptops, and electric vehicles.',
    ],
    examples: [
      {
        title: 'Why BeCl₂ Is a Lewis Acid',
        problem: 'Explain why anhydrous BeCl₂ acts as a Lewis acid unlike MgCl₂.',
        steps: [
          'Be is very small with high polarizing power, forming covalent BeCl₂.',
          'In the vapour phase, Be has only 4 valence electrons (incomplete octet).',
          'It accepts lone pairs from donors (like Cl⁻ or ether) to complete its octet.',
        ],
        answer: 'Electron-deficient covalent BeCl₂ accepts lone pairs.',
      },
    ],
    keyPoints: [
      'Tritium (³H) is the unstable radioactive isotope of hydrogen.',
      'Flame colours: Li crimson, Na yellow, K lilac/violet, Ca brick red.',
      'Be shows predominantly covalent bonding due to its tiny atomic size and high Δ_iH.',
    ],
    diagramKey: 'sblock-trends',
    diagramCaption: 'Compare alkali and alkaline earth metal trends in atomic radius, IE, and reactivity.',
    difficulty: 'Medium',
    published: true,
  },

  // Chapter 9: Elements of Groups 13, 14 and 15
  {
    id: 'chem-9-c1',
    chapterId: 'chem-9',
    subjectId: 'chemistry',
    order: 1,
    title: 'p-Block Groups 13–15, Inert Pair Effect & Allotropes',
    simpleExplanation:
      'Groups 13–15 (ns²np¹..³) shift from non-metals to metals down the group. Heavier members favour lower oxidation states due to the inert pair effect.',
    detailedExplanation:
      'Gallium has a slightly smaller atomic radius than aluminium due to poor shielding by 3d electrons. Down Groups 13–15, the ns² electron pair resists bonding (inert pair effect), making Tl⁺ more stable than Tl³⁺ and Pb²⁺ more stable than Pb⁴⁺. Carbon exhibits exceptional catenation (C >> Si > Ge = Sn) and forms diamond (sp³, rigid), graphite (sp², most stable conductor), C₆₀ fullerene (20 hexagons + 12 pentagons), nanotubes, and graphene. Important compounds: diborane B₂H₆ (3-centre 2-electron banana bonds), Al₂Cl₆ dimer, borax (Na₂B₄O₇·10H₂O, bead test), boron nitride (BN, inorganic graphite), silicones (R₂SiO), and ammonia (Haber process).',
    definitions: [
      { term: 'Inert Pair Effect', meaning: 'Reluctance of the outer ns² electrons to participate in bonding in heavier p-block elements (e.g., Pb²⁺, Tl⁺).' },
      { term: 'Catenation', meaning: 'Self-linking ability of atoms of the same element to form long chains or rings (strongest in carbon).' },
      { term: 'Banana Bond (3c–2e)', meaning: 'Three-centre two-electron bridging B–H–B bond present in diborane (B₂H₆).' },
    ],
    formulas: [
      { label: 'Haber Process', expression: 'N₂(g) + 3H₂(g) ⇌ 2NH₃(g)', note: '700 K, 200 atm, Fe + K₂O/Al₂O₃' },
      { label: 'Silicone Unit', expression: '–(R₂Si–O)–ₙ' },
    ],
    applications: [
      'Borax bead tests for detecting transition metal ions in salt analysis.',
      'Silicones in waterproof sealants, surgical implants, and electrical insulators.',
      'Graphite electrodes in batteries and lubricants; BN as high-temp inorganic graphite.',
    ],
    examples: [
      {
        title: 'Stability of Pb²⁺ vs Pb⁴⁺',
        problem: 'Why is PbCl₂ more stable than PbCl₄?',
        steps: [
          'Lead lies in Period 6, Group 14 ([Xe]4f¹⁴5d¹⁰6s²6p²).',
          'Poor shielding by 4f and 5d electrons pulls the 6s² pair tightly toward the nucleus.',
          'Thus Pb prefers losing only the two 6p electrons to form Pb²⁺ (inert pair effect).',
        ],
        answer: 'Inert pair effect stabilizes Pb²⁺ over Pb⁴⁺.',
      },
    ],
    keyPoints: [
      'Boron nitride (BN) is known as inorganic graphite.',
      'Emerald is a mineral (beryl), NOT an allotrope of carbon.',
      'White phosphorus (P₄) is highly strained (60° angle) and reactive; red phosphorus is polymeric and stable.',
    ],
    diagramKey: 'pblock-allotropes',
    diagramCaption: 'Contrast diamond’s sp³ 3D network with graphite’s layered sp² hexagonal sheets.',
    difficulty: 'Medium',
    published: true,
  },

  // Chapter 10: States of Matter
  {
    id: 'chem-10-c1',
    chapterId: 'chem-10',
    subjectId: 'chemistry',
    order: 1,
    title: 'Intermolecular Forces, Gas Laws & Liquid Properties',
    simpleExplanation:
      'Gases follow Boyle’s, Charles’s, Gay-Lussac’s, and Avogadro’s laws combined into PV = nRT. Real gases deviate at high pressure and low temperature.',
    detailedExplanation:
      'Intermolecular forces range from strong ion–dipole and H-bonding (with N, O, F) to dipole–dipole and London dispersion forces. Gas laws unify in PV = nRT (R = 8.314 J·K⁻¹·mol⁻¹ = 0.0821 L·atm·K⁻¹·mol⁻¹). Dalton’s law gives total pressure as the sum of partial pressures (P_i = x_i P_total). Compressibility factor Z = PV/(nRT) equals 1 for ideal gases; real gases approach ideality at low pressure and high temperature. Critical constants for CO₂ are T_c = 30.98 °C and P_c = 73.9 bar. Liquids show vapour pressure, surface tension (N·m⁻¹), and viscosity (measured in poise; 1 poise = 0.1 kg·m⁻¹·s⁻¹, decreasing with rising temperature).',
    definitions: [
      { term: 'Boyle’s Law', meaning: 'At constant T and n, volume of a fixed mass of gas is inversely proportional to pressure (P₁V₁ = P₂V₂).' },
      { term: 'Compressibility Factor (Z)', meaning: 'Ratio PV/(nRT) measuring how closely a real gas follows ideal gas behaviour (Z = 1 ideal).' },
      { term: 'Viscosity (η)', meaning: 'Internal resistance of a liquid to flow, expressed in poise (1 poise = 0.1 N·s·m⁻²).' },
    ],
    formulas: [
      { label: 'Ideal Gas Equation', expression: 'PV = nRT', note: 'R = 8.314 J K⁻¹ mol⁻¹' },
      { label: 'Combined Gas Law', expression: 'P₁V₁ / T₁ = P₂V₂ / T₂' },
      { label: 'Dalton’s Partial Pressure', expression: 'P_i = x_i · P_total' },
      { label: 'Compressibility Factor', expression: 'Z = PV / (nRT)' },
    ],
    applications: [
      'Scuba diving tanks and weather balloons governed by Boyle’s and Charles’s laws.',
      'Liquefaction of CO₂ and LPG below critical temperature.',
      'Choosing motor oils by viscosity index at engine operating temperatures.',
    ],
    examples: [
      {
        title: 'Boyle’s Law Compression',
        problem: 'A gas occupies 22.4 dm³ at 105 kPa. Calculate its volume at 210 kPa at constant temperature.',
        steps: [
          'Use P₁V₁ = P₂V₂.',
          'V₂ = (105 × 22.4) / 210.',
          'V₂ = 22.4 / 2 = 11.2 dm³.',
        ],
        answer: '11.2 dm³',
      },
    ],
    keyPoints: [
      'Poise is the CGS unit of viscosity.',
      'For 2 moles of an ideal gas, PV = 2RT.',
      'Ideal gases are assumed to have zero intermolecular forces.',
    ],
    diagramKey: 'gas-laws-pv',
    diagramCaption: 'Explore Boyle’s hyperbolic P–V isotherms and temperature shifts for an ideal gas.',
    difficulty: 'Medium',
    published: true,
  },

  // Chapter 11: Adsorption and Colloids
  {
    id: 'chem-11-c1',
    chapterId: 'chem-11',
    subjectId: 'chemistry',
    order: 1,
    title: 'Adsorption Isotherms, Catalysis & Colloids',
    simpleExplanation:
      'Adsorption concentrates molecules on a surface. Colloids are heterogeneous mixtures with particle size between 10⁻⁹ m and 10⁻⁶ m that scatter light (Tyndall effect).',
    detailedExplanation:
      'Physisorption uses weak van der Waals forces (20–40 kJ/mol, reversible, multilayer), whereas chemisorption forms chemical bonds (40–200 kJ/mol, irreversible, monolayer). Freundlich isotherm relates adsorption per unit mass to pressure: x/m = kP^(1/n). In heterogeneous catalysis, promoters like K₂O/Al₂O₃ boost iron in Haber ammonia synthesis. Colloids span 8 types across phases (sol, gel, emulsion, aerosol, foam). Lyophilic sols (gum, starch) are self-stabilized and reversible; lyophobic sols (gold, Fe(OH)₃) require stabilizers. They display Tyndall effect, Brownian motion, and electrophoresis. Coagulation follows the Hardy–Schulze rule: higher valency of the oppositely charged ion gives greater coagulating power (Al³⁺ > Ba²⁺ > Na⁺).',
    definitions: [
      { term: 'Physisorption vs Chemisorption', meaning: 'Weak reversible van der Waals surface attraction vs strong irreversible chemical bonding at a surface.' },
      { term: 'Tyndall Effect', meaning: 'Scattering of a light beam by colloidal particles, making the beam path visible.' },
      { term: 'Hardy–Schulze Rule', meaning: 'Coagulating power of an electrolyte increases sharply with the charge (valency) of the active flocculating ion.' },
    ],
    formulas: [
      { label: 'Freundlich Isotherm', expression: 'x / m = k · P^(1/n)' },
      { label: 'Linearized Freundlich', expression: 'log(x/m) = log k + (1/n) log P' },
    ],
    applications: [
      'Activated charcoal gas masks and sugar refining via adsorption.',
      'K₂O/Al₂O₃ promoters and ZSM-5 zeolite shape-selective catalysts in industry.',
      'Alum coagulating muddy river water to purify municipal drinking supplies.',
    ],
    examples: [
      {
        title: 'Best Coagulating Ion for Negative Sol',
        problem: 'Which ion coagulates a negatively charged As₂S₃ sol most effectively: Na⁺, Ba²⁺, or Al³⁺?',
        steps: [
          'As₂S₃ sol is negatively charged, so cations cause coagulation.',
          'By Hardy–Schulze rule, higher positive charge gives greater coagulating power.',
          'Order: Al³⁺ > Ba²⁺ > Na⁺.',
        ],
        answer: 'Al³⁺ (highest positive valency)',
      },
    ],
    keyPoints: [
      'Colloidal particle diameter ranges roughly from 10⁻⁹ m to 10⁻⁶ m (1–1000 nm).',
      'Gum in water forms a lyophilic sol; fruit jam is a gel; milk is an o/w emulsion.',
      'K₂O acts as a promoter in the Haber process.',
    ],
    diagramKey: 'adsorption-colloids',
    diagramCaption: 'Visualize adsorbate accumulation on a solid surface and the Tyndall beam in colloids.',
    difficulty: 'Medium',
    published: true,
  },

  // Chapter 12: Chemical Equilibrium
  {
    id: 'chem-12-c1',
    chapterId: 'chem-12',
    subjectId: 'chemistry',
    order: 1,
    title: 'Equilibrium Constants & Le Chatelier’s Principle',
    simpleExplanation:
      'At dynamic chemical equilibrium, forward and reverse reaction rates are equal so concentrations stay constant. Le Chatelier’s principle predicts how equilibria respond to stress.',
    detailedExplanation:
      'By the law of mass action, K_c = [C]ᶜ[D]ᵈ / ([A]ᵃ[B]ᵇ) and K_p = K_c (RT)^Δn, where Δn = (moles gaseous products − moles gaseous reactants). Pure solids and pure liquids have constant activity and are omitted from K expressions. Comparing reaction quotient Q_c with K_c predicts direction: Q_c < K_c shifts forward, Q_c > K_c shifts reverse. Under Le Chatelier’s principle, changing concentration or pressure/volume shifts equilibrium to oppose the change, whereas adding a catalyst speeds both rates equally without shifting equilibrium. Only temperature changes the numerical value of K_c or K_p.',
    definitions: [
      { term: 'Dynamic Equilibrium', meaning: 'State where forward and reverse reactions continue at equal rates with zero net concentration change.' },
      { term: 'Reaction Quotient (Q_c)', meaning: 'Concentration ratio computed at any non-equilibrium instant to predict shift direction relative to K_c.' },
      { term: 'Le Chatelier’s Principle', meaning: 'When a stress (T, P, or concentration) acts on a system at equilibrium, it shifts to partially undo the stress.' },
    ],
    formulas: [
      { label: 'Equilibrium Constant', expression: 'K_c = [C]ᶜ[D]ᵈ / ([A]ᵃ[B]ᵇ)' },
      { label: 'K_p and K_c Relation', expression: 'K_p = K_c · (RT)^Δn', note: 'Δn = n_g(prod) − n_g(react)' },
      { label: 'Rate Constant Ratio', expression: 'K_c = k_f / k_r' },
    ],
    applications: [
      'Optimizing industrial ammonia yield (Haber process: high P, ~773 K, Fe+Mo).',
      'Maintaining blood pH and CO₂–bicarbonate equilibrium during breathing.',
      'Carbonation fizz released when opening a pressurized soda bottle.',
    ],
    examples: [
      {
        title: 'Relation of K_p and K_c',
        problem: 'For A(g) + B(g) ⇌ 2C(g) + D(g), express K_p in terms of K_c.',
        steps: [
          'Count gaseous moles: products = 2 + 1 = 3; reactants = 1 + 1 = 2.',
          'Δn = 3 − 2 = +1.',
          'Substitute into K_p = K_c (RT)^Δn.',
        ],
        answer: 'K_p = K_c · RT',
      },
    ],
    keyPoints: [
      'Only temperature changes the value of K_c or K_p.',
      'Increasing volume shifts C(s) + H₂O(g) ⇌ CO(g) + H₂(g) (Δn = +1) to the right.',
      'For an exothermic forward reaction (A ⇌ 2B + heat), raising temperature shifts left (increases A).',
    ],
    diagramKey: 'equilibrium-lab',
    diagramCaption: 'Adjust temperature, pressure, and concentration to test Le Chatelier’s principle live.',
    difficulty: 'Hard',
    published: true,
  },

  // Chapter 13: Nuclear Chemistry and Radioactivity
  {
    id: 'chem-13-c1',
    chapterId: 'chem-13',
    subjectId: 'chemistry',
    order: 1,
    title: 'Nuclear Stability, Radioactive Decay, Fission & Fusion',
    simpleExplanation:
      'Nuclear chemistry studies reactions inside the nucleus, governed by mass defect (E = Δmc²), half-life decay kinetics, fission reactors, and solar fusion.',
    detailedExplanation:
      'Nuclear radius scales as R = R₀ A^(1/3) (R₀ = 1.33 × 10⁻¹⁵ m). Nuclei with even–even proton/neutron counts are most abundant (165 stable), and magic numbers 2, 8, 20, 28, 50, 82, 126 impart exceptional stability (²⁰⁸Pb is doubly magic). Binding energy BE = Δm × 931.4 MeV peaks at ⁵⁶Fe (8.79 MeV/nucleon). Decay obeys first-order kinetics: λ = (2.303/t) log₁₀(N₀/N) and t½ = 0.693/λ. Activity unit: 1 Ci = 3.7 × 10¹⁰ Bq (dps). Fission splits heavy ²³⁵U (~200 MeV/event) using D₂O/graphite moderators and Cd control rods; fusion combines light nuclei in the Sun (~10⁸ K). Radioisotopes aid medicine (³²P leukemia, ⁶⁰Co cancer, ¹³¹I thyroid) and archaeology (¹⁴C dating, t½ = 5730 yr).',
    definitions: [
      { term: 'Mass Defect (Δm)', meaning: 'Difference between sum of masses of free nucleons and actual mass of the nucleus.' },
      { term: 'Half-life (t½)', meaning: 'Time required for exactly half of a radioactive sample’s nuclei to decay (0.693 / λ).' },
      { term: 'Nuclear Fusion', meaning: 'Joining of light nuclei into a heavier nucleus with massive energy release.' },
    ],
    formulas: [
      { label: 'Nuclear Radius', expression: 'R = R₀ · A^(1/3)', note: 'R₀ = 1.33 × 10⁻¹⁵ m' },
      { label: 'Binding Energy', expression: 'BE = Δm × 931.4 MeV', note: 'Δm in amu' },
      { label: 'Decay Constant & Half-life', expression: 'λ = (2.303/t) log₁₀(N₀/N)  |  t½ = 0.693/λ' },
    ],
    applications: [
      'Radiocarbon-14 dating to estimate age of ancient fossils and artifacts.',
      'Cancer radiotherapy (⁶⁰Co), leukemia treatment (³²P), and thyroid scans (¹³¹I).',
      'Clean baseload electricity from controlled nuclear fission power stations.',
    ],
    examples: [
      {
        title: 'Decay Constant of ⁶⁰Co',
        problem: 'The half-life of cobalt-60 is 5.27 years. Calculate its decay constant λ.',
        steps: [
          'Use λ = 0.693 / t½.',
          'λ = 0.693 / 5.27 y.',
          'λ ≈ 0.1315 y⁻¹ ≈ 0.132 y⁻¹.',
        ],
        answer: 'λ = 0.132 y⁻¹',
      },
    ],
    keyPoints: [
      'Magic numbers for nuclear stability are 2, 8, 20, 28, 50, 82, and 126.',
      'Alpha emission reduces A by 4 and Z by 2; beta-minus emission raises Z by 1.',
      '²⁷₁₃Al + ⁴₂He → ³⁰₁₅P + ¹₀n is a classic artificial transmutation.',
    ],
    diagramKey: 'nuclear-decay',
    diagramCaption: 'Compare alpha, beta, and gamma emission changes in mass number A and atomic number Z.',
    difficulty: 'Hard',
    published: true,
  },

  // Chapter 14: Basic Principles of Organic Chemistry
  {
    id: 'chem-14-c1',
    chapterId: 'chem-14',
    subjectId: 'chemistry',
    order: 1,
    title: 'IUPAC Naming, Isomerism & Electronic Effects',
    simpleExplanation:
      'Organic chemistry explores carbon compounds using standardized IUPAC naming, structural isomerism, bond cleavage intermediates, and electronic effects.',
    detailedExplanation:
      'Carbon forms chains, rings, aromatic systems, and homologous series differing by –CH₂–. IUPAC functional group priority runs: –COOH > –SO₃H > –COOR > –COCl > –CONH₂ > –CN > –CHO > >C=O > –OH > –NH₂ > C=C > C≡C. Structural isomerism includes chain, position, functional, metamerism, and tautomerism. Homolytic cleavage produces free radicals (stability 3° > 2° > 1° > CH₃); heterolytic cleavage produces planar sp² carbocations (3° > 2° > 1° > CH₃) or carbanions. Permanent electronic effects include Inductive (±I, σ electrons), Resonance (±R, π electrons), and Hyperconjugation (σ–p no-bond resonance involving α-H atoms); Electromeric effect is temporary.',
    definitions: [
      { term: 'Homologous Series', meaning: 'Family of organic compounds with the same functional group where successive members differ by –CH₂– (14 u).' },
      { term: 'Electrophile (E⁺)', meaning: 'Electron-deficient species that accepts an electron pair during reaction.' },
      { term: 'Hyperconjugation', meaning: 'Permanent σ–p delocalization of C–H sigma electrons with an adjacent empty p-orbital or π system.' },
    ],
    formulas: [
      { label: 'Alcohol Series', expression: 'C_n H_{2n+1} OH' },
      { label: 'Carbocation Stability', expression: '3° > 2° > 1° > CH₃⁺', note: 'sp² planar geometry' },
    ],
    applications: [
      'Unambiguous global naming of medicines, polymers, and agrochemicals.',
      'Predicting regioselectivity and reaction speeds in organic synthesis.',
      'Explaining why tertiary carbocations rearrange rapidly during catalysis.',
    ],
    examples: [
      {
        title: 'Comparing Inductive and Resonance Effects',
        problem: 'Which type of electrons are displaced in inductive effect vs resonance effect?',
        steps: [
          'Inductive (±I) effect acts permanently along single σ bonds and fades quickly with distance.',
          'Resonance (±R) effect acts permanently through conjugated π electrons and lone pairs.',
        ],
        answer: 'Inductive → σ electrons; Resonance → π electrons',
      },
    ],
    keyPoints: [
      'A carbocation has sp² hybridization and trigonal planar geometry.',
      'Hyperconjugation involves σ–p orbital overlap (no-bond resonance).',
      'General formula of saturated monohydric alcohols is C_n H_{2n+1} OH.',
    ],
    diagramKey: 'organic-isomerism',
    diagramCaption: 'Compare structural isomers sharing the same molecular formula with distinct connectivity.',
    difficulty: 'Medium',
    published: true,
  },

  // Chapter 15: Hydrocarbons
  {
    id: 'chem-15-c1',
    chapterId: 'chem-15',
    subjectId: 'chemistry',
    order: 1,
    title: 'Alkanes, Alkenes, Alkynes & Aromaticity',
    simpleExplanation:
      'Hydrocarbons contain only carbon and hydrogen: saturated alkanes, unsaturated alkenes and alkynes, and planar conjugated aromatic rings like benzene.',
    detailedExplanation:
      'Alkanes (C_n H_{2n+2}) undergo free-radical halogenation (F₂ > Cl₂ > Br₂ > I₂; reactivity 3° > 2° > 1°), pyrolysis, and reforming. Alkenes (C_n H_{2n}) form via alcohol dehydration or dehydrohalogenation (alc. KOH, Saytzeff rule: more substituted alkene major). Unsymmetrical addition of HBr follows Markovnikov’s rule normally, and Anti-Markovnikov (Kharasch) rule with peroxides; cold dilute alkaline KMnO₄ (Baeyer’s test) decolourizes. Alkynes (C_n H_{2n−2}) have acidic terminal sp C–H bonds (HC≡CH > H₂C=CH₂ > H₃C–CH₃). Benzene (C₆H₆, equal 139 pm C–C bonds) satisfies Hückel’s (4n + 2) π electron rule (n = 1 → 6 π e⁻) and undergoes electrophilic substitution (nitration NO₂⁺, chlorination, Friedel–Crafts); –OH/–NH₂/–R/–X are o,p-directors while –NO₂/–CHO/–COOH/–CN are m-directors.',
    definitions: [
      { term: 'Markovnikov’s Rule', meaning: 'In polar HX addition to an unsymmetrical alkene, the negative part attaches to the carbon with fewer hydrogens.' },
      { term: 'Saytzeff Rule', meaning: 'During elimination, the preferred alkene is the more highly substituted (more stable) one.' },
      { term: 'Hückel’s Rule', meaning: 'Planar cyclic conjugated systems containing (4n + 2) π electrons (n = 0, 1, 2…) are aromatic.' },
    ],
    formulas: [
      { label: 'Hydrocarbon Families', expression: 'Alkanes C_nH_{2n+2} | Alkenes C_nH_{2n} | Alkynes C_nH_{2n−2}' },
      { label: 'Hückel Rule', expression: 'π electrons = 4n + 2', note: 'Benzene: n = 1 ⇒ 6 π e⁻' },
    ],
    applications: [
      'LPG, petrol, and aviation fuel derived from alkane fractions.',
      'Polyethene, PVC, and synthetic rubber produced from alkene monomers.',
      'Dyes, medicines, and polymers synthesized via aromatic substitution of benzene.',
    ],
    examples: [
      {
        title: 'Dehydrohalogenation of 1-Chloropropane',
        problem: 'Identify the organic product when 1-chloropropane is boiled with alcoholic KOH.',
        steps: [
          'Alcoholic KOH induces β-elimination (dehydrohalogenation) of HCl.',
          'CH₃–CH₂–CH₂Cl + alc. KOH → CH₃–CH=CH₂ + KCl + H₂O.',
        ],
        answer: 'Propene (CH₃–CH=CH₂)',
      },
    ],
    keyPoints: [
      'Among C₅H₁₂ isomers, straight-chain n-pentane has the highest boiling point (greatest surface area).',
      'Acetylene (ethyne) has the most acidic hydrogen due to 50% s-character of sp carbon.',
      'Lindlar’s catalyst gives cis-alkene; Na in liquid NH₃ gives trans-alkene.',
    ],
    diagramKey: 'hydrocarbons-ring',
    diagramCaption: 'Inspect benzene’s delocalized π electron cloud and Kekulé resonance structures.',
    difficulty: 'Hard',
    published: true,
  },

  // Chapter 16: Chemistry in Everyday Life
  {
    id: 'chem-16-c1',
    chapterId: 'chem-16',
    subjectId: 'chemistry',
    order: 1,
    title: 'Food Quality, Medicines & Cleansing Agents',
    simpleExplanation:
      'Chemistry preserves food, heals disease, and cleans surfaces through antioxidants, analgesics, antimicrobials, antibiotics, soaps, and biodegradable detergents.',
    detailedExplanation:
      'Cut fruits brown enzymatically (polyphenols → quinones); SO₂, vitamin C, and lemon juice slow it. Fats spoil by hydrolytic rancidity (butyric acid smell in butter) or oxidative rancidity (free-radical chain reaction). Cis/monounsaturated fats and omega-3 promote health; trans fats raise LDL. Antioxidants like vitamin E (tocopherol) and BHT slow oxidation. Medicines include analgesics/antipyretics (aspirin = acetyl salicylic acid, paracetamol), antiseptics (tincture of iodine 2–3%, chloroxylenol 4.8% w/v in Dettol, boric acid), disinfectants (phenol), and antibiotics (Ehrlich’s arsenic-based salvarsan, Fleming’s penicillin, chloramphenicol). Soaps form scum in hard water via Ca²⁺/Mg²⁺ salts, whereas synthetic detergents (anionic SLS, cationic CTAB, nonionic PEG esters) clean even in hard water via micelles.',
    definitions: [
      { term: 'Saponification', meaning: 'Alkaline hydrolysis of fats/oils (triglycerides) using NaOH or KOH to produce soap and glycerol.' },
      { term: 'Antiseptic vs Disinfectant', meaning: 'Antiseptics safely kill microbes on living tissue; disinfectants are stronger and used on non-living surfaces.' },
      { term: 'Micelle', meaning: 'Spherical cluster of soap/detergent ions with hydrophobic tails pointing inward around grease and ionic heads facing water.' },
    ],
    formulas: [
      { label: 'Aspirin Identity', expression: 'Acetyl salicylic acid (analgesic + antipyretic)' },
      { label: 'Soap Reaction', expression: 'Fat + 3NaOH → Glycerol + 3RCOONa (Soap)' },
    ],
    applications: [
      'Traditional medicinal compounds: curcumin (turmeric), eugenol (clove), cinnamaldehyde (cinnamon), gallic acid (amla).',
      'Preserving packaged snacks and cooking oils using vitamin E or BHT.',
      'Hard-water laundry cleaning using biodegradable synthetic detergents.',
    ],
    examples: [
      {
        title: 'Preventing Oxidative Rancidity',
        problem: 'Explain why antioxidants like BHT or vitamin E extend the shelf life of cooking oils.',
        steps: [
          'Oxidative rancidity is a free-radical chain reaction attacking unsaturated fatty acids.',
          'Antioxidants react preferentially with free radicals, breaking the chain.',
          'This stops formation of foul-smelling aldehydes and ketones.',
        ],
        answer: 'They interrupt free-radical oxidation of unsaturated fats.',
      },
    ],
    keyPoints: [
      'SO₂ and vitamin C slow enzymatic browning of cut fruits.',
      'Salvarsan was Paul Ehrlich’s arsenic-based antimicrobial drug.',
      'Butyric acid causes the unpleasant odour of rancid butter.',
    ],
    diagramKey: 'soap-micelle',
    diagramCaption: 'Visualize how hydrophilic ionic heads and hydrophobic tails form a cleansing micelle.',
    difficulty: 'Easy',
    published: true,
  },
];

export const CHEMISTRY_FULL_QUESTIONS: Question[] = [
  // chem-1-c1 (5 MCQs)
  {
    id: 'qc1-1', conceptId: 'chem-1-c1', chapterId: 'chem-1', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'What is the mass percentage of oxygen in water (H₂O)?',
    options: ['11.1%', '50.0%', '88.9%', '33.3%'],
    correctIndex: 2,
    explanation: 'Molar mass of H₂O is 18 g/mol; oxygen contributes 16 g/mol, so (16/18) × 100 = 88.9%.',
  },
  {
    id: 'qc1-2', conceptId: 'chem-1-c1', chapterId: 'chem-1', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'At which temperature do the Celsius and Fahrenheit scales read the exact same numerical value?',
    options: ['0°', '−40°', '−32°', '100°'],
    correctIndex: 1,
    explanation: 'Substitute °C = −40 into °F = (9/5)(−40) + 32 = −72 + 32 = −40°F.',
  },
  {
    id: 'qc1-3', conceptId: 'chem-1-c1', chapterId: 'chem-1', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'Which of the following is the SI base unit of electric current?',
    options: ['volt', 'ohm', 'ampere', 'coulomb'],
    correctIndex: 2,
    explanation: 'The seven SI base units include ampere (A) for electric current.',
  },
  {
    id: 'qc1-4', conceptId: 'chem-1-c1', chapterId: 'chem-1', subjectId: 'chemistry', difficulty: 'Medium', published: true,
    prompt: 'Which sample contains the maximum number of molecules?',
    options: ['1 g H₂', '2 g H₂', '14 g N₂', '16 g O₂'],
    correctIndex: 1,
    explanation: '2 g H₂ = 1 mol = 6.022 × 10²³ molecules; all other options represent 0.5 mol each.',
  },
  {
    id: 'qc1-5', conceptId: 'chem-1-c1', chapterId: 'chem-1', subjectId: 'chemistry', difficulty: 'Medium', published: true,
    prompt: 'How many molecules are present in 22.4 cm³ of N₂ gas at STP (molar volume 22.4 dm³)?',
    options: ['6.022 × 10²³', '6.022 × 10²⁰', '3.011 × 10²⁰', '6.022 × 10²¹'],
    correctIndex: 1,
    explanation: '22.4 cm³ = 0.0224 dm³ = 0.001 mol, giving 10⁻³ × 6.022 × 10²³ = 6.022 × 10²⁰ molecules.',
  },

  // chem-2-c1 (5 MCQs)
  {
    id: 'qc2-1', conceptId: 'chem-2-c1', chapterId: 'chem-2', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'Which of the following is NOT a quantitative observation?',
    options: ['Mass of sample is 5.2 g', 'Volume is 25.0 cm³', 'Colour of the precipitate is blue', 'Density is 1.2 g/cm³'],
    correctIndex: 2,
    explanation: 'Colour is a qualitative property because it carries no numerical measurement.',
  },
  {
    id: 'qc2-2', conceptId: 'chem-2-c1', chapterId: 'chem-2', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'How many significant figures are present in 1.50 × 10⁴?',
    options: ['2', '3', '4', '5'],
    correctIndex: 1,
    explanation: 'All non-zero digits and trailing zeros after a decimal point are significant: 1, 5, 0 (3 sig figs).',
  },
  {
    id: 'qc2-3', conceptId: 'chem-2-c1', chapterId: 'chem-2', subjectId: 'chemistry', difficulty: 'Medium', published: true,
    prompt: 'What mass of CaO is produced by completely decomposing 25 g of CaCO₃ (M = 100 g/mol)?',
    options: ['7.0 g', '14.0 g', '28.0 g', '56.0 g'],
    correctIndex: 1,
    explanation: '25 g CaCO₃ = 0.25 mol → 0.25 mol CaO × 56 g/mol = 14.0 g.',
  },
  {
    id: 'qc2-4', conceptId: 'chem-2-c1', chapterId: 'chem-2', subjectId: 'chemistry', difficulty: 'Medium', published: true,
    prompt: 'Complete combustion of 12 g of methane (CH₄) produces how many grams of water?',
    options: ['13.5 g', '18.0 g', '27.0 g', '36.0 g'],
    correctIndex: 2,
    explanation: '12 g CH₄ = 0.75 mol; CH₄ + 2O₂ → CO₂ + 2H₂O yields 1.5 mol H₂O = 1.5 × 18 = 27.0 g.',
  },
  {
    id: 'qc2-5', conceptId: 'chem-2-c1', chapterId: 'chem-2', subjectId: 'chemistry', difficulty: 'Hard', published: true,
    prompt: 'A compound contains 79.87% C and 20.13% H by mass. What is its empirical formula?',
    options: ['CH', 'CH₂', 'CH₃', 'CH₄'],
    correctIndex: 2,
    explanation: 'Moles: C = 79.87/12 = 6.66, H = 20.13/1 = 20.13. Ratio 6.66:20.13 ≈ 1:3, so CH₃.',
  },

  // chem-3-c1 (5 MCQs)
  {
    id: 'qc3-1', conceptId: 'chem-3-c1', chapterId: 'chem-3', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'Which technique separates two solids having different solubilities in the same solvent?',
    options: ['Simple distillation', 'Fractional crystallization', 'Sublimation', 'Suction filtration'],
    correctIndex: 1,
    explanation: 'Fractional crystallization exploits differing solubilities upon cooling a saturated solution.',
  },
  {
    id: 'qc3-2', conceptId: 'chem-3-c1', chapterId: 'chem-3', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'Glycerol is purified from spent lye in the soap industry by:',
    options: ['Simple distillation', 'Steam distillation', 'Distillation under reduced pressure', 'Solvent extraction'],
    correctIndex: 2,
    explanation: 'Glycerol decomposes near its normal boiling point, so lowering pressure lets it boil safely at lower temperature.',
  },
  {
    id: 'qc3-3', conceptId: 'chem-3-c1', chapterId: 'chem-3', subjectId: 'chemistry', difficulty: 'Medium', published: true,
    prompt: 'Acetone and benzene are best separated from their liquid mixture by:',
    options: ['Fractional distillation', 'Crystallization', 'Filtration', 'Decantation'],
    correctIndex: 0,
    explanation: 'Their boiling points differ by only ~24 °C (56 °C vs 80 °C), requiring a fractionating column.',
  },
  {
    id: 'qc3-4', conceptId: 'chem-3-c1', chapterId: 'chem-3', subjectId: 'chemistry', difficulty: 'Medium', published: true,
    prompt: 'Which of the following CANNOT be used to visualize colourless spots in TLC chromatography?',
    options: ['UV light', 'Iodine chamber', 'Ninhydrin spray', 'Infrared light'],
    correctIndex: 3,
    explanation: 'Standard visualization uses UV fluorescence, iodine vapour, or spraying reagents like ninhydrin — not IR light.',
  },
  {
    id: 'qc3-5', conceptId: 'chem-3-c1', chapterId: 'chem-3', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'Paper chromatography works primarily on the principle of:',
    options: ['Adsorption', 'Partition', 'Sublimation', 'Precipitation'],
    correctIndex: 1,
    explanation: 'Moisture trapped in Whatman No. 1 cellulose paper forms a liquid stationary phase for partition chromatography.',
  },

  // chem-4-c1 (5 MCQs)
  {
    id: 'qc4-1', conceptId: 'chem-4-c1', chapterId: 'chem-4', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'What is the value of Planck’s constant (h)?',
    options: ['6.626 × 10⁻³⁴ J·s', '6.022 × 10²³ J·s', '9.11 × 10⁻³¹ J·s', '3.0 × 10⁸ J·s'],
    correctIndex: 0,
    explanation: 'Planck’s constant h = 6.626 × 10⁻³⁴ J·s links photon energy to frequency (E = hν).',
  },
  {
    id: 'qc4-2', conceptId: 'chem-4-c1', chapterId: 'chem-4', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'The shape of a p-orbital is:',
    options: ['Spherical', 'Dumbbell', 'Double-dumbbell', 'Planar triangular'],
    correctIndex: 1,
    explanation: 's-orbitals are spherical, p-orbitals (l = 1) are dumbbell-shaped, and d-orbitals are mostly double-dumbbell.',
  },
  {
    id: 'qc4-3', conceptId: 'chem-4-c1', chapterId: 'chem-4', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: '“No two electrons in an atom can have the same set of all four quantum numbers.” This is:',
    options: ['Hund’s rule', 'Aufbau principle', 'Pauli exclusion principle', 'Heisenberg principle'],
    correctIndex: 2,
    explanation: 'Pauli exclusion restricts each orbital to at most two electrons with opposite spins (+½ and −½).',
  },
  {
    id: 'qc4-4', conceptId: 'chem-4-c1', chapterId: 'chem-4', subjectId: 'chemistry', difficulty: 'Medium', published: true,
    prompt: 'As the principal quantum number (n) increases, the energy gap ΔE between adjacent Bohr shells:',
    options: ['Increases', 'Decreases', 'Remains constant', 'Becomes negative'],
    correctIndex: 1,
    explanation: 'Because E_n ∝ −1/n², successive levels crowd closer together as n grows larger.',
  },
  {
    id: 'qc4-5', conceptId: 'chem-4-c1', chapterId: 'chem-4', subjectId: 'chemistry', difficulty: 'Medium', published: true,
    prompt: 'What is the ground-state valence electronic configuration of chromium (Z = 24)?',
    options: ['[Ar] 4s² 3d⁴', '[Ar] 4s¹ 3d⁵', '[Ar] 4s⁰ 3d⁶', '[Ar] 4s² 3d⁵'],
    correctIndex: 1,
    explanation: 'Promoting one 4s electron gives a symmetrical, extra-stable half-filled 3d⁵ subshell.',
  },

  // chem-5-c1 (5 MCQs)
  {
    id: 'qc5-1', conceptId: 'chem-5-c1', chapterId: 'chem-5', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'Which molecule has a linear geometry?',
    options: ['H₂O', 'NH₃', 'CO₂', 'CH₄'],
    correctIndex: 2,
    explanation: 'CO₂ (O=C=O) has 2 bond pairs and 0 lone pairs on carbon, giving a 180° linear shape.',
  },
  {
    id: 'qc5-2', conceptId: 'chem-5-c1', chapterId: 'chem-5', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'Which order correctly represents decreasing bond/interaction strength?',
    options: ['H-bond > covalent > van der Waals', 'covalent > H-bond > van der Waals', 'van der Waals > H-bond > covalent', 'covalent > van der Waals > H-bond'],
    correctIndex: 1,
    explanation: 'True covalent bonds (~200–400 kJ/mol) are far stronger than hydrogen bonds (~20–40 kJ/mol) and van der Waals forces.',
  },
  {
    id: 'qc5-3', conceptId: 'chem-5-c1', chapterId: 'chem-5', subjectId: 'chemistry', difficulty: 'Medium', published: true,
    prompt: 'Which theory explains why the O₂ molecule is paramagnetic?',
    options: ['Octet rule', 'VSEPR theory', 'Molecular Orbital Theory (MOT)', 'Fajans rules'],
    correctIndex: 2,
    explanation: 'MOT places two unpaired electrons in degenerate π*2p antibonding orbitals, explaining O₂ paramagnetism.',
  },
  {
    id: 'qc5-4', conceptId: 'chem-5-c1', chapterId: 'chem-5', subjectId: 'chemistry', difficulty: 'Medium', published: true,
    prompt: 'Which of the following molecules has the smallest bond angle?',
    options: ['CO₂', 'BF₃', 'NH₃', 'H₂O'],
    correctIndex: 3,
    explanation: 'H₂O has two lone pairs compressing the H–O–H angle down to 104°35′ (vs NH₃ 107°18′, BF₃ 120°, CO₂ 180°).',
  },
  {
    id: 'qc5-5', conceptId: 'chem-5-c1', chapterId: 'chem-5', subjectId: 'chemistry', difficulty: 'Hard', published: true,
    prompt: 'Which statement accurately describes the CO₂ molecule?',
    options: ['Non-polar bonds, polar molecule', 'Polar bonds, non-polar molecule', 'Polar bonds, polar molecule', 'Ionic bonds, linear shape'],
    correctIndex: 1,
    explanation: 'Each C=O bond is polar, but the two equal opposite dipoles cancel out linearly (net μ = 0).',
  },

  // chem-6-c1 (5 MCQs)
  {
    id: 'qc6-1', conceptId: 'chem-6-c1', chapterId: 'chem-6', subjectId: 'chemistry', difficulty: 'Medium', published: true,
    prompt: 'What are the oxidation numbers of the two chlorine atoms in bleaching powder (CaOCl₂)?',
    options: ['−1 and −1', '+1 and +1', '−1 and +1', '0 and −1'],
    correctIndex: 2,
    explanation: 'Written as Ca(OCl)Cl, the hypochlorite chlorine is +1 and the chloride ion is −1.',
  },
  {
    id: 'qc6-2', conceptId: 'chem-6-c1', chapterId: 'chem-6', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'Which of the following is NOT a redox reaction?',
    options: ['2Mg + O₂ → 2MgO', 'Zn + CuSO₄ → ZnSO₄ + Cu', 'BaCl₂ + H₂SO₄ → BaSO₄ + 2HCl', 'Sn²⁺ + 2Fe³⁺ → Sn⁴⁺ + 2Fe²⁺'],
    correctIndex: 2,
    explanation: 'Precipitation of BaSO₄ is double displacement with no change in any oxidation number.',
  },
  {
    id: 'qc6-3', conceptId: 'chem-6-c1', chapterId: 'chem-6', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'What is the oxidation number of carbon in carbonic acid (H₂CO₃)?',
    options: ['+2', '+4', '−2', '+6'],
    correctIndex: 1,
    explanation: '2(+1) + C + 3(−2) = 0 ⇒ C = +4.',
  },
  {
    id: 'qc6-4', conceptId: 'chem-6-c1', chapterId: 'chem-6', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'Which halogen ALWAYS exhibits an oxidation state of −1 in all its compounds?',
    options: ['Chlorine', 'Bromine', 'Iodine', 'Fluorine'],
    correctIndex: 3,
    explanation: 'Fluorine is the most electronegative element (4.0) and never takes a positive oxidation state.',
  },
  {
    id: 'qc6-5', conceptId: 'chem-6-c1', chapterId: 'chem-6', subjectId: 'chemistry', difficulty: 'Hard', published: true,
    prompt: 'Elements A (+2), B (+5), and C (−2) combine to form a neutral compound. What is its likely formula?',
    options: ['A₂(BC₄)₃', 'A₃(BC₄)₂', 'A(BC₃)₂', 'A₂BC₄'],
    correctIndex: 1,
    explanation: 'In BC₄³⁻, (+5) + 4(−2) = −3. Balancing A²⁺ with BC₄³⁻ gives A₃(BC₄)₂.',
  },

  // chem-7-c1 (5 MCQs)
  {
    id: 'qc7-1', conceptId: 'chem-7-c1', chapterId: 'chem-7', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'Which order correctly ranks decreasing metallic character?',
    options: ['B > Al > Mg > K', 'K > Mg > Al > B', 'Mg > K > Al > B', 'K > Al > Mg > B'],
    correctIndex: 1,
    explanation: 'Metallic character increases down a group and decreases across a period from left to right.',
  },
  {
    id: 'qc7-2', conceptId: 'chem-7-c1', chapterId: 'chem-7', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'The period number of an element in the modern periodic table equals its:',
    options: ['Valency', 'Principal quantum number (n) of outer shell', 'Neutron count', 'Mass number'],
    correctIndex: 1,
    explanation: 'Each new period begins when electrons start filling a higher principal energy shell n.',
  },
  {
    id: 'qc7-3', conceptId: 'chem-7-c1', chapterId: 'chem-7', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'Elements with general outer electronic configuration ns² np⁵ belong to:',
    options: ['Noble gases (Group 18)', 'Halogens (Group 17)', 'Chalcogens (Group 16)', 'Alkali metals (Group 1)'],
    correctIndex: 1,
    explanation: '7 valence electrons (ns² np⁵) characterize the halogens in Group 17.',
  },
  {
    id: 'qc7-4', conceptId: 'chem-7-c1', chapterId: 'chem-7', subjectId: 'chemistry', difficulty: 'Medium', published: true,
    prompt: 'Which pair of atomic numbers represents elements BOTH belonging to the s-block?',
    options: ['3, 12', '7, 15', '13, 31', '26, 29'],
    correctIndex: 0,
    explanation: 'Z = 3 is lithium (Group 1, [He]2s¹) and Z = 12 is magnesium (Group 2, [Ne]3s²); both are s-block.',
  },
  {
    id: 'qc7-5', conceptId: 'chem-7-c1', chapterId: 'chem-7', subjectId: 'chemistry', difficulty: 'Medium', published: true,
    prompt: 'Which element has the most negative electron gain enthalpy in the periodic table?',
    options: ['Fluorine', 'Chlorine', 'Oxygen', 'Neon'],
    correctIndex: 1,
    explanation: 'Chlorine’s larger 3p shell suffers less inter-electronic repulsion than fluorine’s compact 2p shell.',
  },

  // chem-8-c1 (5 MCQs)
  {
    id: 'qc8-1', conceptId: 'chem-8-c1', chapterId: 'chem-8', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'Which isotope of hydrogen is radioactive and unstable?',
    options: ['Protium (¹H)', 'Deuterium (²H)', 'Tritium (³H)', 'Heavy hydrogen'],
    correctIndex: 2,
    explanation: 'Tritium (³H) undergoes beta decay with a half-life of about 12.4 years.',
  },
  {
    id: 'qc8-2', conceptId: 'chem-8-c1', chapterId: 'chem-8', subjectId: 'chemistry', difficulty: 'Medium', published: true,
    prompt: 'Which chloride acts as a covalent Lewis acid?',
    options: ['NaCl', 'KCl', 'BeCl₂', 'BaCl₂'],
    correctIndex: 2,
    explanation: 'Anhydrous BeCl₂ is covalent and electron-deficient, readily accepting lone pairs.',
  },
  {
    id: 'qc8-3', conceptId: 'chem-8-c1', chapterId: 'chem-8', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'Magnesium shows a diagonal relationship with which Period 2 element?',
    options: ['Be', 'Li', 'B', 'Na'],
    correctIndex: 1,
    explanation: 'Li and Mg share similar charge density, forming covalent organometallic compounds and nitrides.',
  },
  {
    id: 'qc8-4', conceptId: 'chem-8-c1', chapterId: 'chem-8', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'Washing soda (Na₂CO₃·10H₂O) is manufactured industrially by the:',
    options: ['Haber process', 'Contact process', 'Solvay process', 'Ostwald process'],
    correctIndex: 2,
    explanation: 'The Solvay ammonia-soda process produces sodium carbonate from brine, ammonia, and limestone.',
  },
  {
    id: 'qc8-5', conceptId: 'chem-8-c1', chapterId: 'chem-8', subjectId: 'chemistry', difficulty: 'Medium', published: true,
    prompt: 'Alkali metals dissolve in liquid ammonia to give a deep blue conducting solution due to:',
    options: ['Metal hydrides', 'Ammoniated electrons', 'Formation of N₂ gas', 'Precipitation of amide'],
    correctIndex: 1,
    explanation: 'Solvated/ammoniated electrons absorb red light, imparting deep blue colour and high electrical conductivity.',
  },

  // chem-9-c1 (5 MCQs)
  {
    id: 'qc9-1', conceptId: 'chem-9-c1', chapterId: 'chem-9', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'Which of the following is NOT an allotrope of carbon?',
    options: ['Diamond', 'Graphite', 'Fullerene (C₆₀)', 'Emerald'],
    correctIndex: 3,
    explanation: 'Emerald is a silicate gemstone (beryl), whereas diamond, graphite, and fullerene are carbon allotropes.',
  },
  {
    id: 'qc9-2', conceptId: 'chem-9-c1', chapterId: 'chem-9', subjectId: 'chemistry', difficulty: 'Medium', published: true,
    prompt: 'Which compound is popularly known as “inorganic graphite”?',
    options: ['Silicon dioxide (SiO₂)', 'Boron nitride (BN)', 'Aluminium chloride (AlCl₃)', 'Borax'],
    correctIndex: 1,
    explanation: 'Hexagonal boron nitride (BN) has layered hexagonal rings structurally analogous to graphite.',
  },
  {
    id: 'qc9-3', conceptId: 'chem-9-c1', chapterId: 'chem-9', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'Why is Pb²⁺ more stable than Pb⁴⁺ in Group 14?',
    options: ['Catenation', 'Inert pair effect', 'Resonance', 'Hydrogen bonding'],
    correctIndex: 1,
    explanation: 'Poor shielding by 4f/5d electrons keeps the 6s² pair reluctant to bond (inert pair effect).',
  },
  {
    id: 'qc9-4', conceptId: 'chem-9-c1', chapterId: 'chem-9', subjectId: 'chemistry', difficulty: 'Medium', published: true,
    prompt: 'Diborane (B₂H₆) contains two bridging B–H–B bonds known as:',
    options: ['Ionic bonds', '3c–2e banana bonds', 'Double covalent bonds', 'Metallic bonds'],
    correctIndex: 1,
    explanation: 'Each bridging H shares 2 electrons across 3 atoms (B–H–B), forming electron-deficient banana bonds.',
  },
  {
    id: 'qc9-5', conceptId: 'chem-9-c1', chapterId: 'chem-9', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'The Haber process is used for industrial synthesis of:',
    options: ['Nitric acid', 'Ammonia', 'Sulphuric acid', 'Phosphoric acid'],
    correctIndex: 1,
    explanation: 'Haber process combines N₂ and 3H₂ directly into 2NH₃ over an iron catalyst.',
  },

  // chem-10-c1 (5 MCQs)
  {
    id: 'qc10-1', conceptId: 'chem-10-c1', chapterId: 'chem-10', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'What is the CGS unit of coefficient of viscosity (η)?',
    options: ['dyne/cm', 'poise', 'pascal', 'bar'],
    correctIndex: 1,
    explanation: 'Viscosity is measured in poise (1 poise = 0.1 kg·m⁻¹·s⁻¹).',
  },
  {
    id: 'qc10-2', conceptId: 'chem-10-c1', chapterId: 'chem-10', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'For 2 moles of an ideal gas, the ideal gas equation takes the form:',
    options: ['PV = RT', 'PV = 2RT', '2PV = RT', 'PV = R/2T'],
    correctIndex: 1,
    explanation: 'Substituting n = 2 into PV = nRT directly yields PV = 2RT.',
  },
  {
    id: 'qc10-3', conceptId: 'chem-10-c1', chapterId: 'chem-10', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'Intermolecular forces of attraction in an ideal gas are assumed to be:',
    options: ['Very strong', 'Moderate', 'Negligible (zero)', 'Repulsive only'],
    correctIndex: 2,
    explanation: 'Kinetic Molecular Theory assumes zero intermolecular attraction in an ideal gas.',
  },
  {
    id: 'qc10-4', conceptId: 'chem-10-c1', chapterId: 'chem-10', subjectId: 'chemistry', difficulty: 'Medium', published: true,
    prompt: 'A gas occupies 22.4 dm³ at 105 kPa. At constant temperature, what is its volume when pressure doubles to 210 kPa?',
    options: ['44.8 dm³', '22.4 dm³', '11.2 dm³', '5.6 dm³'],
    correctIndex: 2,
    explanation: 'By Boyle’s law (P₁V₁ = P₂V₂), doubling pressure halves volume: 22.4 / 2 = 11.2 dm³.',
  },
  {
    id: 'qc10-5', conceptId: 'chem-10-c1', chapterId: 'chem-10', subjectId: 'chemistry', difficulty: 'Medium', published: true,
    prompt: 'As the temperature of a liquid increases, its viscosity generally:',
    options: ['Increases', 'Decreases', 'Remains constant', 'Becomes infinite'],
    correctIndex: 1,
    explanation: 'Higher thermal energy overcomes intermolecular drag, allowing layers to slide past more easily.',
  },

  // chem-11-c1 (5 MCQs)
  {
    id: 'qc11-1', conceptId: 'chem-11-c1', chapterId: 'chem-11', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'The size of colloidal particles generally lies between:',
    options: ['10⁻¹² m and 10⁻¹⁰ m', '10⁻⁹ m and 10⁻⁶ m', '10⁻⁵ m and 10⁻³ m', '10⁻³ m and 10⁻¹ m'],
    correctIndex: 1,
    explanation: 'Standard colloidal dispersions span roughly 1 nm to 1000 nm (10⁻⁹ m to 10⁻⁶ m).',
  },
  {
    id: 'qc11-2', conceptId: 'chem-11-c1', chapterId: 'chem-11', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'Gum dispersed in water forms which type of colloid?',
    options: ['Lyophobic sol', 'Lyophilic sol', 'Gel', 'Aerosol'],
    correctIndex: 1,
    explanation: 'Gum strongly attracts water, forming a stable, reversible lyophilic sol.',
  },
  {
    id: 'qc11-3', conceptId: 'chem-11-c1', chapterId: 'chem-11', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'In the Haber synthesis of ammonia, K₂O acts as a:',
    options: ['Catalytic poison', 'Promoter', 'Reactant', 'Adsorbate'],
    correctIndex: 1,
    explanation: 'K₂O and Al₂O₃ act as promoters that enhance the activity of the iron catalyst.',
  },
  {
    id: 'qc11-4', conceptId: 'chem-11-c1', chapterId: 'chem-11', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'Fruit jam is an everyday example of a:',
    options: ['Foam', 'Gel', 'Solid aerosol', 'Emulsion'],
    correctIndex: 1,
    explanation: 'A liquid trapped inside a solid network forms a semi-rigid gel like fruit jam or jelly.',
  },
  {
    id: 'qc11-5', conceptId: 'chem-11-c1', chapterId: 'chem-11', subjectId: 'chemistry', difficulty: 'Medium', published: true,
    prompt: 'According to the Hardy–Schulze rule, which ion has the highest coagulating power for a negative sol?',
    options: ['Na⁺', 'Ba²⁺', 'Al³⁺', 'Cl⁻'],
    correctIndex: 2,
    explanation: 'Al³⁺ carries the highest positive valency (+3), so it neutralizes negative sols most efficiently.',
  },

  // chem-12-c1 (5 MCQs)
  {
    id: 'qc12-1', conceptId: 'chem-12-c1', chapterId: 'chem-12', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'The equilibrium H₂O(l) ⇌ H⁺(aq) + OH⁻(aq) is best described as:',
    options: ['Static', 'Dynamic', 'Irreversible', 'Heterogeneous'],
    correctIndex: 1,
    explanation: 'Dissociation and recombination occur continuously at equal rates.',
  },
  {
    id: 'qc12-2', conceptId: 'chem-12-c1', chapterId: 'chem-12', subjectId: 'chemistry', difficulty: 'Medium', published: true,
    prompt: 'For the exothermic equilibrium A ⇌ 2B + Heat, the amount of A will increase if we:',
    options: ['Decrease temperature', 'Increase temperature', 'Remove B continuously', 'Add a catalyst'],
    correctIndex: 1,
    explanation: 'Raising temperature favours the endothermic reverse reaction, shifting left to form more A.',
  },
  {
    id: 'qc12-3', conceptId: 'chem-12-c1', chapterId: 'chem-12', subjectId: 'chemistry', difficulty: 'Medium', published: true,
    prompt: 'In Cl₂(g) + 2NO(g) ⇌ 2NOCl(g), which change increases the yield of NOCl?',
    options: ['Removing Cl₂', 'Adding more Cl₂', 'Adding a catalyst', 'Decreasing pressure'],
    correctIndex: 1,
    explanation: 'Adding reactant Cl₂ shifts the equilibrium forward toward NOCl.',
  },
  {
    id: 'qc12-4', conceptId: 'chem-12-c1', chapterId: 'chem-12', subjectId: 'chemistry', difficulty: 'Medium', published: true,
    prompt: 'For the reaction A(g) + B(g) ⇌ 2C(g) + D(g), how are K_p and K_c related?',
    options: ['K_p = K_c', 'K_p = K_c · RT', 'K_p = K_c / RT', 'K_p = K_c · (RT)²'],
    correctIndex: 1,
    explanation: 'Δn = (2 + 1) − (1 + 1) = +1, so K_p = K_c (RT)¹ = K_c · RT.',
  },
  {
    id: 'qc12-5', conceptId: 'chem-12-c1', chapterId: 'chem-12', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'Which single factor changes the numerical value of the equilibrium constant K_c?',
    options: ['Concentration', 'Pressure', 'Catalyst', 'Temperature'],
    correctIndex: 3,
    explanation: 'Only a change in temperature alters the numerical value of K_c or K_p.',
  },

  // chem-13-c1 (5 MCQs)
  {
    id: 'qc13-1', conceptId: 'chem-13-c1', chapterId: 'chem-13', subjectId: 'chemistry', difficulty: 'Medium', published: true,
    prompt: 'Identify the missing nuclide in: ²⁷₁₃Al + ⁴₂He → ? + ¹₀n',
    options: ['³⁰₁₄Si', '³⁰₁₅P', '³¹₁₅P', '²⁸₁₄Si'],
    correctIndex: 1,
    explanation: 'Conserving mass (27+4 = 30+1) and atomic number (13+2 = 15+0) gives ³⁰₁₅P.',
  },
  {
    id: 'qc13-2', conceptId: 'chem-13-c1', chapterId: 'chem-13', subjectId: 'chemistry', difficulty: 'Medium', published: true,
    prompt: 'The half-life of ⁶⁰Co is 5.27 years. Its decay constant λ is approximately:',
    options: ['0.066 y⁻¹', '0.132 y⁻¹', '0.693 y⁻¹', '3.65 y⁻¹'],
    correctIndex: 1,
    explanation: 'λ = 0.693 / t½ = 0.693 / 5.27 ≈ 0.132 y⁻¹.',
  },
  {
    id: 'qc13-3', conceptId: 'chem-13-c1', chapterId: 'chem-13', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'Which radioisotope is commonly used in the treatment of leukemia?',
    options: ['¹⁴C', '³²P', '⁵⁹Fe', '²³⁵U'],
    correctIndex: 1,
    explanation: 'Phosphorus-32 (³²P) beta radiation targets rapidly dividing bone-marrow cells in leukemia.',
  },
  {
    id: 'qc13-4', conceptId: 'chem-13-c1', chapterId: 'chem-13', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'The process in which two light nuclei combine to form a heavier nucleus is:',
    options: ['Nuclear fission', 'Nuclear fusion', 'Radioactive decay', 'Transmutation'],
    correctIndex: 1,
    explanation: 'Nuclear fusion powers the Sun and stars by fusing light hydrogen isotopes into helium.',
  },
  {
    id: 'qc13-5', conceptId: 'chem-13-c1', chapterId: 'chem-13', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'Which nucleus has the maximum binding energy per nucleon (8.79 MeV)?',
    options: ['⁴He', '⁵⁶Fe', '²³⁵U', '²⁰⁸Pb'],
    correctIndex: 1,
    explanation: 'Iron-56 sits at the peak of the nuclear binding energy curve (~8.79 MeV/nucleon).',
  },

  // chem-14-c1 (5 MCQs)
  {
    id: 'qc14-1', conceptId: 'chem-14-c1', chapterId: 'chem-14', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'Which statement correctly distinguishes inductive and resonance effects?',
    options: ['Inductive moves π e⁻; resonance moves σ e⁻', 'Inductive moves σ e⁻; resonance moves π e⁻', 'Both are temporary effects', 'Neither affects bond polarity'],
    correctIndex: 1,
    explanation: 'Inductive effect permanently polarizes σ electrons, while resonance permanently delocalizes π electrons.',
  },
  {
    id: 'qc14-2', conceptId: 'chem-14-c1', chapterId: 'chem-14', subjectId: 'chemistry', difficulty: 'Medium', published: true,
    prompt: 'Hyperconjugation involves delocalization through overlap of:',
    options: ['p–p orbitals', 'σ–p orbitals', 's–s orbitals', 'd–d orbitals'],
    correctIndex: 1,
    explanation: 'Adjacent C–H σ electrons delocalize into an empty p-orbital or π orbital (σ–p overlap).',
  },
  {
    id: 'qc14-3', conceptId: 'chem-14-c1', chapterId: 'chem-14', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'What is the hybridization and geometry of a carbocation?',
    options: ['sp³, tetrahedral', 'sp², trigonal planar', 'sp, linear', 'sp³, pyramidal'],
    correctIndex: 1,
    explanation: 'A positively charged carbon has 3 bond pairs and an empty p-orbital: sp² trigonal planar.',
  },
  {
    id: 'qc14-4', conceptId: 'chem-14-c1', chapterId: 'chem-14', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'Which general formula represents the homologous series of saturated monohydric alcohols?',
    options: ['C_n H_{2n} O', 'C_n H_{2n+1} OH', 'C_n H_{2n−2} OH', 'C_n H_{2n+2} O₂'],
    correctIndex: 1,
    explanation: 'Replacing one H of an alkane C_n H_{2n+2} with –OH yields C_n H_{2n+1} OH.',
  },
  {
    id: 'qc14-5', conceptId: 'chem-14-c1', chapterId: 'chem-14', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'Among alkyl carbocations, which stability order is correct?',
    options: ['CH₃⁺ > 1° > 2° > 3°', '3° > 2° > 1° > CH₃⁺', '2° > 3° > 1° > CH₃⁺', '1° > 2° > 3° > CH₃⁺'],
    correctIndex: 1,
    explanation: 'Tertiary carbocations gain maximum stabilization from +I effect and hyperconjugation (9 α-H atoms).',
  },

  // chem-15-c1 (5 MCQs)
  {
    id: 'qc15-1', conceptId: 'chem-15-c1', chapterId: 'chem-15', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'Which pentane isomer has the highest boiling point?',
    options: ['n-pentane', 'isopentane', 'neopentane', 'All have identical boiling points'],
    correctIndex: 0,
    explanation: 'Straight-chain n-pentane has the largest surface area and strongest London dispersion forces.',
  },
  {
    id: 'qc15-2', conceptId: 'chem-15-c1', chapterId: 'chem-15', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'Which hydrocarbon contains the most acidic hydrogen?',
    options: ['Ethane', 'Ethene', 'Acetylene (Ethyne)', 'Propane'],
    correctIndex: 2,
    explanation: 'Terminal sp carbon in acetylene has 50% s-character, drawing electrons tightly so H⁺ can dissociate.',
  },
  {
    id: 'qc15-3', conceptId: 'chem-15-c1', chapterId: 'chem-15', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'What is the main organic product when 1-chloropropane is boiled with alcoholic KOH?',
    options: ['Propan-1-ol', 'Propene', 'Propyne', 'Propane'],
    correctIndex: 1,
    explanation: 'Alcoholic KOH drives β-elimination of HCl to form propene (CH₃–CH=CH₂).',
  },
  {
    id: 'qc15-4', conceptId: 'chem-15-c1', chapterId: 'chem-15', subjectId: 'chemistry', difficulty: 'Medium', published: true,
    prompt: 'HBr adds to propene in the presence of organic peroxide to yield mainly:',
    options: ['2-bromopropane', '1-bromopropane', '1,2-dibromopropane', 'Propane'],
    correctIndex: 1,
    explanation: 'Peroxide (Kharasch) effect reverses regiochemistry via free radicals, giving anti-Markovnikov 1-bromopropane.',
  },
  {
    id: 'qc15-5', conceptId: 'chem-15-c1', chapterId: 'chem-15', subjectId: 'chemistry', difficulty: 'Medium', published: true,
    prompt: 'Which reagent distinguishes alkenes from alkanes via Baeyer’s test?',
    options: ['Alcoholic KOH', 'Cold dilute alkaline KMnO₄', 'Concentrated H₂SO₄', 'Red-hot iron tube'],
    correctIndex: 1,
    explanation: 'Alkenes decolourize purple cold dilute alkaline KMnO₄ (forming vicinal diols).',
  },

  // chem-16-c1 (5 MCQs)
  {
    id: 'qc16-1', conceptId: 'chem-16-c1', chapterId: 'chem-16', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'Oxidative rancidity of unsaturated fats proceeds through a:',
    options: ['Ionic condensation', 'Free-radical chain reaction', 'Neutralization', 'Sublimation'],
    correctIndex: 1,
    explanation: 'Atmospheric oxygen initiates free-radical cleavage of double bonds, forming foul-smelling products.',
  },
  {
    id: 'qc16-2', conceptId: 'chem-16-c1', chapterId: 'chem-16', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'Saponification is defined as the:',
    options: ['Acidic hydrolysis of sugars', 'Alkaline hydrolysis of fats/oils', 'Hydrogenation of alkenes', 'Fermentation of starch'],
    correctIndex: 1,
    explanation: 'Heating triglycerides with NaOH/KOH yields glycerol and soap salts.',
  },
  {
    id: 'qc16-3', conceptId: 'chem-16-c1', chapterId: 'chem-16', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'Chemically, aspirin is known as:',
    options: ['Paracetamol', 'Acetyl salicylic acid', 'Chloroxylenol', 'Methyl salicylate'],
    correctIndex: 1,
    explanation: 'Aspirin is acetyl salicylic acid, widely used as an analgesic and antipyretic.',
  },
  {
    id: 'qc16-4', conceptId: 'chem-16-c1', chapterId: 'chem-16', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'Which arsenic-based drug discovered by Paul Ehrlich was the first effective syphilis treatment?',
    options: ['Penicillin', 'Salvarsan', 'Chloramphenicol', 'Prontosil'],
    correctIndex: 1,
    explanation: 'Salvarsan (arsphenamine) pioneered targeted chemotherapy.',
  },
  {
    id: 'qc16-5', conceptId: 'chem-16-c1', chapterId: 'chem-16', subjectId: 'chemistry', difficulty: 'Easy', published: true,
    prompt: 'Which chemical is commonly used to slow enzymatic browning in cut fruits?',
    options: ['SO₂', 'NaCl', 'CH₄', 'FeSO₄'],
    correctIndex: 0,
    explanation: 'Sulphur dioxide (SO₂), vitamin C, and lemon juice inhibit polyphenol oxidase browning.',
  },
];
