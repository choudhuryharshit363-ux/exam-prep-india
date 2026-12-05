export type Subject = "Physics" | "Chemistry" | "Mathematics" | "Biology";

export type Question = {
  id: string;
  subject: Subject;
  chapter: string;
  level: "Foundation" | "JEE Main" | "JEE Advanced" | "NEET";
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
};

// Original demonstration questions. This is a starter bank, not a complete syllabus or PYQ archive.
export const questions: Question[] = [
  { id: "phy-01", subject: "Physics", chapter: "Kinematics", level: "Foundation", prompt: "A ball is thrown vertically upward. At its highest point, its instantaneous velocity is…", options: ["Equal to its initial velocity", "Zero", "Equal to g", "Not defined"], answer: 1, explanation: "The ball momentarily changes direction at the highest point. Its instantaneous velocity is zero, although its acceleration due to gravity is still downward." },
  { id: "phy-02", subject: "Physics", chapter: "Laws of Motion", level: "JEE Main", prompt: "A 2 kg object accelerates at 3 m s⁻². What is the net force on it?", options: ["1.5 N", "5 N", "6 N", "9 N"], answer: 2, explanation: "Newton’s second law gives F = ma = 2 × 3 = 6 N." },
  { id: "phy-03", subject: "Physics", chapter: "Work, Energy & Power", level: "JEE Main", prompt: "The work done by a centripetal force on an object moving in a circle is…", options: ["Always positive", "Always negative", "Zero", "Equal to its kinetic energy"], answer: 2, explanation: "Centripetal force is perpendicular to the instantaneous displacement, so W = F·s = 0." },
  { id: "phy-04", subject: "Physics", chapter: "Electrostatics", level: "JEE Advanced", prompt: "Two identical point charges are separated by distance r. If their separation is doubled, the electrostatic force becomes…", options: ["F/2", "F/4", "2F", "4F"], answer: 1, explanation: "Coulomb’s law follows an inverse-square relationship: F ∝ 1/r². Doubling r reduces the force to one quarter." },
  { id: "chem-01", subject: "Chemistry", chapter: "Some Basic Concepts", level: "Foundation", prompt: "How many moles are present in 18 g of water? (Molar mass = 18 g mol⁻¹)", options: ["0.5 mol", "1 mol", "2 mol", "18 mol"], answer: 1, explanation: "Number of moles = given mass / molar mass = 18 / 18 = 1 mol." },
  { id: "chem-02", subject: "Chemistry", chapter: "Atomic Structure", level: "JEE Main", prompt: "Which quantum number primarily determines the shape of an atomic orbital?", options: ["Principal, n", "Azimuthal, ℓ", "Magnetic, mℓ", "Spin, ms"], answer: 1, explanation: "The azimuthal quantum number ℓ identifies the subshell and orbital shape: s, p, d, or f." },
  { id: "chem-03", subject: "Chemistry", chapter: "Equilibrium", level: "Foundation", prompt: "At 25°C, the pH of a neutral aqueous solution is…", options: ["0", "5", "7", "14"], answer: 2, explanation: "At 25°C, a neutral solution has [H⁺] = 10⁻⁷ mol L⁻¹, so pH = −log₁₀[H⁺] = 7." },
  { id: "chem-04", subject: "Chemistry", chapter: "Chemical Bonding", level: "JEE Advanced", prompt: "Which molecule has a linear molecular geometry?", options: ["H₂O", "NH₃", "CO₂", "SO₂"], answer: 2, explanation: "In CO₂, the central carbon has two electron domains and no lone pairs, giving a linear geometry with a 180° bond angle." },
  { id: "math-01", subject: "Mathematics", chapter: "Limits & Derivatives", level: "Foundation", prompt: "If f(x) = x², then f′(x) equals…", options: ["x", "2x", "x²", "2"], answer: 1, explanation: "By the power rule, d(xⁿ)/dx = nxⁿ⁻¹. Therefore d(x²)/dx = 2x." },
  { id: "math-02", subject: "Mathematics", chapter: "Trigonometry", level: "Foundation", prompt: "For every real θ, sin²θ + cos²θ is…", options: ["0", "1", "2", "Dependent on θ"], answer: 1, explanation: "This is the fundamental Pythagorean identity: sin²θ + cos²θ = 1." },
  { id: "math-03", subject: "Mathematics", chapter: "Permutations & Combinations", level: "JEE Main", prompt: "In how many ways can 3 distinct books be arranged on a shelf?", options: ["3", "6", "9", "12"], answer: 1, explanation: "The number of arrangements is 3! = 3 × 2 × 1 = 6." },
  { id: "math-04", subject: "Mathematics", chapter: "Coordinate Geometry", level: "JEE Advanced", prompt: "The distance between (0, 0) and (3, 4) is…", options: ["4", "5", "7", "25"], answer: 1, explanation: "Using the distance formula, d = √((3−0)² + (4−0)²) = √25 = 5." },
  { id: "bio-01", subject: "Biology", chapter: "Cell: The Unit of Life", level: "Foundation", prompt: "Which organelle is the primary site of photosynthesis in plant cells?", options: ["Mitochondrion", "Chloroplast", "Ribosome", "Nucleus"], answer: 1, explanation: "Chloroplasts contain chlorophyll and the membrane systems where photosynthesis takes place." },
  { id: "bio-02", subject: "Biology", chapter: "Cell: The Unit of Life", level: "NEET", prompt: "The fluid mosaic model describes the structure of the…", options: ["Cell wall", "Plasma membrane", "Nuclear envelope only", "Ribosome"], answer: 1, explanation: "The fluid mosaic model describes the plasma membrane as a dynamic phospholipid bilayer with proteins embedded in it." },
  { id: "bio-03", subject: "Biology", chapter: "Human Physiology", level: "Foundation", prompt: "The structural and functional unit of the kidney is the…", options: ["Neuron", "Alveolus", "Nephron", "Villus"], answer: 2, explanation: "Each nephron filters blood and helps form urine; it is the kidney’s basic functional unit." },
  { id: "bio-04", subject: "Biology", chapter: "Genetics & Evolution", level: "NEET", prompt: "A cross between Tt and Tt, where T is completely dominant, gives what expected phenotypic ratio?", options: ["1:1", "1:2:1", "3:1", "9:3:3:1"], answer: 2, explanation: "The genotypes are TT, Tt, Tt, and tt. Three show the dominant phenotype and one the recessive phenotype, giving 3:1." },
];

export const subjectDetails: { name: Subject; icon: string; tone: string; chapters: number; progress: number; next: string }[] = [
  { name: "Physics", icon: "◉", tone: "peach", chapters: 12, progress: 68, next: "Laws of Motion" },
  { name: "Chemistry", icon: "⌬", tone: "lilac", chapters: 10, progress: 42, next: "Chemical Bonding" },
  { name: "Mathematics", icon: "∑", tone: "mint", chapters: 16, progress: 81, next: "Limits & Derivatives" },
  { name: "Biology", icon: "❋", tone: "gold", chapters: 14, progress: 56, next: "Cell: The Unit of Life" },
];
