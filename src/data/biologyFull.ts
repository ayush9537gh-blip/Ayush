import type { Concept, Question } from '../types';

/**
 * Complete Class XI Biology curriculum verified from the uploaded
 * Maharashtra State Board (Balbharati) English Medium textbook (16 chapters).
 */
export const BIOLOGY_FULL_CONCEPTS: Concept[] = [
  // Chapter 1: Living World
  {
    id: 'bio-1-c1',
    chapterId: 'bio-1',
    subjectId: 'biology',
    order: 1,
    title: 'Characteristics of Life & Taxonomic Aids',
    simpleExplanation:
      'Living organisms perform metabolism, internal growth, ageing, and responsiveness (irritability). Biologists preserve and identify biodiversity using herbaria, botanical gardens, museums, zoos, keys, and biodiversity parks.',
    detailedExplanation:
      'Life exhibits metabolism (catabolism + anabolism), intrinsic growth (from within), ageing, and irritability/responsiveness to stimuli. Reproduction is a common feature but NOT an all-inclusive defining property because mules and sterile worker bees cannot reproduce. Taxonomic aids preserve knowledge: Herbaria store dried, pressed plant sheets (term by Tournefort; initiated by Luca Ghini in 1543 at Pisa; Kew holds over 7 million sheets). Botanical gardens maintain living plants in vivo. Museums preserve specimens in 10–40% formalin or by taxidermy. Zoological parks conserve animals ex-situ. Biodiversity parks (like Late Uttamrao Patil Biodiversity Park at Gureghar, Mahabaleshwar) conserve regional ecosystems in situ. Analytical keys identify specimens using contrasting character pairs (leads). Flora, monographs, manuals, and catalogues document taxonomy, while sacred groves (devrai) protect forests culturally.',
    definitions: [
      { term: 'Metabolism', meaning: 'Sum total of all biochemical reactions occurring inside a living cell (anabolism + catabolism).' },
      { term: 'Herbarium', meaning: 'Collection of dried, pressed, and mounted plant specimens on standard sheets with label data for reference.' },
      { term: 'Key', meaning: 'Analytical taxonomic aid using pairs of contrasting statements (leads) to identify unknown organisms.' },
      { term: 'Sacred Grove (Devrai)', meaning: 'Traditional community-protected forest patch preserving native biodiversity.' },
    ],
    formulas: [
      { label: 'Metabolism', expression: 'Metabolism = Anabolism (building) + Catabolism (breaking)' },
      { label: 'Formalin Preservative', expression: '10–40% Formalin solution in biological museums' },
    ],
    applications: [
      'Rapid field identification of medicinal plants and crop pests using taxonomic keys.',
      'Studying seasonal plants year-round inside laboratories via herbarium sheets.',
      'Ex-situ breeding of endangered fauna inside regulated zoological parks.',
    ],
    examples: [
      {
        title: 'Why Reproduction Is Not Universal to All Living Beings',
        problem: 'Explain why metabolism and irritability define life better than reproduction.',
        steps: [
          'Healthy living organisms such as mules, sterile worker honeybees, and infertile couples cannot reproduce.',
          'Yet every living cell carries out metabolism and responds to environmental stimuli (irritability).',
        ],
        answer: 'Metabolism and irritability occur in all living organisms without exception.',
      },
    ],
    keyPoints: [
      'Decay is NOT a characteristic property of living organisms.',
      'Dr. S. P. Agharkar founded significant botanical research in Pune (ARI).',
      'Kew Royal Botanic Gardens houses over 30,000 living species and 7 million+ herbarium sheets.',
    ],
    diagramKey: 'living-world-aids',
    diagramCaption: 'Compare key taxonomic aids — herbaria, botanical gardens, museums, and biodiversity parks.',
    difficulty: 'Easy',
    published: true,
  },

  // Chapter 2: Systematics of Living Organisms
  {
    id: 'bio-2-c1',
    chapterId: 'bio-2',
    subjectId: 'biology',
    order: 1,
    title: 'Taxonomy, Whittaker’s Five Kingdoms & Acellular Agents',
    simpleExplanation:
      'Systematics classifies Earth’s diversity using Carl Linnaeus’s binomial nomenclature and R. H. Whittaker’s five-kingdom system: Monera, Protista, Fungi, Plantae, and Animalia.',
    detailedExplanation:
      'G. Simpson (1961) defined systematics; A. P. de Candolle coined taxonomy. Taxonomic hierarchy proceeds: Kingdom → Division/Phylum → Class → Order → Family → Genus → Species (taxon coined by H. J. Lam, 1948). Carl Woese (1990) introduced 3 domains (Archaea, Bacteria, Eukarya). Whittaker (1969) proposed 5 kingdoms: Monera (prokaryotic, peptidoglycan cell wall, 70S ribosomes, nucleoid, plasmids; Archaebacteria, Eubacteria including Nostoc heterocysts, Mycoplasma lacking cell wall), Protista (unicellular eukaryotes: diatoms, Amoeba, Paramoecium, Plasmodium sporozoan, Gonyaulax dinoflagellate causing red tide, Euglena), Fungi (chitin cell wall; Phycomycetes, Ascomycetes, Basidiomycetes, Deuteromycetes), Plantae, and Animalia. Lichens combine a phycobiont (alga) and mycobiont (fungus) and indicate clean air. Acellular entities include Viruses (protein capsid + DNA/RNA, crystallized by Stanley), Viroids (T. O. Diener 1971, naked ssRNA without protein coat), and Prions (misfolded infectious proteins).',
    definitions: [
      { term: 'Binomial Nomenclature', meaning: 'Two-word scientific naming system (Genus + species) standardized by Linnaeus in Species Plantarum (1753).' },
      { term: 'Viroid', meaning: 'Infectious low-molecular-weight single-stranded RNA lacking a protein capsid (discovered by T. O. Diener).' },
      { term: 'Lichen', meaning: 'Symbiotic association between a photosynthetic alga (phycobiont) and a fungus (mycobiont).' },
    ],
    formulas: [
      { label: 'Taxonomic Hierarchy', expression: 'Kingdom > Division/Phylum > Class > Order > Family > Genus > Species' },
      { label: 'Examples', expression: 'China-rose: Hibiscus rosa-sinensis  |  Cobra: Naja naja' },
    ],
    applications: [
      'Using DNA barcoding to identify cryptic species and stop wildlife smuggling.',
      'Monitoring SO₂ air pollution using sensitive lichen populations.',
      'Producing antibiotics (Penicillium) and baker’s yeast (Saccharomyces) from Ascomycetes.',
    ],
    examples: [
      {
        title: 'Distinguishing Viruses, Viroids, and Prions',
        problem: 'Which acellular pathogen consists purely of naked single-stranded RNA without a protein coat?',
        steps: [
          'Viruses contain nucleic acid enclosed inside a protein capsid.',
          'Prions consist purely of abnormally folded infectious proteins.',
          'Viroids (e.g., potato spindle tuber disease) are circular ssRNA without a capsid.',
        ],
        answer: 'Viroids (discovered by T. O. Diener, 1971)',
      },
    ],
    keyPoints: [
      'Red tide in marine waters is caused by toxic blooms of dinoflagellates (Gonyaulax).',
      'Plasmodium (malaria parasite) belongs to sporozoan protists.',
      'Cyanobacteria (blue-green algae) are autotrophic, NOT heterotrophic.',
    ],
    diagramKey: 'five-kingdoms',
    diagramCaption: 'Trace Whittaker’s five-kingdom hierarchy by cell type, body plan, and nutrition.',
    difficulty: 'Medium',
    published: true,
  },

  // Chapter 3: Kingdom Plantae
  {
    id: 'bio-3-c1',
    chapterId: 'bio-3',
    subjectId: 'biology',
    order: 1,
    title: 'Algae, Bryophytes, Pteridophytes, Gymnosperms & Angiosperms',
    simpleExplanation:
      'Kingdom Plantae ranges from aquatic algae and amphibious bryophytes to vascular pteridophytes, naked-seeded gymnosperms, and flowering angiosperms.',
    detailedExplanation:
      'Cryptogams (spore-bearing: Thallophyta/Algae, Bryophyta, Pteridophyta) contrast with Phanerogams (seed-bearing: Gymnosperms, Angiosperms). Algae divide into Chlorophyceae (Chl a, b; starch; Spirogyra), Phaeophyceae (Chl a, c, fucoxanthin; mannitol/laminarin; Laminaria), and Rhodophyceae (Chl a, d, phycoerythrin; Floridean starch; agar-agar from Gracilaria/Gelidium). Bryophytes (“amphibians of the plant kingdom”) need water for fertilization and have a dominant haploid gametophyte with a dependent sporophyte. Pteridophytes are the first vascular land plants with a dominant diploid sporophyte (Selaginella, Nephrolepis, Equisetum). Gymnosperms bear naked seeds (Cycas coralloid roots, Pinus mycorrhizae, Ginkgo biloba living fossil, Sequoia sempervirens tallest tree at 366 ft). Angiosperms bear enclosed seeds inside fruits and uniquely perform double fertilization; Wolffia (1 mm) is the smallest.',
    definitions: [
      { term: 'Cryptogams vs Phanerogams', meaning: 'Spore-producing plants without seeds vs seed-producing plants (gymnosperms and angiosperms).' },
      { term: 'Double Fertilization', meaning: 'Unique angiosperm process producing both a diploid zygote and triploid endosperm.' },
      { term: 'Alternation of Generations', meaning: 'Life cycle shifting between haploid gametophyte and diploid sporophyte (haplontic, diplontic, or haplo-diplontic).' },
    ],
    formulas: [
      { label: 'Dicot vs Monocot', expression: 'Dicot: tap root, reticulate, open VB | Monocot: fibrous, parallel, closed VB' },
    ],
    applications: [
      'Extracting agar-agar from red algae (Gracilaria, Gelidium) for lab culture media.',
      'Sphagnum peat moss used as surgical dressing and water-retentive packing material.',
      'Staple food grains (wheat, rice, pulses) derived from angiosperms.',
    ],
    examples: [
      {
        title: 'Dominant Generation Shift in Plants',
        problem: 'Compare the dominant life-cycle phase of bryophytes and pteridophytes.',
        steps: [
          'In bryophytes (e.g., Funaria moss), the green photosynthetic haploid gametophyte is dominant.',
          'In pteridophytes (e.g., fern Nephrolepis), the vascular diploid sporophyte is dominant.',
        ],
        answer: 'Bryophytes → haploid gametophyte; Pteridophytes → diploid sporophyte.',
      },
    ],
    keyPoints: [
      'Sequoia sempervirens is the tallest gymnosperm (redwood, ~366 ft).',
      'Angiosperms differ from gymnosperms primarily by having enclosed seeds within fruits.',
      'Double fertilization is a hallmark feature exclusive to angiosperms.',
    ],
    diagramKey: 'plantae-evolution',
    diagramCaption: 'Follow evolutionary progression from algae through bryophytes, pteridophytes, gymnosperms, to angiosperms.',
    difficulty: 'Medium',
    published: true,
  },

  // Chapter 4: Kingdom Animalia
  {
    id: 'bio-4-c1',
    chapterId: 'bio-4',
    subjectId: 'biology',
    order: 1,
    title: 'Classification Criteria, Non-Chordates & Chordates',
    simpleExplanation:
      'Animals are classified by body organization, symmetry, germ layers, coelom, and body plan across 11 major phyla from sponges (Porifera) to mammals (Chordata).',
    detailedExplanation:
      'Key criteria: cellular/tissue/organ-system grades; asymmetry/radial/bilateral symmetry; diploblastic/triploblastic germ layers; acoelomate, pseudocoelomate (Aschelminthes), or coelomate body cavity. Non-chordates: Porifera (ostia→osculum, choanocytes), Cnidaria (cnidoblasts, metagenesis), Ctenophora (comb jellies, minor phylum, bioluminescence, 8 comb plates), Platyhelminthes (flatworms, flame cells), Aschelminthes (roundworms, mesoderm in patches), Annelida (metameric segmentation, nephridia, closed circulation), Arthropoda (largest phylum, chitinous exoskeleton, haemocoel, Malpighian tubules), Mollusca (2nd largest, mantle, radula, haemocyanin), Echinodermata (water vascular system, tube feet, exclusively marine), and Hemichordata (Balanoglossus). Chordates possess notochord, dorsal hollow nerve cord, and pharyngeal gill slits. Vertebrates span Cyclostomata, Chondrichthyes (cartilaginous, placoid scales), Osteichthyes (bony, venous 2-chambered heart), Amphibia (3-chambered), Reptilia, Aves (pneumatic bones, feathers, no teeth), and Mammalia (hair, mammary glands, enucleated RBCs).',
    definitions: [
      { term: 'Pseudocoelomate', meaning: 'Animal whose body cavity is not lined continuously by mesoderm; instead mesoderm appears in scattered pouches (e.g., Ascaris).' },
      { term: 'Water Vascular System', meaning: 'Unique echinoderm hydraulic system operating tube feet for locomotion and respiration.' },
      { term: 'Venous Heart', meaning: 'Two-chambered fish heart pumping only deoxygenated blood through the gills (e.g., Rohu).' },
    ],
    formulas: [
      { label: 'Core Chordate Traits', expression: 'Notochord + Dorsal Hollow Nerve Cord + Pharyngeal Gill Slits' },
    ],
    applications: [
      'Identifying vector arthropods (mosquitoes, ticks) for disease prevention.',
      'Conserving marine coral reefs (Cnidaria) and pearl-producing molluscs.',
      'Using vertebrate anatomy models in medical and veterinary education.',
    ],
    examples: [
      {
        title: 'Spotting Distinguishing Vertebrate Features',
        problem: 'Which feature is INCORRECT for birds (Class Aves)?',
        steps: [
          'Birds have pneumatic (hollow) bones, feathers, a 4-chambered heart, and are warm-blooded (homeothermic).',
          'Modern birds possess a horny beak and completely lack teeth.',
        ],
        answer: 'Presence of teeth (absent in modern birds).',
      },
    ],
    keyPoints: [
      'Comb jelly (Ctenophora) is classified as a minor phylum.',
      'Arthropods such as millipedes possess a tough chitinous exoskeleton.',
      'Balanoglossus (Hemichordata) forms a connecting link between non-chordates and chordates.',
    ],
    diagramKey: 'animalia-criteria',
    diagramCaption: 'Compare symmetry, coelom type, and germ layers used to classify animal phyla.',
    difficulty: 'Hard',
    published: true,
  },

  // Chapter 5: Cell Structure and Organization
  {
    id: 'bio-5-c1',
    chapterId: 'bio-5',
    subjectId: 'biology',
    order: 1,
    title: 'Fluid Mosaic Membrane & Eukaryotic Organelles',
    simpleExplanation:
      'Every cell follows the cell theory. Eukaryotes compartmentalize work inside organelles including the ER, Golgi, lysosomes, mitochondria, plastids, ribosomes, and nucleus.',
    detailedExplanation:
      'Schleiden (1838), Schwann (1839), and Virchow (1855: Omnis cellula-e-cellula) formulated cell theory. Prokaryotes have peptidoglycan cell walls, mesosomes, 70S ribosomes (50S+30S), circular nucleoid DNA, and plasmids. Eukaryotic plasma membranes (75 Å) follow the Fluid Mosaic Model (Singer & Nicolson, 1972) made of phospholipid bilayer (creating fluidity), proteins, and carbohydrates — acting selectively permeable (human RBC membrane: 52% protein, 40% lipid). The endomembrane system links nuclear envelope, ER (RER proteins, SER lipids/detox), Golgi (cis/trans processing), lysosomes (acidic hydrolases, suicide bags), and vacuoles (tonoplast). Semi-autonomous organelles — mitochondria (cristae, F₀–F₁ oxysomes) and chloroplasts (grana, stroma) — contain their own naked circular double-stranded DNA and 70S ribosomes.',
    definitions: [
      { term: 'Fluid Mosaic Model', meaning: 'Plasma membrane model describing mobile proteins floating inside a fluid phospholipid bilayer (Singer & Nicolson, 1972).' },
      { term: 'Semi-autonomous Organelles', meaning: 'Mitochondria and chloroplasts, which possess their own circular dsDNA and 70S ribosomes.' },
      { term: 'Tonoplast', meaning: 'Single selectively permeable membrane enclosing the central plant vacuole.' },
    ],
    formulas: [
      { label: 'Ribosome Types', expression: 'Prokaryotes/Mito/Chloroplast: 70S (50S+30S)  |  Eukaryote cytosol: 80S (60S+40S)' },
      { label: 'Axoneme vs Centriole', expression: 'Cilia/Flagella: 9+2 arrangement  |  Centriole: 9+0 cartwheel' },
    ],
    applications: [
      'Tissue culture using plant cell totipotency to propagate disease-free crops.',
      'Understanding lysosomal storage diseases like Tay–Sachs.',
      'Targeting bacterial 70S ribosomes safely with antibiotics without harming host 80S ribosomes.',
    ],
    examples: [
      {
        title: 'Identifying DNA-Containing Organelles',
        problem: 'Apart from the nucleus, which pair of eukaryotic organelles contains DNA?',
        steps: [
          'Mitochondria house naked circular dsDNA for respiratory proteins.',
          'Chloroplasts house naked circular dsDNA for photosynthetic enzymes.',
        ],
        answer: 'Mitochondria and Chloroplasts',
      },
    ],
    keyPoints: [
      'Membrane fluidity is primarily imparted by the phospholipid bilayer.',
      'The plasma membrane is selectively permeable, regulating active and passive transport.',
      'Ribosomes (Palade, 1953) are non-membranous organelles made of rRNA and protein.',
    ],
    diagramKey: 'plant-cell',
    diagramCaption: 'Click organelles in the plant cell diagram to inspect membranes and roles.',
    difficulty: 'Easy',
    published: true,
  },

  // Chapter 6: Biomolecules
  {
    id: 'bio-6-c1',
    chapterId: 'bio-6',
    subjectId: 'biology',
    order: 1,
    title: 'Carbohydrates, Lipids, Proteins, DNA/RNA & Enzymes',
    simpleExplanation:
      'Life is built from four macromolecules — carbohydrates, lipids, proteins, and nucleic acids — catalyzed rapidly by proteinaceous enzymes.',
    detailedExplanation:
      'Carbohydrates Cₓ(H₂O)ᵧ link monosaccharides via glycosidic bonds (sucrose non-reducing; starch, glycogen, cellulose β-glucose). Lipids (H:O > 2:1) include simple fats/waxes, compound phospholipids (lecithin in membranes), and derived sterols (cholesterol). Proteins link 20 amino acids by peptide bonds across primary→quaternary structures; haemoglobin is a conjugated protein. Nucleic acids (Miescher, 1869) join nucleotides (pentose + phosphate + purine A/G or pyrimidine C/T/U). Watson–Crick DNA is an antiparallel double helix (34 Å pitch, 3.4 Å base step, 20 Å diameter; A=T has 2 H-bonds, G≡C has 3 H-bonds). Holoenzyme = protein apoenzyme + non-protein cofactor/coenzyme. Six IUB enzyme classes catalyze reactions via Lock & Key (Fischer) or Induced Fit (Koshland). Low K_m (substrate concentration at ½ V_max) indicates high enzyme–substrate affinity.',
    definitions: [
      { term: 'Glycosidic Bond', meaning: 'Covalent linkage connecting monosaccharide units in disaccharides and polysaccharides.' },
      { term: 'Holoenzyme', meaning: 'Catalytically active enzyme complex formed by a protein apoenzyme plus its required cofactor/coenzyme.' },
      { term: 'Michaelis Constant (K_m)', meaning: 'Substrate concentration at which reaction velocity equals half of V_max; lower K_m means higher affinity.' },
    ],
    formulas: [
      { label: 'Chargaff’s Rule', expression: 'A = T (2 H-bonds)  |  G = C (3 H-bonds)' },
      { label: 'Holoenzyme', expression: 'Apoenzyme + Prosthetic group/Coenzyme = Holoenzyme' },
    ],
    applications: [
      'DNA fingerprinting and genetic diagnostics using double-helix complementarity.',
      'Industrial enzyme use in cheese making, detergents, and fruit juice clarification.',
      'Measuring blood glucose and cholesterol lipids for metabolic health.',
    ],
    examples: [
      {
        title: 'Interpreting Low K_m Value',
        problem: 'Enzyme A has K_m = 0.05 mM and Enzyme B has K_m = 2.0 mM for the same substrate. Which has higher affinity?',
        steps: [
          'K_m measures how much substrate is needed to reach half maximum speed (½ V_max).',
          'Enzyme A reaches ½ V_max at a much lower concentration, meaning it binds the substrate tightly.',
        ],
        answer: 'Enzyme A (lower K_m = higher substrate affinity)',
      },
    ],
    keyPoints: [
      'Phospholipids form the structural backbone of biological membranes.',
      'Polypeptide chains are joined by peptide bonds (NOT glycosidic or ester bonds).',
      'Pepsin works best at acidic pH ≈ 2; trypsin works best at alkaline pH ≈ 9.5.',
    ],
    diagramKey: 'biomolecules-enzyme',
    diagramCaption: 'Inspect enzyme–substrate lock-and-key binding and how activation energy drops.',
    difficulty: 'Medium',
    published: true,
  },

  // Chapter 7: Cell Division
  {
    id: 'bio-7-c1',
    chapterId: 'bio-7',
    subjectId: 'biology',
    order: 1,
    title: 'Cell Cycle, Mitosis & Meiosis',
    simpleExplanation:
      'Cells grow during interphase (G₁, S, G₂) before dividing by equational mitosis (2 identical diploid cells) or reductional meiosis (4 varied haploid gametes).',
    detailedExplanation:
      'Interphase prepares the cell: G₁ (RNA/protein growth), S (DNA replication and histone synthesis), G₂ (tubulin/centriole prep); resting cells enter G₀. Mitosis preserves chromosome number through Prophase (spindle forms, chromosomes condense), Metaphase (alignment on equatorial plate), Anaphase (sister chromatids separate), and Telophase, followed by cytokinesis (animal cleavage furrow vs plant cell plate). Meiosis (Farmer, 1905) comprises Meiosis I (reductional) and Meiosis II (equational) linked by short interkinesis. Prophase I unfolds in 5 sub-stages: Leptotene (bouquet), Zygotene (synapsis of homologous chromosomes), Pachytene (crossing over/chiasmata), Diplotene (desynapsis), and Diakinesis (terminalization). One meiotic division yields 4 haploid sperms, so 80 sperms require 20 meiotic divisions.',
    definitions: [
      { term: 'Synapsis', meaning: 'Exact pairing of homologous chromosomes during Zygotene of Prophase I.' },
      { term: 'Interkinesis', meaning: 'Brief resting stage linking Meiosis I and Meiosis II (no DNA replication occurs).' },
      { term: 'Apoptosis', meaning: 'Controlled, programmed cell death vital for normal development (unlike accidental necrosis).' },
    ],
    formulas: [
      { label: 'Meiotic Sperm Yield', expression: 'Number of meiotic divisions = Sperms / 4' },
      { label: 'Cell Cycle Order', expression: 'G₁ → S (DNA + histones) → G₂ → M (P-M-A-T) → Cytokinesis' },
    ],
    applications: [
      'Tissue repair, wound healing, and asexual propagation driven by mitosis.',
      'Genetic variation enabling crop breeding and evolution via crossing over in meiosis.',
      'Understanding uncontrolled mitosis as the basis of cancer therapies.',
    ],
    examples: [
      {
        title: 'Meiotic Divisions for 80 Sperms',
        problem: 'How many meiotic divisions are required to form 80 functional sperms?',
        steps: [
          'Each diploid primary spermatocyte completes meiosis to yield 4 haploid sperms.',
          'Divisions required = 80 / 4 = 20.',
        ],
        answer: '20 meiotic divisions',
      },
    ],
    keyPoints: [
      'Histone proteins and DNA are both synthesized during S-phase.',
      'At Anaphase I of a cell with 2n = 20, there are 20 chromosomes = 40 chromatids.',
      'Chromosomes align neatly along the equatorial plate during Metaphase.',
    ],
    diagramKey: 'mitosis-stages',
    diagramCaption: 'Step through Prophase, Metaphase, Anaphase, and Telophase chromosome movement.',
    difficulty: 'Medium',
    published: true,
  },

  // Chapter 8: Plant Tissues and Anatomy
  {
    id: 'bio-8-c1',
    chapterId: 'bio-8',
    subjectId: 'biology',
    order: 1,
    title: 'Meristems, Permanent Tissues & Dicot vs Monocot Anatomy',
    simpleExplanation:
      'Plant tissues divide into actively growing meristems and specialized permanent tissues (parenchyma, collenchyma, sclerenchyma, xylem, phloem) arranged uniquely in roots, stems, and leaves.',
    detailedExplanation:
      'Meristems are apical (length), intercalary (grass regeneration), or lateral (cambium, girth). Simple permanent tissues: living thin-walled Parenchyma, living corner-thickened Collenchyma (flexibility, absent in monocots/dicot roots), and dead lignified Sclerenchyma (fibres/sclereids). Complex permanent tissues: Xylem (tracheids, vessels, living parenchyma, fibres; exarch in roots, endarch in stems) conducts water; Phloem (sieve tubes, companion cells, parenchyma, dead fibres) transports food. Vascular bundles are radial (roots), conjoint collateral open (dicot stem with cambium) or closed (monocot stem). Secondary growth via intrafascicular + interfascicular cambium produces spring/autumn wood rings, heartwood (duramen) vs sapwood (alburnum), and periderm (phellogen + cork + phelloderm). Dicot leaves have dorsiventral palisade/spongy mesophyll; monocot leaves are isobilateral with bulliform cells.',
    definitions: [
      { term: 'Cambium', meaning: 'Lateral meristem responsible for secondary thickening (increase in girth) of dicot stems and roots.' },
      { term: 'Exarch vs Endarch Xylem', meaning: 'Protoxylem faces outward in roots (exarch) and inward toward pith in stems (endarch).' },
      { term: 'Mesophyll', meaning: 'Photosynthetic ground tissue sandwiched between the upper and lower epidermis of a leaf.' },
    ],
    formulas: [
      { label: 'Periderm Layers', expression: 'Periderm = Phellem (cork) + Phellogen (cambium) + Phelloderm' },
    ],
    applications: [
      'Estimating tree age by counting annual spring/autumn growth rings (dendrochronology).',
      'Commercial jute and coir fibres derived from sclerenchyma.',
      'Bottle cork harvested from outer phellem of cork oak.',
    ],
    examples: [
      {
        title: 'Distinguishing Dicot vs Monocot Stems',
        problem: 'List three anatomical differences visible in a transverse section of dicot vs monocot stem.',
        steps: [
          'Hypodermis: collenchymatous in dicots vs sclerenchymatous in monocots.',
          'Vascular bundles: arranged in a ring and open (cambium present) in dicots vs scattered and closed in monocots.',
          'Pith: well-developed central pith in dicots vs absent in monocots.',
        ],
        answer: 'Ring/open VBs + collenchyma hypodermis (dicot) vs scattered/closed VBs (monocot).',
      },
    ],
    keyPoints: [
      'By position, meristems are of 3 types: apical, intercalary, and lateral.',
      'Collenchyma is a living mechanical tissue; xylem is a complex permanent tissue.',
      'Dicot stomata are kidney-shaped; monocot grass stomata are dumbbell-shaped.',
    ],
    diagramKey: 'plant-anatomy-ts',
    diagramCaption: 'Contrast dicot ring vascular bundles with scattered monocot bundles in stem cross-sections.',
    difficulty: 'Medium',
    published: true,
  },

  // Chapter 9: Morphology of Flowering Plants
  {
    id: 'bio-9-c1',
    chapterId: 'bio-9',
    subjectId: 'biology',
    order: 1,
    title: 'Modifications of Root, Stem, Leaf, Flower & Floral Families',
    simpleExplanation:
      'Flowering plants adapt roots, stems, and leaves for storage, support, or climbing, and display characteristic floral symmetry, ovary position, placentation, and family formulas.',
    detailedExplanation:
      'Roots adapt into fusiform (radish), conical (carrot), napiform (beet), pneumatophores (Rhizophora), prop (banyan), stilt (maize), velamen epiphytic (orchids), and haustoria (Cuscuta). Underground stem modifications: rhizome (ginger), tuber (potato), bulb (onion), corm (Colocasia/arum); aerial: phylloclade (Opuntia), cladode (Asparagus). Phyllotaxy arranges leaves alternate, opposite decussate (Calotropis), opposite superposed (same plane), or whorled (Nerium). Inflorescences are racemose (acropetal) or cymose (basipetal). Ovary position: hypogynous (superior G̲), perigynous, epigynous (inferior Ḡ). Key placentations: marginal (pea), axile (china-rose), parietal (papaya), basal (sunflower), free central (Dianthus). Two core families: Fabaceae (% ⚥ K(5) C1+2+(2) A(9)+1 G̲1; vexillary, diadelphous, legume) and Solanaceae (⊕ ⚥ K(5) C(5) A5 G̲(2); valvate, epipetalous, swollen axile placenta, berry/capsule).',
    definitions: [
      { term: 'Epigynous Flower', meaning: 'Flower where calyx, corolla, and stamens sit above an inferior ovary (Ḡ).' },
      { term: 'Superposed Phyllotaxy', meaning: 'Opposite leaf pairs arranged directly above one another in the exact same vertical plane.' },
      { term: 'Pneumatophores', meaning: 'Negatively geotropic breathing roots of mangrove plants (e.g., Rhizophora).' },
    ],
    formulas: [
      { label: 'Fabaceae Formula', expression: '% ⚥ K(5) C1+2+(2) A(9)+1 G̲1' },
      { label: 'Solanaceae Formula', expression: '⊕ ⚥ K(5) C(5) A5 G̲(2)' },
    ],
    applications: [
      'Pulse crops (pea, bean, groundnut) in Fabaceae fix nitrogen via Rhizobium nodules.',
      'Solanaceae supplies major food crops: potato, tomato, brinjal, and chilli.',
      'Velamen tissue helps epiphytic orchids absorb moisture from humid shaded air.',
    ],
    examples: [
      {
        title: 'Root Modification vs Stem Modification',
        problem: 'Differentiate structurally between beet and arum (Colocasia).',
        steps: [
          'Beet is a swollen napiform tap root storing food (lacks nodes/internodes).',
          'Arum (Colocasia) is an underground corm — a condensed stem with nodes, internodes, and scale leaves.',
        ],
        answer: 'Beet is a modified root; arum is a modified stem.',
      },
    ],
    keyPoints: [
      'Orchids thrive in moist, shady habitats using epiphytic velamen roots.',
      'In an epigynous flower, the ovary lies below the other floral whorls (inferior ovary).',
      'Fabaceae shows vexillary aestivation and diadelphous (9)+1 stamens.',
    ],
    diagramKey: 'flower-morphology',
    diagramCaption: 'Identify the four floral whorls — calyx, corolla, androecium, and gynoecium.',
    difficulty: 'Medium',
    published: true,
  },

  // Chapter 10: Animal Tissue
  {
    id: 'bio-10-c1',
    chapterId: 'bio-10',
    subjectId: 'biology',
    order: 1,
    title: 'Epithelial, Connective, Muscular & Nervous Tissues',
    simpleExplanation:
      'Histology (study of tissues) classifies animal tissues into four major groups: covering epithelial, binding connective, contractile muscular, and signalling nervous tissues.',
    detailedExplanation:
      'Epithelial tissue is avascular and rests on a basement membrane; it includes simple (squamous, cuboidal, columnar, ciliated, glandular) and compound (stratified, transitional in bladder) types linked by tight junctions, desmosomes, gap junctions, adherens, and integrin-mediated hemidesmosomes. Connective tissue spans loose (areolar with fibroblasts/mast cells, adipose), dense (tendon muscle→bone, ligament bone→bone), supporting (cartilage with chondrin; bone with ossein/hydroxyapatite and Haversian systems), and fluid (blood, lymph). Muscular tissue includes striated voluntary skeletal (sarcomeres), non-striated involuntary smooth, and branched involuntary cardiac muscle (intercalated discs, myogenic). Nervous tissue comprises neurons (cyton, Nissl granules, dendrites, myelinated axon with nodes of Ranvier for saltatory conduction) and supportive neuroglia.',
    definitions: [
      { term: 'Histology', meaning: 'Branch of biology studying the microscopic structure of tissues (coined by Bichat).' },
      { term: 'Hemidesmosomes', meaning: 'Integrin-mediated junctions anchoring epithelial basal cells firmly to the basement membrane.' },
      { term: 'Heterocrine Gland', meaning: 'Mixed gland performing both exocrine and endocrine secretion (e.g., pancreas).' },
    ],
    formulas: [
      { label: 'Cartilage vs Bone Matrix', expression: 'Cartilage: Chondrin (flexible)  |  Bone: Ossein + Ca₃(PO₄)₂ (rigid)' },
    ],
    applications: [
      'Biopsy histology slides diagnose tissue inflammation and tumours.',
      'Differentiating tendon sprains from ligament tears in sports medicine.',
      'Understanding myelin loss affecting nerve conduction speed.',
    ],
    examples: [
      {
        title: 'Exocrine vs Endocrine Function of Pancreas',
        problem: 'Why is the pancreas classified as both exocrine and endocrine?',
        steps: [
          'Pancreatic acinar cells release digestive juice via ducts into the duodenum (exocrine).',
          'Islets of Langerhans release insulin and glucagon directly into blood (endocrine).',
        ],
        answer: 'It has both ducted enzyme secretion and ductless hormone secretion.',
      },
    ],
    keyPoints: [
      'Salivary glands are purely exocrine, whereas the pancreas is mixed (exo + endocrine).',
      'Cartilage matrix protein is chondrin; bone matrix protein is ossein.',
      'Cardiac muscle is striated, branched, involuntary, and connected by intercalated discs.',
    ],
    diagramKey: 'animal-tissues',
    diagramCaption: 'Compare epithelial, connective, muscular, and nervous tissues side by side.',
    difficulty: 'Easy',
    published: true,
  },

  // Chapter 11: Study of Animal Type : Cockroach
  {
    id: 'bio-11-c1',
    chapterId: 'bio-11',
    subjectId: 'biology',
    order: 1,
    title: 'Cockroach Morphology & Organ Systems',
    simpleExplanation:
      'Periplaneta americana (American cockroach) is a classic arthropod model with a chitinous exoskeleton, chewing mouthparts, open haemolymph circulation, tracheal respiration, and Malpighian tubules.',
    detailedExplanation:
      'Body segments divide into head (6 fused), thorax (3: pro/meso/metathorax), and abdomen (10). Each segment bears 4 chitinous sclerites (tergum, sternum, 2 pleurons). Head carries compound eyes (~2000 ommatidia, mosaic vision) and chewing & biting mouthparts (labrum, mandibles, maxillae, labium, hypopharynx/tongue). Males carry anal styles on the 9th sternum; both sexes carry anal cerci. Digestive tract: foregut (crop, gizzard with 6 chitinous teeth), midgut (stomach, hepatic caecae), hindgut (ileum, colon, rectum with 6 rectal pads). Open circulation uses colourless haemolymph pumped by a 13-chambered dorsal heart with 12 pairs of alary muscles. Respiration runs through 10 pairs of spiracles (2 thoracic + 8 abdominal) into chitin-ringed tracheae. Excretion uses ~150 uricotelic Malpighian tubules. Nervous system has a brain (supra-oesophageal ganglion) and double ventral nerve cord with 9 segmental ganglia (none in 6th segment).',
    definitions: [
      { term: 'Chitin', meaning: 'Tough nitrogen-containing polysaccharide (carbohydrate) polymer forming the arthropod exoskeleton.' },
      { term: 'Malpighian Tubules', meaning: 'Fine excretory tubules (~150) at the midgut–hindgut junction removing uric acid.' },
      { term: 'Ootheca', meaning: 'Dark brown capsule secreted by female collaterial glands containing 14–16 fertilized eggs.' },
    ],
    formulas: [
      { label: 'Cockroach Spiracles', expression: '10 pairs = 2 thoracic + 8 abdominal' },
      { label: 'Cockroach Ganglia', expression: '9 segmental ganglia = 3 thoracic + 6 abdominal' },
    ],
    applications: [
      'Entomology studies on insect tracheal gas exchange and uricotelic water conservation.',
      'Pest-control targeting chitin synthesis without harming vertebrates.',
    ],
    examples: [
      {
        title: 'Distinguishing Male and Female Cockroaches',
        problem: 'Which external abdominal structure identifies a male cockroach?',
        steps: [
          'Both male and female cockroaches have jointed anal cerci on the 10th segment.',
          'Only males bear a pair of short, unjointed anal styles on the 9th sternum.',
        ],
        answer: 'Presence of anal styles on the 9th sternum.',
      },
    ],
    keyPoints: [
      'Chitin is chemically a structural carbohydrate (polysaccharide).',
      'Cockroach mouthparts are of the chewing and biting type; hypopharynx acts as the tongue.',
      'The brain of a cockroach is the supra-oesophageal ganglion.',
    ],
    diagramKey: 'cockroach-anatomy',
    diagramCaption: 'Inspect the head, thorax, abdomen, spiracles, and digestive regions of Periplaneta americana.',
    difficulty: 'Easy',
    published: true,
  },

  // Chapter 12: Photosynthesis
  {
    id: 'bio-12-c1',
    chapterId: 'bio-12',
    subjectId: 'biology',
    order: 1,
    title: 'Light Reactions, Calvin (C₃) Cycle, C₄ Pathway & Photorespiration',
    simpleExplanation:
      'Green plants convert solar energy into glucose inside chloroplasts: thylakoids run light reactions (ATP, NADPH, O₂) while the stroma fixes CO₂ via the Calvin cycle.',
    detailedExplanation:
      'Overall equation: 6CO₂ + 12H₂O → C₆H₁₂O₆ + 6O₂ + 6H₂O. Chlorophyll a (–CH₃) and b (–CHO) feature a porphyrin head and hydrophobic phytol tail; peak absorption occurs in blue and red light. Ruben & Kamen proved using H₂¹⁸O that O₂ originates from photolysis of water at PS II (P680). Non-cyclic photophosphorylation (PS II + PS I, Z-scheme) yields ATP, NADPH, and O₂; cyclic (PS I, P700) yields only ATP. The Calvin (C₃) cycle fixes CO₂ onto RuBP via Rubisco → 3-PGA; synthesizing 1 glucose requires 6 CO₂, 18 ATP, and 12 NADPH (1 CO₂ = 3 ATP + 2 NADPH). Photorespiration (PCO cycle across chloroplast, peroxisome, mitochondrion) loses ~25% fixed carbon in C₃ plants under high O₂. C₄ plants (maize, sugarcane) possess Kranz anatomy and PEP carboxylase (first product OAA), spending 30 ATP per glucose with zero photorespiration. CAM succulents open stomata at night.',
    definitions: [
      { term: 'Photolysis of Water', meaning: 'Light-driven splitting of H₂O at PS II into protons (H⁺), electrons (e⁻), and molecular O₂.' },
      { term: 'Kranz Anatomy', meaning: 'Specialized wreath-like bundle sheath ring around leaf veins in C₄ plants minimizing photorespiration.' },
      { term: 'Blackman’s Law of Limiting Factors', meaning: 'Rate of photosynthesis is limited by the single factor present at its minimal/sub-optimal level.' },
    ],
    formulas: [
      { label: 'Net Photosynthesis', expression: '6CO₂ + 12H₂O → C₆H₁₂O₆ + 6O₂ + 6H₂O' },
      { label: 'C₃ Energy Cost', expression: '1 Glucose = 18 ATP + 12 NADPH  (1 CO₂ = 3 ATP + 2 NADPH)' },
      { label: 'C₄ Energy Cost', expression: '1 Glucose = 30 ATP + 12 NADPH  (zero photorespiration)' },
    ],
    applications: [
      'Optimizing greenhouse light colour (red/blue LEDs) and CO₂ levels for crop yield.',
      'Explaining why sugarcane and maize (C₄) outperform wheat and rice (C₃) in hot sunny climates.',
    ],
    examples: [
      {
        title: 'ATP & NADPH for One Glucose Molecule',
        problem: 'How many ATP and NADPH molecules are required to fix 6 CO₂ into one glucose in the Calvin cycle?',
        steps: [
          'Each CO₂ fixed consumes 3 ATP (2 in reduction, 1 in regeneration) and 2 NADPH.',
          'Multiply by 6 turns: 6 × 3 = 18 ATP and 6 × 2 = 12 NADPH.',
        ],
        answer: '18 ATP and 12 NADPH',
      },
    ],
    keyPoints: [
      'Chlorophyll molecule has a porphyrin ring head (Mg²⁺ centre) and a phytol tail.',
      'Under high O₂, Rubisco acts as an oxygenase producing 3-PGA + phosphoglycolate (photorespiration).',
      'First stable product in maize (C₄) is OAA; in wheat (C₃) is 3-PGA.',
    ],
    diagramKey: 'photosynthesis-cycle',
    diagramCaption: 'Compare C₃ Calvin cycle, C₄ Kranz pathway, and light-reaction ATP/NADPH budgets live.',
    difficulty: 'Hard',
    published: true,
  },

  // Chapter 13: Respiration and Energy Transfer
  {
    id: 'bio-13-c1',
    chapterId: 'bio-13',
    subjectId: 'biology',
    order: 1,
    title: 'Glycolysis, Krebs Cycle, ETS & Respiratory Quotient',
    simpleExplanation:
      'Cellular respiration breaks down glucose step-by-step to harvest ATP via glycolysis (cytoplasm), the Krebs/TCA cycle (matrix), and the electron transport system (inner mitochondrial membrane).',
    detailedExplanation:
      'Glycolysis (cytoplasm, 10 steps) spends 2 ATP and makes 4 ATP + 2 NADH+H⁺ (net 2 ATP, 2 pyruvate, 2 NADH+H⁺). Without oxygen, fermentation forms lactic acid (muscles) or ethanol + CO₂ (yeast). Aerobically, pyruvate converts to Acetyl-CoA (link reaction via PDH + vitamin B₁, yielding CO₂ and NADH+H⁺). The Krebs/TCA cycle (amphibolic pathway in mitochondrial matrix) runs twice per glucose yielding 2 GTP/ATP (substrate-level phosphorylation at Succinyl-CoA → Succinate), 6 NADH+H⁺, and 2 FADH₂. In the ETS (inner mitochondrial membrane, chemiosmosis via F₀–F₁ ATP synthase), 1 NADH = 3 ATP and 1 FADH₂ = 2 ATP. Per the Balbharati Table 13.3 balance sheet, complete oxidation yields 38 ATP (8 glycolysis + 6 link + 24 Krebs). Respiratory Quotient (RQ = CO₂/O₂) equals 1.0 (carbs), ~0.7 (fats), ~0.9 (proteins), and ∞ (anaerobic).',
    definitions: [
      { term: 'Substrate-Level Phosphorylation (SLP)', meaning: 'Direct synthesis of ATP/GTP from ADP/GDP using a high-energy phosphate intermediate (without ETS).' },
      { term: 'Amphibolic Pathway', meaning: 'Krebs cycle functioning simultaneously in both catabolism (breakdown) and anabolism (biosynthesis).' },
      { term: 'Respiratory Quotient (RQ)', meaning: 'Ratio of volume of CO₂ evolved to volume of O₂ consumed during respiration.' },
    ],
    formulas: [
      { label: 'Complete Glucose Oxidation', expression: 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + 38 ATP (Balbharati Table 13.3)' },
      { label: 'Respiratory Quotient', expression: 'RQ = Volume of CO₂ evolved / Volume of O₂ consumed' },
    ],
    applications: [
      'Industrial yeast fermentation for bread baking and ethanol production.',
      'Diagnosing muscle cramps caused by lactic acid accumulation during sprints.',
      'Assessing patient metabolic fuel mix from measured RQ values.',
    ],
    examples: [
      {
        title: 'Total ATP Accounting (Balbharati Balance Sheet)',
        problem: 'Break down the 38 ATP formed during complete aerobic oxidation of one glucose molecule.',
        steps: [
          'Glycolysis: 2 net ATP + 2 NADH (2×3 = 6) = 8 ATP.',
          'Link reaction (2 pyruvate → 2 Acetyl-CoA): 2 NADH (2×3) = 6 ATP.',
          'Krebs cycle (2 turns): 2 GTP + 6 NADH (18) + 2 FADH₂ (4) = 24 ATP.',
          'Sum: 8 + 6 + 24 = 38 ATP.',
        ],
        answer: '38 ATP',
      },
    ],
    keyPoints: [
      'TCA (Krebs) cycle occurs in the mitochondrial matrix.',
      'When fatty acids are respired, the glycolysis step is omitted (they enter via β-oxidation as Acetyl-CoA).',
      'Succinyl-CoA → Succinate is the substrate-level phosphorylation step in the Krebs cycle.',
    ],
    diagramKey: 'respiration-atp',
    diagramCaption: 'Trace ATP yield across glycolysis, Krebs cycle, and the electron transport chain.',
    difficulty: 'Hard',
    published: true,
  },

  // Chapter 14: Human Nutrition
  {
    id: 'bio-14-c1',
    chapterId: 'bio-14',
    subjectId: 'biology',
    order: 1,
    title: 'Alimentary Canal, Digestive Glands, Absorption & Disorders',
    simpleExplanation:
      'Human digestion mechanically and chemically converts food across an 8–10 m alimentary canal assisted by salivary glands, liver (bile), and pancreas (enzymes + hormones).',
    detailedExplanation:
      'Human teeth are thecodont, diphyodont, and heterodont (adult dental formula 2,1,2,3 / 2,1,2,3 = 32; molars are most numerous). Stomach (mucous, peptic/chief pepsinogen, parietal/oxyntic HCl + intrinsic factor for B₁₂) leads to small intestine (duodenum, jejunum, ileum with villi and lacteals) and large intestine (caecum, colon, rectum). Four histology layers: serosa, muscularis, submucosa, mucosa. Liver (1.2–1.5 kg, Glisson’s capsule, Kupffer cells) secretes bile (no enzymes — emulsifies fats). Pancreas is heterocrine: acinar cells release digestive juice; Islets of Langerhans release glucagon (α), insulin (β), and somatostatin (δ). Hormones gastrin, secretin, CCK, and GIP coordinate digestion. Physiological calorific values: fats 9, carbs 4, proteins 4 kcal/g. Disorders include PEM (Kwashiorkor 1–3 yr with oedema; Marasmus <1 yr without oedema), jaundice (bilirubin), diarrhoea, and constipation.',
    definitions: [
      { term: 'Acinar Cells', meaning: 'Exocrine cells of the pancreas synthesizing and secreting enzyme-rich pancreatic juice.' },
      { term: 'Emulsification', meaning: 'Breakdown of large fat globules into tiny droplets by bile salts (physical action, no enzyme).' },
      { term: 'Chylomicrons', meaning: 'Protein-coated fat droplets absorbed into intestinal lacteals (lymph vessels).' },
    ],
    formulas: [
      { label: 'Adult Dental Formula', expression: 'I 2/2, C 1/1, PM 2/2, M 3/3 = 32 teeth' },
      { label: 'Physiological Fuel Value', expression: 'Fats: 9 kcal/g  |  Carbohydrates: 4 kcal/g  |  Proteins: 4 kcal/g' },
    ],
    applications: [
      'Oral rehydration therapy (ORS) replacing lost water and Na⁺ during diarrhoea.',
      'Managing diabetes linked to β-cell insulin deficiency in the pancreas.',
      'Preventing Kwashiorkor and Marasmus via balanced protein–energy diets.',
    ],
    examples: [
      {
        title: 'Role of Pepsin in Stomach Digestion',
        problem: 'How is inactive pepsinogen activated and what biomolecule does it digest?',
        steps: [
          'Parietal (oxyntic) cells secrete HCl, lowering stomach pH to ~1.5–2.0.',
          'HCl converts inactive pepsinogen into active pepsin (a protease).',
          'Pepsin hydrolyses proteins into proteoses and peptones.',
        ],
        answer: 'Pepsin is a protease activated by HCl.',
      },
    ],
    keyPoints: [
      'Acinar cells are located in the pancreas.',
      'Molars are the most numerous teeth in adult humans (12 out of 32).',
      'Bile contains NO digestive enzymes yet is vital for fat emulsification.',
    ],
    diagramKey: 'human-digestion',
    diagramCaption: 'Follow food through the human alimentary canal and major digestive glands.',
    difficulty: 'Easy',
    published: true,
  },

  // Chapter 15: Excretion and Osmoregulation
  {
    id: 'bio-15-c1',
    chapterId: 'bio-15',
    subjectId: 'biology',
    order: 1,
    title: 'Nitrogenous Wastes, Nephron Physiology & RAAS Regulation',
    simpleExplanation:
      'Animals excrete ammonia, urea, or uric acid to balance toxicity and water loss. Each human kidney (~1 million nephrons) filters blood by ultrafiltration, reabsorption, and secretion.',
    detailedExplanation:
      'Ammonotelic aquatic animals spend 300–500 mL water/g; ureotelic mammals convert NH₃ to urea in liver (ornithine cycle, 3 ATP; 50 mL/g); uricotelic birds, reptiles, and insects excrete paste-like uric acid (5–10 mL/g, least toxic). Human kidney houses cortex, medulla, columns of Bertini, and pelvis. Each nephron comprises a Malpighian body (glomerulus + Bowman’s capsule with podocytes in cortex), brush-border PCT (~65–99% reabsorption), Loop of Henle (descending water-permeable; ascending NaCl-pumping — countercurrent multiplier → 1200 mOsm/L medulla), DCT (secretion, pH), and collecting duct (ADH water control). Effective Filtration Pressure EFP = GHP(55) − (BCOP(30) + CHP(15)) = 10 mmHg; GFR = 125 mL/min (180 L/day). JGA triggers RAAS (Renin → Angiotensin II → Aldosterone) to raise BP/Na⁺, while ANP promotes natriuresis. Disorders: renal calculi (calcium oxalate stones), uremia, nephritis, dialysis.',
    definitions: [
      { term: 'Effective Filtration Pressure (EFP)', meaning: 'Net driving pressure pushing deproteinised plasma into Bowman’s capsule: GHP − (BCOP + CHP) = 10 mmHg.' },
      { term: 'GFR', meaning: 'Glomerular Filtration Rate: ~125 mL/min (~180 L/day) in healthy adults.' },
      { term: 'Urochrome', meaning: 'Amber-yellow pigment formed from haemoglobin breakdown giving urine its characteristic colour.' },
    ],
    formulas: [
      { label: 'EFP Equation', expression: 'EFP = GHP − (BCOP + CHP) = 55 − (30 + 15) = 10 mmHg' },
      { label: 'Daily Filtrate vs Urine', expression: 'GFR = 180 L/day  →  Excreted Urine ≈ 1.5 L/day (>99% reabsorbed)' },
    ],
    applications: [
      'Haemodialysis (heparinized blood across cellophane membrane) rescuing patients with renal failure.',
      'Dietary hydration advice to prevent calcium oxalate kidney stones.',
    ],
    examples: [
      {
        title: 'Calculating Effective Filtration Pressure',
        problem: 'If GHP = 55 mmHg, BCOP = 30 mmHg, and CHP = 15 mmHg, find EFP.',
        steps: [
          'Apply EFP = GHP − (BCOP + CHP).',
          'EFP = 55 − (30 + 15) = 55 − 45.',
        ],
        answer: '10 mmHg',
      },
    ],
    keyPoints: [
      'PCT is lined by cuboidal epithelial cells with a microvilli brush border.',
      'Loop of Henle is NOT involved in tubular secretion.',
      'Increased ADH concentrates urine (increases specific gravity); both ADH and aldosterone regulate urine volume.',
    ],
    diagramKey: 'nephron-efp',
    diagramCaption: 'Slide glomerular, colloidal, and capsular pressures to test EFP and GFR live.',
    difficulty: 'Hard',
    published: true,
  },

  // Chapter 16: Skeleton and Movement
  {
    id: 'bio-16-c1',
    chapterId: 'bio-16',
    subjectId: 'biology',
    order: 1,
    title: 'Sliding Filament Mechanism, 206 Bones & Joints',
    simpleExplanation:
      'Skeletal muscles (~640) contract when Ca²⁺ triggers actin–myosin cross-bridges to slide inside each sarcomere. The adult human skeleton comprises 206 bones connected by fibrous, cartilaginous, or synovial joints.',
    detailedExplanation:
      'Each muscle fibre contains myofibrils divided into functional contractile units called sarcomeres (Z-line to Z-line) holding thick myosin (HMM head ATPase) and thin actin (F-actin, tropomyosin, troponin). In Huxley’s sliding filament theory, Ca²⁺ binds troponin to expose myosin-binding sites on actin; ATP hydrolysis drives sliding, while ATP is also needed for relaxation (absence causes rigor mortis). Prolonged intense activity produces lactic acid and muscle fatigue. Human skeleton (206 bones) splits into Axial (80: skull 22, hyoid 1, ear ossicles 6, vertebral column 26, sternum 1, ribs 24 [7 true, 3 false, 2 floating]) and Appendicular (126: pectoral girdle 4, upper limbs 60, pelvic girdle 2, lower limbs 60). Joints: fibrous (sutures), cartilaginous (pubic symphysis), and synovial (pivot atlas–axis, ball & socket, hinge, saddle thumb, gliding, condyloid). Disorders: myasthenia gravis, osteoporosis (excess PTH/resorption), gouty/osteo/rheumatoid arthritis.',
    definitions: [
      { term: 'Sarcomere', meaning: 'Structural and functional contractile unit of striated muscle lying between two adjacent Z-lines.' },
      { term: 'Rigor Mortis', meaning: 'Post-death muscle stiffness caused by depletion of ATP needed to detach myosin heads from actin.' },
      { term: 'Osteoporosis', meaning: 'Bone disorder where bone resorption outpaces formation (e.g., ageing or excess parathormone).' },
    ],
    formulas: [
      { label: 'Human Bone Count', expression: '206 = Axial (80) + Appendicular (126)' },
      { label: 'Ribs (24 = 12 pairs)', expression: '7 pairs true + 3 pairs false + 2 pairs floating' },
    ],
    applications: [
      'Physical therapy utilizing antagonistic muscle pairs and lever classes I, II, III.',
      'Diagnosing muscle fatigue recovery via oxygen debt repayment.',
      'Managing gouty arthritis by limiting dietary uric acid precursors.',
    ],
    examples: [
      {
        title: 'Role of Calcium Ions in Muscle Contraction',
        problem: 'Explain exactly what Ca²⁺ ions do inside a sarcomere during contraction.',
        steps: [
          'Sarcoplasmic reticulum releases Ca²⁺ ions upon nerve stimulation.',
          'Ca²⁺ binds to troponin on thin actin filaments, shifting tropomyosin.',
          'This uncovers active myosin-binding sites on actin so cross-bridges can form.',
        ],
        answer: 'Ca²⁺ binds troponin to expose active sites on actin.',
      },
    ],
    keyPoints: [
      'Sarcomere is the functional unit of striated muscle.',
      'Tarsals form the ankle bones (7 per ankle); carpals form the wrist.',
      'Accumulation of lactic acid during anaerobic sprint causes muscle fatigue.',
    ],
    diagramKey: 'sarcomere-skeleton',
    diagramCaption: 'Observe actin and myosin filament overlap during sarcomere contraction and relaxation.',
    difficulty: 'Medium',
    published: true,
  },
];

export const BIOLOGY_FULL_QUESTIONS: Question[] = [
  // bio-1-c1 (5 MCQs)
  {
    id: 'qb1-1', conceptId: 'bio-1-c1', chapterId: 'bio-1', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'Which of the following is NOT a characteristic property of living organisms?',
    options: ['Metabolism', 'Growth from within', 'Decay', 'Irritability'],
    correctIndex: 2,
    explanation: 'Decay is a post-death chemical breakdown process, not a property of living systems.',
  },
  {
    id: 'qb1-2', conceptId: 'bio-1-c1', chapterId: 'bio-1', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'A student wants to study a seasonal flowering plant inside the laboratory throughout the year. Which taxonomic aid is most suitable?',
    options: ['Zoological park', 'Herbarium', 'Aquarium', 'Museum jar'],
    correctIndex: 1,
    explanation: 'A herbarium preserves dried, pressed, labelled plant specimens for year-round reference.',
  },
  {
    id: 'qb1-3', conceptId: 'bio-1-c1', chapterId: 'bio-1', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'To check quickly whether a cockroach specimen is alive or dead, which property of life is directly tested?',
    options: ['Reproduction', 'Ageing', 'Irritability (responsiveness)', 'Metabolic pool'],
    correctIndex: 2,
    explanation: 'Touching or stimulating the cockroach checks irritability/responsiveness to stimuli.',
  },
  {
    id: 'qb1-4', conceptId: 'bio-1-c1', chapterId: 'bio-1', subjectId: 'biology', difficulty: 'Medium', published: true,
    prompt: 'Who initiated the first herbarium at the Botanical Garden of Pisa in 1543?',
    options: ['Carl Linnaeus', 'Luca Ghini', 'R. H. Whittaker', 'Tournefort'],
    correctIndex: 1,
    explanation: 'Luca Ghini pioneered preserving dried plants on sheets at Pisa in 1543 (Tournefort coined the term).',
  },
  {
    id: 'qb1-5', conceptId: 'bio-1-c1', chapterId: 'bio-1', subjectId: 'biology', difficulty: 'Medium', published: true,
    prompt: 'Which organism proves that reproduction is NOT an all-inclusive defining property of life?',
    options: ['Amoeba', 'Mule', 'Mango tree', 'Earthworm'],
    correctIndex: 1,
    explanation: 'Mules and sterile worker bees are unquestionably alive yet cannot reproduce.',
  },

  // bio-2-c1 (5 MCQs)
  {
    id: 'qb2-1', conceptId: 'bio-2-c1', chapterId: 'bio-2', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'An infectious agent made of single-stranded RNA WITHOUT a protein coat is a:',
    options: ['Virus', 'Viroid', 'Prion', 'Bacteriophage'],
    correctIndex: 1,
    explanation: 'Viroids (discovered by T. O. Diener, 1971) are naked ssRNA molecules lacking any capsid.',
  },
  {
    id: 'qb2-2', conceptId: 'bio-2-c1', chapterId: 'bio-2', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'The marine phenomenon called “red tide” is caused by rapid blooms of:',
    options: ['Diatoms', 'Dinoflagellates (Gonyaulax)', 'Euglenoids', 'Slime moulds'],
    correctIndex: 1,
    explanation: 'Red dinoflagellates such as Gonyaulax multiply explosively, colouring coastal waters red.',
  },
  {
    id: 'qb2-3', conceptId: 'bio-2-c1', chapterId: 'bio-2', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'Pick the odd one out regarding heterotrophic nutrition:',
    options: ['Rhizopus', 'Paramoecium', 'Cyanobacteria', 'Plasmodium'],
    correctIndex: 2,
    explanation: 'Cyanobacteria (blue-green algae) are photosynthetic autotrophs; the others are heterotrophs.',
  },
  {
    id: 'qb2-4', conceptId: 'bio-2-c1', chapterId: 'bio-2', subjectId: 'biology', difficulty: 'Medium', published: true,
    prompt: 'Plasmodium (the malaria parasite) belongs to which group of protists?',
    options: ['Ciliates', 'Flagellates', 'Amoeboids', 'Sporozoans'],
    correctIndex: 3,
    explanation: 'Sporozoans form infectious spore-like stages and lack locomotory organelles in adults.',
  },
  {
    id: 'qb2-5', conceptId: 'bio-2-c1', chapterId: 'bio-2', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'Carl Woese (1990) proposed classifying all living organisms into three domains:',
    options: ['Plantae, Fungi, Animalia', 'Archaea, Bacteria, Eukarya', 'Monera, Protista, Fungi', 'Viruses, Viroids, Prions'],
    correctIndex: 1,
    explanation: 'Woese separated prokaryotes into Archaea and Bacteria alongside Eukarya.',
  },

  // bio-3-c1 (5 MCQs)
  {
    id: 'qb3-1', conceptId: 'bio-3-c1', chapterId: 'bio-3', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'In pteridophytes, the dominant, independent, photosynthetic plant body is the:',
    options: ['Gametophyte', 'Sporophyte', 'Protonema', 'Endosperm'],
    correctIndex: 1,
    explanation: 'Pteridophytes are the first vascular plants with a dominant diploid sporophyte.',
  },
  {
    id: 'qb3-2', conceptId: 'bio-3-c1', chapterId: 'bio-3', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'Which is the tallest living gymnosperm?',
    options: ['Cycas', 'Pinus', 'Sequoia sempervirens', 'Zamia pygmaea'],
    correctIndex: 2,
    explanation: 'The coast redwood Sequoia sempervirens reaches heights around 366 feet.',
  },
  {
    id: 'qb3-3', conceptId: 'bio-3-c1', chapterId: 'bio-3', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'In bryophytes, the sporophyte is:',
    options: ['Completely free-living', 'Dependent on the gametophyte', 'Absent entirely', 'Larger than the gametophyte'],
    correctIndex: 1,
    explanation: 'The diploid sporophyte remains attached to and draws nourishment from the haploid gametophyte.',
  },
  {
    id: 'qb3-4', conceptId: 'bio-3-c1', chapterId: 'bio-3', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'Which characteristic is UNIQUE to angiosperms among all plants?',
    options: ['Presence of chlorophyll', 'Double fertilization', 'Presence of roots', 'Vascular xylem'],
    correctIndex: 1,
    explanation: 'Only angiosperms perform double fertilization yielding both zygote and endosperm.',
  },
  {
    id: 'qb3-5', conceptId: 'bio-3-c1', chapterId: 'bio-3', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'Angiosperms differ primarily from gymnosperms because they have:',
    options: ['Naked seeds', 'Enclosed seeds inside fruits', 'No xylem', 'No pollen grains'],
    correctIndex: 1,
    explanation: 'Angiosperm ovules develop inside an ovary that matures into a protective fruit.',
  },

  // bio-4-c1 (5 MCQs)
  {
    id: 'qb4-1', conceptId: 'bio-4-c1', chapterId: 'bio-4', subjectId: 'biology', difficulty: 'Medium', published: true,
    prompt: 'Which organism belongs to a minor phylum?',
    options: ['Earthworm', 'Comb jelly (Ctenophora)', 'Starfish', 'Prawn'],
    correctIndex: 1,
    explanation: 'Ctenophora (comb jellies like Pleurobrachia) is a small marine minor phylum.',
  },
  {
    id: 'qb4-2', conceptId: 'bio-4-c1', chapterId: 'bio-4', subjectId: 'biology', difficulty: 'Medium', published: true,
    prompt: 'Which animal possesses a two-chambered venous heart?',
    options: ['Frog', 'Rohu (bony fish)', 'Crocodile', 'Pigeon'],
    correctIndex: 1,
    explanation: 'Fishes such as Rohu pump only deoxygenated blood through their two-chambered heart.',
  },
  {
    id: 'qb4-3', conceptId: 'bio-4-c1', chapterId: 'bio-4', subjectId: 'biology', difficulty: 'Medium', published: true,
    prompt: 'Ascaris (roundworm) is pseudocoelomate because:',
    options: ['It lacks mesoderm', 'Mesoderm is present as scattered pouches', 'It has a solid body', 'It shows radial symmetry'],
    correctIndex: 1,
    explanation: 'In pseudocoelomates, mesoderm appears in patches between ectoderm and endoderm.',
  },
  {
    id: 'qb4-4', conceptId: 'bio-4-c1', chapterId: 'bio-4', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'Which statement is INCORRECT for birds (Class Aves)?',
    options: ['Presence of pneumatic bones', 'Presence of teeth', 'Four-chambered heart', 'Homeothermic body'],
    correctIndex: 1,
    explanation: 'Modern birds have toothless horny beaks to reduce flight weight.',
  },
  {
    id: 'qb4-5', conceptId: 'bio-4-c1', chapterId: 'bio-4', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'Which animal possesses a chitinous exoskeleton?',
    options: ['Earthworm', 'Millipede', 'Snail', 'Starfish'],
    correctIndex: 1,
    explanation: 'Millipedes belong to Phylum Arthropoda, characterized by a chitinous exoskeleton.',
  },

  // bio-5-c1 (5 MCQs)
  {
    id: 'qb5-1', conceptId: 'bio-5-c1', chapterId: 'bio-5', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'The eukaryotic cell membrane is composed chiefly of:',
    options: ['Only proteins', 'Proteins, phospholipids, and some carbohydrates', 'Only cellulose', 'Chitin and starch'],
    correctIndex: 1,
    explanation: 'By the Fluid Mosaic Model, membranes combine a phospholipid bilayer, proteins, and glycoproteins/glycolipids.',
  },
  {
    id: 'qb5-2', conceptId: 'bio-5-c1', chapterId: 'bio-5', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'Fluidity of the plasma membrane is mainly due to its:',
    options: ['Phospholipids', 'DNA molecules', 'Cellulose fibres', 'Calcium pectate'],
    correctIndex: 0,
    explanation: 'Lateral movement of unsaturated phospholipid molecules imparts fluidity to the bilayer.',
  },
  {
    id: 'qb5-3', conceptId: 'bio-5-c1', chapterId: 'bio-5', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'Functionally, the plasma membrane is:',
    options: ['Impermeable', 'Completely permeable', 'Selectively permeable', 'Rigid and dead'],
    correctIndex: 2,
    explanation: 'It selectively permits specific ions and molecules to cross via passive or active transport.',
  },
  {
    id: 'qb5-4', conceptId: 'bio-5-c1', chapterId: 'bio-5', subjectId: 'biology', difficulty: 'Medium', published: true,
    prompt: 'Mitochondrial DNA is accurately described as:',
    options: ['Linear and single-stranded', 'Circular, naked, and double-stranded', 'Enclosed in histones', 'Absent in eukaryotes'],
    correctIndex: 1,
    explanation: 'Mitochondria possess prokaryotic-like naked, circular double-stranded DNA.',
  },
  {
    id: 'qb5-5', conceptId: 'bio-5-c1', chapterId: 'bio-5', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'Which pair of organelles BOTH contain their own DNA?',
    options: ['Golgi and Lysosome', 'Mitochondria and Chloroplast', 'Ribosome and Vacuole', 'ER and Peroxisome'],
    correctIndex: 1,
    explanation: 'Mitochondria and chloroplasts are semi-autonomous DNA-containing organelles.',
  },

  // bio-6-c1 (5 MCQs)
  {
    id: 'qb6-1', conceptId: 'bio-6-c1', chapterId: 'bio-6', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'Glycosidic bonds are found linking monomers in:',
    options: ['Proteins only', 'Disaccharides and polysaccharides', 'Fats and oils', 'DNA strands only'],
    correctIndex: 1,
    explanation: 'Glycosidic linkages join sugar rings in carbohydrates like sucrose, starch, and cellulose.',
  },
  {
    id: 'qb6-2', conceptId: 'bio-6-c1', chapterId: 'bio-6', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'Which class of lipids forms the core structural bilayer of cell membranes?',
    options: ['Waxes', 'Phospholipids', 'Sterols only', 'Triglycerides'],
    correctIndex: 1,
    explanation: 'Amphipathic phospholipids self-assemble into aqueous lipid bilayers.',
  },
  {
    id: 'qb6-3', conceptId: 'bio-6-c1', chapterId: 'bio-6', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'Haemoglobin is classified as which type of protein?',
    options: ['Simple protein', 'Conjugated protein', 'Derived protein', 'Fibrous lipid'],
    correctIndex: 1,
    explanation: 'Haemoglobin combines protein (globin) with a non-protein haem prosthetic group.',
  },
  {
    id: 'qb6-4', conceptId: 'bio-6-c1', chapterId: 'bio-6', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'The active enzyme formed by an apoenzyme combined with its cofactor/coenzyme is called a:',
    options: ['Zymogen', 'Holoenzyme', 'Isozyme', 'Metabolite'],
    correctIndex: 1,
    explanation: 'Apoenzyme (protein) + non-protein cofactor = catalytically active holoenzyme.',
  },
  {
    id: 'qb6-5', conceptId: 'bio-6-c1', chapterId: 'bio-6', subjectId: 'biology', difficulty: 'Medium', published: true,
    prompt: 'An enzyme exhibiting a LOW K_m value for a substrate shows:',
    options: ['Low affinity for the substrate', 'High affinity for the substrate', 'Zero catalytic activity', 'Complete denaturation'],
    correctIndex: 1,
    explanation: 'Reaching half-maximum velocity at a tiny substrate concentration signifies strong binding affinity.',
  },

  // bio-7-c1 (5 MCQs)
  {
    id: 'qb7-1', conceptId: 'bio-7-c1', chapterId: 'bio-7', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'The short transitional link phase between Meiosis I and Meiosis II is called:',
    options: ['Interphase', 'Interkinesis', 'Diakinesis', 'Cytokinesis'],
    correctIndex: 1,
    explanation: 'Interkinesis separates Meiosis I and II with NO DNA replication.',
  },
  {
    id: 'qb7-2', conceptId: 'bio-7-c1', chapterId: 'bio-7', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'Synapsis in Zygotene of Prophase I refers to pairing of:',
    options: ['Sister chromatids', 'Homologous chromosomes', 'Ribosomes', 'Spindle fibres'],
    correctIndex: 1,
    explanation: 'Homologous maternal and paternal chromosomes zip together via the synaptonemal complex.',
  },
  {
    id: 'qb7-3', conceptId: 'bio-7-c1', chapterId: 'bio-7', subjectId: 'biology', difficulty: 'Medium', published: true,
    prompt: 'How many meiotic divisions are required to produce 80 sperms?',
    options: ['80', '40', '20', '10'],
    correctIndex: 2,
    explanation: 'One meiotic division yields 4 haploid sperms, so 80 / 4 = 20 divisions.',
  },
  {
    id: 'qb7-4', conceptId: 'bio-7-c1', chapterId: 'bio-7', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'During which mitotic stage do chromosomes align tightly along the equatorial plate?',
    options: ['Prophase', 'Metaphase', 'Anaphase', 'Telophase'],
    correctIndex: 1,
    explanation: 'Metaphase arranges chromosomes at the central equator for equal division.',
  },
  {
    id: 'qb7-5', conceptId: 'bio-7-c1', chapterId: 'bio-7', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'Histone proteins are synthesized alongside DNA replication during:',
    options: ['G₁ phase', 'S phase', 'G₂ phase', 'M phase'],
    correctIndex: 1,
    explanation: 'Both DNA and histone proteins double in S (synthesis) phase to package new chromatin.',
  },

  // bio-8-c1 (5 MCQs)
  {
    id: 'qb8-1', conceptId: 'bio-8-c1', chapterId: 'bio-8', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'Based on position in the plant body, meristems are classified into:',
    options: ['2 types', '3 types (apical, intercalary, lateral)', '4 types', '5 types'],
    correctIndex: 1,
    explanation: 'Position divides meristems into apical, intercalary, and lateral.',
  },
  {
    id: 'qb8-2', conceptId: 'bio-8-c1', chapterId: 'bio-8', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'Vascular cambium is an example of which meristem?',
    options: ['Apical meristem', 'Intercalary meristem', 'Lateral meristem', 'Dead tissue'],
    correctIndex: 2,
    explanation: 'Lateral meristems lie parallel to the axis and drive secondary increase in girth.',
  },
  {
    id: 'qb8-3', conceptId: 'bio-8-c1', chapterId: 'bio-8', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'Which simple permanent mechanical tissue consists of LIVING cells with corner thickenings?',
    options: ['Sclerenchyma', 'Collenchyma', 'Xylem fibres', 'Cork'],
    correctIndex: 1,
    explanation: 'Collenchyma stays alive with pectin-cellulose thickenings at cell corners.',
  },
  {
    id: 'qb8-4', conceptId: 'bio-8-c1', chapterId: 'bio-8', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'Which of the following is a complex permanent plant tissue?',
    options: ['Parenchyma', 'Collenchyma', 'Xylem', 'Epidermis'],
    correctIndex: 2,
    explanation: 'Xylem and phloem combine multiple cell types to conduct water and nutrients.',
  },
  {
    id: 'qb8-5', conceptId: 'bio-8-c1', chapterId: 'bio-8', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'Photosynthetic mesophyll tissue is characteristically found inside the:',
    options: ['Root cortex', 'Woody bark', 'Leaf', 'Xylem vessels'],
    correctIndex: 2,
    explanation: 'Palisade and spongy mesophyll pack the interior of leaves for photosynthesis.',
  },

  // bio-9-c1 (5 MCQs)
  {
    id: 'qb9-1', conceptId: 'bio-9-c1', chapterId: 'bio-9', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'Which plant thrives in moist, shady habitats using epiphytic velamen roots?',
    options: ['Cactus', 'Orchid', 'Mangrove', 'Sunflower'],
    correctIndex: 1,
    explanation: 'Epiphytic orchids absorb atmospheric moisture through spongy velamen tissue.',
  },
  {
    id: 'qb9-2', conceptId: 'bio-9-c1', chapterId: 'bio-9', subjectId: 'biology', difficulty: 'Medium', published: true,
    prompt: 'When successive opposite leaf pairs lie directly in the same vertical plane, the phyllotaxy is:',
    options: ['Alternate', 'Opposite decussate', 'Opposite superposed', 'Whorled'],
    correctIndex: 2,
    explanation: 'Superposed pairs stack in one plane; decussate pairs cross at right angles.',
  },
  {
    id: 'qb9-3', conceptId: 'bio-9-c1', chapterId: 'bio-9', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'In an epigynous flower, the ovary lies below the other floral whorls and is called:',
    options: ['Superior ovary', 'Inferior ovary', 'Half-inferior ovary', 'Absent'],
    correctIndex: 1,
    explanation: 'Epigyny places the calyx, corolla, and stamens above an inferior ovary (Ḡ).',
  },
  {
    id: 'qb9-4', conceptId: 'bio-9-c1', chapterId: 'bio-9', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'How do beet and arum (Colocasia) differ morphologically?',
    options: ['Both are leaves', 'Beet is a root; arum is a stem', 'Beet is a stem; arum is a root', 'Both are fruits'],
    correctIndex: 1,
    explanation: 'Beet is a napiform storage root; arum is an underground corm (stem).',
  },
  {
    id: 'qb9-5', conceptId: 'bio-9-c1', chapterId: 'bio-9', subjectId: 'biology', difficulty: 'Medium', published: true,
    prompt: 'Vexillary aestivation and diadelphous stamens (9)+1 are hallmark traits of family:',
    options: ['Solanaceae', 'Fabaceae', 'Liliaceae', 'Poaceae'],
    correctIndex: 1,
    explanation: 'Pea/bean family (Fabaceae) shows papilionaceous (vexillary) petals and (9)+1 stamens.',
  },

  // bio-10-c1 (5 MCQs)
  {
    id: 'qb10-1', conceptId: 'bio-10-c1', chapterId: 'bio-10', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'The microscopic study of tissues is known as:',
    options: ['Cytology', 'Histology', 'Morphology', 'Ecology'],
    correctIndex: 1,
    explanation: 'Histology examines tissue structure and cellular arrangement.',
  },
  {
    id: 'qb10-2', conceptId: 'bio-10-c1', chapterId: 'bio-10', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'Which gland functions as BOTH an exocrine and an endocrine gland?',
    options: ['Salivary gland', 'Sweat gland', 'Pancreas', 'Sebaceous gland'],
    correctIndex: 2,
    explanation: 'Pancreas secretes digestive juice via ducts and insulin/glucagon into blood.',
  },
  {
    id: 'qb10-3', conceptId: 'bio-10-c1', chapterId: 'bio-10', subjectId: 'biology', difficulty: 'Medium', published: true,
    prompt: 'Which cell junction uses integrins to anchor epithelial cells to the basement membrane?',
    options: ['Tight junction', 'Gap junction', 'Hemidesmosome', 'Adherens'],
    correctIndex: 2,
    explanation: 'Hemidesmosomes bind the basal surface of epithelium tightly to the extracellular matrix.',
  },
  {
    id: 'qb10-4', conceptId: 'bio-10-c1', chapterId: 'bio-10', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'The flexible matrix protein characteristic of cartilage is:',
    options: ['Ossein', 'Chondrin', 'Keratin', 'Actin'],
    correctIndex: 1,
    explanation: 'Cartilage cells (chondrocytes) secrete chondrin; bone matrix contains ossein.',
  },
  {
    id: 'qb10-5', conceptId: 'bio-10-c1', chapterId: 'bio-10', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'Pick the odd gland out regarding endocrine vs exocrine secretion:',
    options: ['Thyroid', 'Adrenal', 'Pituitary', 'Salivary gland'],
    correctIndex: 3,
    explanation: 'Salivary glands are ducted exocrine glands; the others are ductless endocrine glands.',
  },

  // bio-11-c1 (5 MCQs)
  {
    id: 'qb11-1', conceptId: 'bio-11-c1', chapterId: 'bio-11', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'Chemically, the chitin in a cockroach’s exoskeleton is a:',
    options: ['Lipid', 'Carbohydrate (polysaccharide)', 'Nucleic acid', 'Protein'],
    correctIndex: 1,
    explanation: 'Chitin is a structural nitrogenous polysaccharide polymer.',
  },
  {
    id: 'qb11-2', conceptId: 'bio-11-c1', chapterId: 'bio-11', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'Cockroach mouthparts are adapted for:',
    options: ['Piercing and sucking', 'Chewing and biting', 'Siphoning', 'Sponging'],
    correctIndex: 1,
    explanation: 'Strong toothed mandibles let Periplaneta cut and chew solid food.',
  },
  {
    id: 'qb11-3', conceptId: 'bio-11-c1', chapterId: 'bio-11', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'Spiracles on the cockroach body serve primarily for:',
    options: ['Excretion', 'Respiration', 'Digestion', 'Reproduction'],
    correctIndex: 1,
    explanation: 'Ten pairs of spiracles admit air into the branching tracheal network.',
  },
  {
    id: 'qb11-4', conceptId: 'bio-11-c1', chapterId: 'bio-11', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'Which structure acts as the cockroach’s tongue in the digestive system?',
    options: ['Crop', 'Hypopharynx', 'Alary muscle', 'Ootheca'],
    correctIndex: 1,
    explanation: 'The median flexible hypopharynx lies in the mouth cavity and mixes food with saliva.',
  },
  {
    id: 'qb11-5', conceptId: 'bio-11-c1', chapterId: 'bio-11', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'The brain of a cockroach is formed by the:',
    options: ['Sub-oesophageal ganglion', 'Supra-oesophageal ganglion', 'Thoracic ganglion', 'Anal cercus'],
    correctIndex: 1,
    explanation: 'The bilobed supra-oesophageal ganglion above the oesophagus acts as the brain.',
  },

  // bio-12-c1 (5 MCQs)
  {
    id: 'qb12-1', conceptId: 'bio-12-c1', chapterId: 'bio-12', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'How many ATP and NADPH molecules are needed to fix 6 CO₂ into one glucose molecule in the Calvin (C₃) cycle?',
    options: ['6 ATP, 6 NADPH', '12 ATP, 6 NADPH', '18 ATP, 12 NADPH', '30 ATP, 18 NADPH'],
    correctIndex: 2,
    explanation: 'Each CO₂ takes 3 ATP + 2 NADPH, so 6 turns require 18 ATP and 12 NADPH.',
  },
  {
    id: 'qb12-2', conceptId: 'bio-12-c1', chapterId: 'bio-12', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'A chlorophyll molecule consists of a porphyrin head attached to a long:',
    options: ['Glucose chain', 'Phytol tail', 'Peptide loop', 'Phosphate tail'],
    correctIndex: 1,
    explanation: 'The hydrophobic phytol tail anchors chlorophyll inside thylakoid membranes.',
  },
  {
    id: 'qb12-3', conceptId: 'bio-12-c1', chapterId: 'bio-12', subjectId: 'biology', difficulty: 'Medium', published: true,
    prompt: 'Which statement about photorespiration is WRONG?',
    options: ['It involves chloroplast, peroxisome, and mitochondrion', 'It is a characteristic feature of C₄ plants', 'It loses ~25% of fixed carbon', 'It occurs under high O₂ and low CO₂'],
    correctIndex: 1,
    explanation: 'Photorespiration is wasteful in C₃ plants; C₄ plants eliminate it via Kranz anatomy.',
  },
  {
    id: 'qb12-4', conceptId: 'bio-12-c1', chapterId: 'bio-12', subjectId: 'biology', difficulty: 'Medium', published: true,
    prompt: 'What are the first stable products of CO₂ fixation in maize (C₄) and wheat (C₃) respectively?',
    options: ['3-PGA and OAA', 'OAA and 3-PGA', 'RuBP and malate', 'Glucose and sucrose'],
    correctIndex: 1,
    explanation: 'Maize initially fixes CO₂ into 4-carbon OAA; wheat forms 3-carbon 3-PGA.',
  },
  {
    id: 'qb12-5', conceptId: 'bio-12-c1', chapterId: 'bio-12', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'Photolysis (photo-oxidation) of water at PS II releases:',
    options: ['Glucose and ATP', 'Protons, electrons, and O₂', 'CO₂ and water', 'NADP⁺ and starch'],
    correctIndex: 1,
    explanation: '2H₂O → 4H⁺ + 4e⁻ + O₂↑ replaces PS II electrons and evolves oxygen.',
  },

  // bio-13-c1 (5 MCQs)
  {
    id: 'qb13-1', conceptId: 'bio-13-c1', chapterId: 'bio-13', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'Where does the Krebs (TCA) cycle occur inside a eukaryotic cell?',
    options: ['Cytoplasm', 'Mitochondrial matrix', 'Chloroplast stroma', 'Nucleus'],
    correctIndex: 1,
    explanation: 'All soluble TCA enzymes reside in the mitochondrial matrix.',
  },
  {
    id: 'qb13-2', conceptId: 'bio-13-c1', chapterId: 'bio-13', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'Per the Maharashtra Board balance sheet (Table 13.3), complete aerobic oxidation of one glucose molecule yields:',
    options: ['2 ATP', '18 ATP', '30 ATP', '38 ATP'],
    correctIndex: 3,
    explanation: '8 (glycolysis) + 6 (link reaction) + 24 (Krebs cycle) = 38 ATP.',
  },
  {
    id: 'qb13-3', conceptId: 'bio-13-c1', chapterId: 'bio-13', subjectId: 'biology', difficulty: 'Medium', published: true,
    prompt: 'Substrate-level phosphorylation (direct GTP/ATP formation) in the Krebs cycle takes place during:',
    options: ['Citrate → Isocitrate', 'Succinyl-CoA → Succinate', 'Malate → Oxaloacetate', 'Fumarate → Malate'],
    correctIndex: 1,
    explanation: 'Cleavage of the thioester bond in succinyl-CoA directly drives GDP → GTP.',
  },
  {
    id: 'qb13-4', conceptId: 'bio-13-c1', chapterId: 'bio-13', subjectId: 'biology', difficulty: 'Medium', published: true,
    prompt: 'Which respiratory pathway is omitted when fatty acids are oxidized for energy?',
    options: ['Glycolysis', 'Krebs cycle', 'Electron transport system', 'Oxidative phosphorylation'],
    correctIndex: 0,
    explanation: 'Fatty acids undergo β-oxidation straight into Acetyl-CoA, bypassing glycolysis.',
  },
  {
    id: 'qb13-5', conceptId: 'bio-13-c1', chapterId: 'bio-13', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'The Respiratory Quotient (RQ) for carbohydrates undergoing aerobic respiration is:',
    options: ['0.7', '0.9', '1.0', 'Infinity'],
    correctIndex: 2,
    explanation: '6 CO₂ evolved / 6 O₂ consumed = 1.0.',
  },

  // bio-14-c1 (5 MCQs)
  {
    id: 'qb14-1', conceptId: 'bio-14-c1', chapterId: 'bio-14', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'Digestive enzyme-secreting acinar cells are found in the:',
    options: ['Liver', 'Stomach', 'Pancreas', 'Small intestine'],
    correctIndex: 2,
    explanation: 'Pancreatic acini form the exocrine portion releasing pancreatic juice.',
  },
  {
    id: 'qb14-2', conceptId: 'bio-14-c1', chapterId: 'bio-14', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'Which type of tooth is present in the maximum number in adult humans?',
    options: ['Incisors', 'Canines', 'Premolars', 'Molars'],
    correctIndex: 3,
    explanation: 'Out of 32 adult teeth, 12 are molars (3 per quadrant).',
  },
  {
    id: 'qb14-3', conceptId: 'bio-14-c1', chapterId: 'bio-14', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'Which of the following is NOT a digestive role of the tongue?',
    options: ['Tasting food', 'Mixing food with saliva', 'Swallowing', 'Talking'],
    correctIndex: 3,
    explanation: 'Talking aids communication, not chemical or mechanical digestion.',
  },
  {
    id: 'qb14-4', conceptId: 'bio-14-c1', chapterId: 'bio-14', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'Pepsin secreted in the stomach acts as a:',
    options: ['Lipase', 'Amylase', 'Protease', 'Nuclease'],
    correctIndex: 2,
    explanation: 'Pepsin is an acidic protease breaking down proteins into peptones and proteoses.',
  },
  {
    id: 'qb14-5', conceptId: 'bio-14-c1', chapterId: 'bio-14', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'What is the physiological calorific value of 1 gram of fat?',
    options: ['4 kcal/g', '6 kcal/g', '9 kcal/g', '12 kcal/g'],
    correctIndex: 2,
    explanation: 'Fats provide 9 kcal/g, more than double carbohydrates or proteins (4 kcal/g).',
  },

  // bio-15-c1 (5 MCQs)
  {
    id: 'qb15-1', conceptId: 'bio-15-c1', chapterId: 'bio-15', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'The Proximal Convoluted Tubule (PCT) of a nephron is lined by:',
    options: ['Squamous cells', 'Cuboidal brush-border cells', 'Ciliated columnar cells', 'Transitional cells'],
    correctIndex: 1,
    explanation: 'Microvilli brush borders maximize surface area for selective reabsorption in PCT.',
  },
  {
    id: 'qb15-2', conceptId: 'bio-15-c1', chapterId: 'bio-15', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'Which nephron segment does NOT perform tubular secretion?',
    options: ['PCT', 'DCT', 'Loop of Henle', 'Collecting duct'],
    correctIndex: 2,
    explanation: 'Henle’s loop builds the medullary osmotic gradient via countercurrent multiplication, not active tubular secretion.',
  },
  {
    id: 'qb15-3', conceptId: 'bio-15-c1', chapterId: 'bio-15', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'The normal yellow colour of human urine is due to the pigment:',
    options: ['Haemoglobin', 'Melanin', 'Urochrome', 'Chlorophyll'],
    correctIndex: 2,
    explanation: 'Urochrome derives from bilirubin breakdown of aged RBCs.',
  },
  {
    id: 'qb15-4', conceptId: 'bio-15-c1', chapterId: 'bio-15', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'With GHP = 55 mmHg, BCOP = 30 mmHg, and CHP = 15 mmHg, the Effective Filtration Pressure (EFP) is:',
    options: ['10 mmHg', '25 mmHg', '40 mmHg', '100 mmHg'],
    correctIndex: 0,
    explanation: 'EFP = 55 − (30 + 15) = 10 mmHg drives ultrafiltration into Bowman’s capsule.',
  },
  {
    id: 'qb15-5', conceptId: 'bio-15-c1', chapterId: 'bio-15', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'Which two hormones jointly regulate urine volume and water–salt balance?',
    options: ['Insulin and glucagon', 'ADH and aldosterone', 'Thyroxine and adrenaline', 'Estrogen and progesterone'],
    correctIndex: 1,
    explanation: 'ADH controls water permeability of collecting ducts; aldosterone drives Na⁺ reabsorption.',
  },

  // bio-16-c1 (5 MCQs)
  {
    id: 'qb16-1', conceptId: 'bio-16-c1', chapterId: 'bio-16', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'The functional contractile unit of a striated skeletal muscle is the:',
    options: ['Neuron', 'Sarcomere', 'Nephron', 'Osteon'],
    correctIndex: 1,
    explanation: 'A sarcomere lies between two successive Z-lines and houses overlapping actin and myosin.',
  },
  {
    id: 'qb16-2', conceptId: 'bio-16-c1', chapterId: 'bio-16', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'Which bones form the human ankle joint?',
    options: ['Carpals', 'Tarsals', 'Metacarpals', 'Phalanges'],
    correctIndex: 1,
    explanation: 'Seven tarsals form each ankle; eight carpals form each wrist.',
  },
  {
    id: 'qb16-3', conceptId: 'bio-16-c1', chapterId: 'bio-16', subjectId: 'biology', difficulty: 'Easy', published: true,
    prompt: 'Muscle fatigue during intense sprinting occurs due to accumulation of:',
    options: ['Glycogen', 'Lactic acid', 'Urea', 'Glucose'],
    correctIndex: 1,
    explanation: 'Anaerobic glycolysis in oxygen-starved muscle fibres accumulates lactic acid.',
  },
  {
    id: 'qb16-4', conceptId: 'bio-16-c1', chapterId: 'bio-16', subjectId: 'biology', difficulty: 'Medium', published: true,
    prompt: 'Which pair is NOT an antagonistic muscle pair?',
    options: ['Flexor–extensor', 'Abductor–adductor', 'Sphincter–supinator', 'Pronator–supinator'],
    correctIndex: 2,
    explanation: 'Sphincter and supinator perform unrelated actions rather than opposing one another.',
  },
  {
    id: 'qb16-5', conceptId: 'bio-16-c1', chapterId: 'bio-16', subjectId: 'biology', difficulty: 'Medium', published: true,
    prompt: 'During muscle contraction, Ca²⁺ ions trigger sliding by:',
    options: ['Breaking actin filaments', 'Binding to troponin to expose active sites on actin', 'Digesting myosin heads', 'Forming lactic acid'],
    correctIndex: 1,
    explanation: 'Ca²⁺ binds troponin, displacing tropomyosin so myosin heads can form cross-bridges with actin.',
  },
];
