/**
 * CBSE Class 12 Board Exam 2026-27 Study Roadmap Dataset
 * Extended Timeline: August 1, 2026 to February 15, 2027 (28 Weeks, 3 Phases)
 * - Calendar Aligned: August 01, 2026 is Saturday.
 * - Phase 1 (Aug 01, 2026 – Jan 15, 2027): Pure NCERT PCM Study & Regular Weekly Revision
 * - Phase 2 (Jan 16, 2027 – Jan 31, 2027): First Intensive Revision & PYQ Practice (Post Jan 15)
 * - Phase 3 (Feb 01, 2027 – Feb 15, 2027): Final Board Preparation & Mock Tests (Post Jan 15)
 */

const ROADMAP_DATA = {
  meta: {
    title: "CBSE Class 12 Boards 2026-27 Study Roadmap",
    subtitle: "August 1, 2026 – January 15, 2027 (Pure NCERT Study) | Post-Jan 15 Revision & Board Mocks",
    targetExam: "CBSE Class 12 Board Exam 2027",
    dailyTargetHours: 5,
    totalWeeks: 28,
    dateRange: "Aug 01, 2026 - Feb 15, 2027",
    subjects: ["Mathematics", "Physics", "Chemistry"],
    phases: [
      { id: 1, name: "Phase 1: Pure NCERT Study & Weekly Revision", dates: "Aug 01, 2026 – Jan 15, 2027", goal: "Complete Class 12 NCERT PCM syllabus thoroughly with relaxed pacing and zero rush." },
      { id: 2, name: "Phase 2: Intensive Revision & PYQs", dates: "Jan 16 – Jan 31, 2027", goal: "Post-Jan 15 dedicated revision cycle + 10-year PYQ solving + weak topic practice." },
      { id: 3, name: "Phase 3: Final Board Mocks & Prep", dates: "Feb 01 – Feb 15, 2027", goal: "Post-Jan 15 final board mock papers, mandatory physics derivations & reaction charts." }
    ]
  },

  // Helper template for chapter notepad & multi-links
  createNotepad: (chapterName) => ({
    videos: [
      { label: `${chapterName} - One Shot / Full Concept Video`, url: "" },
      { label: `${chapterName} - Important NCERT Numericals & Derivations`, url: "" }
    ],
    notes: [
      { label: `${chapterName} - Class Handwritten Notes PDF`, url: "" },
      { label: `${chapterName} - Formula & Key Concepts Sheet`, url: "" }
    ],
    practice: [
      { label: `${chapterName} - NCERT Exercise Solutions`, url: "" },
      { label: `${chapterName} - Top 20 Past Year Board Questions (PYQs)`, url: "" }
    ],
    customNotes: `📌 [STUDY NOTEPAD - ${chapterName.toUpperCase()}]
- Key Formulas to Remember:
  • Formula 1: 
  • Formula 2: 
- Weak Concepts to Revisit:
  • Concept A: 
- Self Target: Complete NCERT Examples & back exercise questions.`
  }),

  // ----------------------------------------------------
  // SUBJECT-WISE CHAPTER ROADMAP (AUG 1, 2026 - JAN 15, 2027 PURE STUDY)
  // ----------------------------------------------------
  chapters: {
    Mathematics: [
      {
        id: "math-ch1",
        number: 1,
        name: "Relations and Functions",
        priority: "Moderate",
        prioritySymbol: "🟡",
        startDate: "Aug 03, 2026 (Mon)",
        endDate: "Aug 09, 2026 (Sun)",
        numberOfDays: 7,
        studyHours: 14,
        revisionFrequency: "Revise Monthly",
        topics: [
          "Types of Relations (Reflexive, Symmetric, Transitive, Equivalence)",
          "Types of Functions (One-one, Onto, Bijective)",
          "Composition of Functions & Invertible Functions (NCERT Core Problems)"
        ],
        links: [
          { label: "Video Lecture: Relations & Functions Full Concept", url: "https://www.youtube.com/watch?v=a8YasMSWFvc" },
          { label: "Handwritten Notes PDF: Class 12 Relations & Functions", url: "https://drive.google.com/file/d/1bO_7fssdD8ftCWtPDiecR6-dn9FTWnrf/view" },
          { label: "Practice Questions: LearnCBSE Class 12 Chapter 1", url: "https://www.learncbse.in/class-12-maths-important-questions-chapter-1/" },
          { label: "Practice MCQs: Sanfoundry Types of Relations", url: "https://www.sanfoundry.com/mathematics-questions-answers-types-relations/" }
        ],
        notepad: {
          videos: [
            { label: "Relations & Functions - Full Chapter One Shot", url: "" },
            { label: "Equivalence Relations & Bijective Functions Solved Examples", url: "" }
          ],
          notes: [
            { label: "Relations & Functions - Revision Notes PDF", url: "" },
            { label: "Quick Definition & Mapping Sheet", url: "" }
          ],
          practice: [
            { label: "NCERT Exercise 1.1 & 1.2 Step-by-Step Solutions", url: "" },
            { label: "Past 10 Years Board PYQs (Relations & Functions)", url: "" }
          ],
          customNotes: "📌 [MATH CH 1 NOTEPAD]\n- Remember proof steps for Equivalence Relations (Reflexive, Symmetric, Transitive).\n- Practice NCERT Miscellaneous Exercise Question 4 & 7."
        }
      },
      {
        id: "math-ch2",
        number: 2,
        name: "Inverse Trigonometric Functions",
        priority: "Easy",
        prioritySymbol: "🟢",
        startDate: "Aug 10, 2026 (Mon)",
        endDate: "Aug 14, 2026 (Fri)",
        numberOfDays: 5,
        studyHours: 10,
        revisionFrequency: "Revise before exams",
        topics: [
          "Domain, Range, Principal Value Branches of Inverse Trig Functions",
          "Graphs of Inverse Trigonometric Functions",
          "Simplification of Inverse Trig Expressions & Standard NCERT Identities"
        ],
        notepad: {
          videos: [
            { label: "Inverse Trig - Principal Value Branch Tricks", url: "" },
            { label: "Inverse Trig - NCERT Exemplar & Simplification Problems", url: "" }
          ],
          notes: [
            { label: "Inverse Trig Domain & Range Table", url: "" },
            { label: "Formula Sheet: Simplification Identities", url: "" }
          ],
          practice: [
            { label: "NCERT Ex 2.1 & 2.2 Solutions", url: "" },
            { label: "Inverse Trig Past Board Questions", url: "" }
          ],
          customNotes: "📌 [MATH CH 2 NOTEPAD]\n- Master the Principal Value Branch table (sin⁻¹, cos⁻¹, tan⁻¹, sec⁻¹, cosec⁻¹, cot⁻¹).\n- Pay attention to negative argument rules: cos⁻¹(-x) = π - cos⁻¹(x)."
        }
      },
      {
        id: "math-ch3",
        number: 3,
        name: "Matrices",
        priority: "Easy",
        prioritySymbol: "🟢",
        startDate: "Aug 17, 2026 (Mon)",
        endDate: "Aug 21, 2026 (Fri)",
        numberOfDays: 5,
        studyHours: 10,
        revisionFrequency: "Revise before exams",
        topics: [
          "Concept, Notation, Order, Equality & Types of Matrices",
          "Operations on Matrices (Addition, Multiplication, Scalar Multiplication)",
          "Transpose of a Matrix, Symmetric & Skew-symmetric Matrices"
        ],
        notepad: {
          videos: [
            { label: "Matrix Multiplication & Transpose One Shot", url: "" },
            { label: "Symmetric & Skew Symmetric Matrix Proofs", url: "" }
          ],
          notes: [
            { label: "Matrices Quick Formula & Properties PDF", url: "" }
          ],
          practice: [
            { label: "NCERT Matrix Multiplication Worksheet", url: "" }
          ],
          customNotes: "📌 [MATH CH 3 NOTEPAD]\n- AB ≠ BA in general for Matrix Multiplication.\n- Expressing any square matrix as sum of Symmetric and Skew-symmetric matrix: A = ½(A+A') + ½(A-A')."
        }
      },
      {
        id: "math-ch4",
        number: 4,
        name: "Determinants",
        priority: "Moderate",
        prioritySymbol: "🟡",
        startDate: "Aug 24, 2026 (Mon)",
        endDate: "Aug 30, 2026 (Sun)",
        numberOfDays: 7,
        studyHours: 14,
        revisionFrequency: "Revise Monthly",
        topics: [
          "Determinant of 2x2 and 3x3 Matrices",
          "Minors, Cofactors & Adjoint of a Matrix",
          "Inverse of a Matrix using Adjoint",
          "System of Linear Equations (Matrix Method & Applications)"
        ],
        notepad: {
          videos: [
            { label: "Matrix Inversion Method for System of Equations", url: "" },
            { label: "Adjoint & Cofactor Shortcuts", url: "" }
          ],
          notes: [
            { label: "Determinants Formulas & Properties Notes", url: "" }
          ],
          practice: [
            { label: "NCERT System of Equations 6-Mark Questions", url: "" }
          ],
          customNotes: "📌 [MATH CH 4 NOTEPAD]\n- Matrix Method: X = A⁻¹B where A⁻¹ = (1/|A|) * adj(A).\n- Check consistency: |A| ≠ 0 -> Unique solution."
        }
      },
      {
        id: "math-ch5",
        number: 5,
        name: "Continuity and Differentiability",
        priority: "Important",
        prioritySymbol: "🔴",
        startDate: "Aug 31, 2026 (Mon)",
        endDate: "Sep 13, 2026 (Sun)",
        numberOfDays: 14,
        studyHours: 28,
        revisionFrequency: "Revise every 2 weeks",
        topics: [
          "Continuity of a Function at a Point & in Intervals",
          "Differentiability, Chain Rule for Composite Functions",
          "Implicit Differentiation, Logarithmic Differentiation & Parametric Derivatives",
          "Second Order Derivatives"
        ],
        notepad: {
          videos: [
            { label: "Continuity at a Point - Step-by-Step Proofs", url: "" },
            { label: "Logarithmic Differentiation & Parametric Forms", url: "" },
            { label: "Second Order Derivatives NCERT Core Problems", url: "" }
          ],
          notes: [
            { label: "Calculus Differentiation Standard Formulas PDF", url: "" }
          ],
          practice: [
            { label: "NCERT Ex 5.1 to 5.7 Worked Solutions", url: "" },
            { label: "Past 10 Years Differentiation Board PYQs", url: "" }
          ],
          customNotes: "📌 [MATH CH 5 NOTEPAD]\n- Logarithmic differentiation is required when function is of form y = [f(x)]^g(x).\n- Pay special attention to second order derivative parametric problems."
        }
      },
      {
        id: "math-ch6",
        number: 6,
        name: "Application of Derivatives",
        priority: "Important",
        prioritySymbol: "🔴",
        startDate: "Sep 14, 2026 (Mon)",
        endDate: "Sep 25, 2026 (Fri)",
        numberOfDays: 12,
        studyHours: 24,
        revisionFrequency: "Revise every 2 weeks",
        topics: [
          "Rate of Change of Quantities",
          "Increasing and Decreasing Functions (Interval Finding)",
          "Maxima and Minima (First & Second Derivative Tests)",
          "Applied Geometry & Mensuration Word Problems (NCERT 6-Mark Questions)"
        ],
        notepad: {
          videos: [
            { label: "Maxima & Minima Mensuration Word Problems (6-Markers)", url: "" },
            { label: "Increasing & Decreasing Function Interval Tricks", url: "" }
          ],
          notes: [
            { label: "AOD Formula & Word Problem Templates", url: "" }
          ],
          practice: [
            { label: "NCERT AOD Miscellaneous Exercise Worked Out", url: "" }
          ],
          customNotes: "📌 [MATH CH 6 NOTEPAD]\n- Practice cylinder inside sphere & cone volume maximization 6-mark NCERT problems."
        }
      },
      {
        id: "math-ch7",
        number: 7,
        name: "Integrals",
        priority: "Important",
        prioritySymbol: "🔴",
        startDate: "Sep 28, 2026 (Mon)",
        endDate: "Oct 16, 2026 (Fri)",
        numberOfDays: 16,
        studyHours: 32,
        revisionFrequency: "Revise every 2 weeks",
        topics: [
          "Integration by Substitution & Trigonometric Identities",
          "Integration by Partial Fractions & Special Formulas",
          "Integration by Parts Method",
          "Definite Integrals as Limit of Sum & Fundamental Properties"
        ],
        notepad: {
          videos: [
            { label: "Indefinite Integration All Methods One Shot", url: "" },
            { label: "Definite Integration Properties (King & Queen Rules)", url: "" },
            { label: "Integration by Parts & Partial Fractions Masterclass", url: "" }
          ],
          notes: [
            { label: "Complete Integration Formula Sheet (All 25 Formulas)", url: "" }
          ],
          practice: [
            { label: "NCERT Ex 7.1 to 7.11 Complete Exercise Solutions", url: "" },
            { label: "Top 30 Mandatory Integration Board PYQs", url: "" }
          ],
          customNotes: "📌 [MATH CH 7 NOTEPAD]\n- Master Property 4: ∫₀ᵃ f(x)dx = ∫₀ᵃ f(a-x)dx (King's Rule).\n- ILATE rule for Integration by Parts."
        }
      },
      {
        id: "math-ch8",
        number: 8,
        name: "Application of Integrals",
        priority: "Moderate",
        prioritySymbol: "🟡",
        startDate: "Oct 19, 2026 (Mon)",
        endDate: "Oct 25, 2026 (Sun)",
        numberOfDays: 7,
        studyHours: 14,
        revisionFrequency: "Revise Monthly",
        topics: [
          "Area Under Simple Curves (Lines, Circles, Parabolas, Ellipses)",
          "Area Bounded Between Two Curves (Standard Intersections)"
        ],
        notepad: {
          videos: [
            { label: "Area Bounded by Parabola & Line", url: "" }
          ],
          notes: [
            { label: "AOI Curves & Intersections Summary PDF", url: "" }
          ],
          practice: [
            { label: "NCERT AOI Exercise 8.1 & 8.2 Solutions", url: "" }
          ],
          customNotes: "📌 [MATH CH 8 NOTEPAD]\n- Always draw neat sketch of curves & shade required region before integrating."
        }
      },
      {
        id: "math-ch9",
        number: 9,
        name: "Differential Equations",
        priority: "Important",
        prioritySymbol: "🔴",
        startDate: "Oct 26, 2026 (Mon)",
        endDate: "Nov 06, 2026 (Fri)",
        numberOfDays: 12,
        studyHours: 24,
        revisionFrequency: "Revise every 2 weeks",
        topics: [
          "Order and Degree of Differential Equations",
          "Variable Separable Method",
          "Homogeneous Differential Equations",
          "Linear Differential Equations (Integrating Factor Method)"
        ],
        notepad: {
          videos: [
            { label: "Integrating Factor & Linear DE One Shot", url: "" },
            { label: "Homogeneous DE Substitution Method (y = vx)", url: "" }
          ],
          notes: [
            { label: "Differential Equations Summary & Steps PDF", url: "" }
          ],
          practice: [
            { label: "NCERT DE Ex 9.4, 9.5, 9.6 Solutions", url: "" }
          ],
          customNotes: "📌 [MATH CH 9 NOTEPAD]\n- IF = e^(∫P dx). Solution: y·(IF) = ∫(Q·IF)dx + C."
        }
      },
      {
        id: "math-ch10",
        number: 10,
        name: "Vector Algebra",
        priority: "Moderate",
        prioritySymbol: "🟡",
        startDate: "Nov 09, 2026 (Mon)",
        endDate: "Nov 15, 2026 (Sun)",
        numberOfDays: 7,
        studyHours: 14,
        revisionFrequency: "Revise Monthly",
        topics: [
          "Position Vector, Direction Cosines & Direction Ratios",
          "Scalar (Dot) Product & Vector Projection",
          "Vector (Cross) Product & Area of Triangles/Parallelograms"
        ],
        notepad: {
          videos: [
            { label: "Vector Dot & Cross Product Complete Guide", url: "" }
          ],
          notes: [
            { label: "Vector Formulas & Projection Rules PDF", url: "" }
          ],
          practice: [
            { label: "Vector NCERT Core Questions", url: "" }
          ],
          customNotes: "📌 [MATH CH 10 NOTEPAD]\n- Projection of vector a on b = (a · b) / |b|.\n- Vector perpendicular to both a and b = a × b."
        }
      },
      {
        id: "math-ch11",
        number: 11,
        name: "Three Dimensional Geometry",
        priority: "Important",
        prioritySymbol: "🔴",
        startDate: "Nov 16, 2026 (Mon)",
        endDate: "Nov 29, 2026 (Sun)",
        numberOfDays: 14,
        studyHours: 28,
        revisionFrequency: "Revise every 2 weeks",
        topics: [
          "Direction Cosines & Direction Ratios of Line joining Two Points",
          "Vector and Cartesian Equation of a Line in 3D",
          "Coplanar Lines & Shortest Distance Between Two Skew Lines"
        ],
        notepad: {
          videos: [
            { label: "Shortest Distance Between Skew Lines Formula & Proof", url: "" },
            { label: "3D Lines Equations & Angles Masterclass", url: "" }
          ],
          notes: [
            { label: "3D Geometry Shortest Distance Formula Sheet", url: "" }
          ],
          practice: [
            { label: "NCERT 3D Geometry 6-Mark Questions", url: "" }
          ],
          customNotes: "📌 [MATH CH 11 NOTEPAD]\n- Shortest Distance d = |(b₁ × b₂) · (a₂ - a₁)| / |b₁ × b₂|."
        }
      },
      {
        id: "math-ch12",
        number: 12,
        name: "Linear Programming",
        priority: "Easy",
        prioritySymbol: "🟢",
        startDate: "Nov 30, 2026 (Mon)",
        endDate: "Dec 04, 2026 (Fri)",
        numberOfDays: 5,
        studyHours: 10,
        revisionFrequency: "Revise before exams",
        topics: [
          "Terminology: Constraints, Objective Function, Feasible Region",
          "Mathematical Formulation of LPP",
          "Graphical Solution using Corner Point Method"
        ],
        notepad: {
          videos: [
            { label: "LPP Corner Point Graphical Solution Method", url: "" }
          ],
          notes: [
            { label: "LPP Graph & Corner Points Summary", url: "" }
          ],
          practice: [
            { label: "NCERT LPP Word Problems", url: "" }
          ],
          customNotes: "📌 [MATH CH 12 NOTEPAD]\n- Shade feasible region carefully; test corner points in objective function Z = ax + by."
        }
      },
      {
        id: "math-ch13",
        number: 13,
        name: "Probability",
        priority: "Important",
        prioritySymbol: "🔴",
        startDate: "Dec 07, 2026 (Mon)",
        endDate: "Jan 15, 2027 (Fri)",
        numberOfDays: 14,
        studyHours: 28,
        revisionFrequency: "Revise every 2 weeks",
        topics: [
          "Conditional Probability & Independent Events",
          "Bayes' Theorem & Partition of Sample Space",
          "Random Variables & Probability Distribution (Mean & Variance)"
        ],
        notepad: {
          videos: [
            { label: "Bayes Theorem Step-by-Step Word Problems (6-Markers)", url: "" },
            { label: "Probability Distribution & Mean/Variance", url: "" }
          ],
          notes: [
            { label: "Probability Formulas & Bayes Tree Diagrams Notes", url: "" }
          ],
          practice: [
            { label: "NCERT Probability Miscellaneous Solutions", url: "" }
          ],
          customNotes: "📌 [MATH CH 13 NOTEPAD]\n- Bayes' Theorem: P(Eᵢ|A) = [P(Eᵢ)P(A|Eᵢ)] / ∑ [P(Eₖ)P(A|Eₖ)]."
        }
      }
    ],

    Physics: [
      {
        id: "phy-ch1",
        number: 1,
        name: "Electric Charges and Fields",
        priority: "Important",
        prioritySymbol: "🔴",
        startDate: "Aug 05, 2026 (Wed)",
        endDate: "Aug 16, 2026 (Sun)",
        numberOfDays: 12,
        studyHours: 24,
        revisionFrequency: "Revise every 2 weeks",
        topics: [
          "Quantization & Conservation of Electric Charge",
          "Coulomb's Law in Vector Form & Superposition Principle",
          "Electric Dipole (Axial & Equatorial Field Derivations)",
          "Gauss's Law & Applications (Wire, Sheet, Shell)"
        ],
        links: [
          { label: "Video Lecture: Electric Charges & Fields", url: "https://youtu.be/i_yT6CpUOTk?si=B4GcJC9A3_3g4GVm" },
          { label: "NCERT Handwritten Notes PDF: Collegedunia Ch 1", url: "https://collegedunia.com/articles/e-1731-ncert-handwritten-notes-class-12-physics-chapter-1-electric-charges-and-fields" },
          { label: "Practice MCQs: Sanfoundry Electric Charges Questions", url: "https://www.sanfoundry.com/physics-questions-answers-electric-charges/" },
          { label: "Practice MCQs: Sanfoundry Conductors & Insulators", url: "https://www.sanfoundry.com/physics-questions-answers-conductors-insulators/" }
        ],
        notepad: {
          videos: [
            { label: "Electric Dipole Axial & Equatorial Field Derivations", url: "" },
            { label: "Gauss Law & Applications (Wire, Sheet, Shell)", url: "" }
          ],
          notes: [
            { label: "Chapter 1 Electrostatics Derivations & Formulas PDF", url: "" }
          ],
          practice: [
            { label: "NCERT Ch 1 Back Exercise Solutions", url: "" }
          ],
          customNotes: "📌 [PHYSICS CH 1 NOTEPAD]\n- Master Axial field E_axial = 2kp/r³ and Equatorial field E_eq = kp/r³.\n- Practice Gauss law flux proofs."
        }
      },
      {
        id: "phy-ch2",
        number: 2,
        name: "Electrostatic Potential and Capacitance",
        priority: "Important",
        prioritySymbol: "🔴",
        startDate: "Aug 19, 2026 (Wed)",
        endDate: "Aug 30, 2026 (Sun)",
        numberOfDays: 12,
        studyHours: 24,
        revisionFrequency: "Revise every 2 weeks",
        topics: [
          "Electric Potential & Equipotential Surfaces",
          "Dielectrics & Polarization",
          "Parallel Plate Capacitor with/without Dielectric Slab",
          "Combinations of Capacitors & Stored Energy Derivation"
        ],
        notepad: {
          videos: [
            { label: "Parallel Plate Capacitor with Dielectric Slab Derivation", url: "" },
            { label: "Energy Stored in Capacitor U = ½CV² Proof", url: "" }
          ],
          notes: [
            { label: "Capacitance Formulas & Equipotential Notes", url: "" }
          ],
          practice: [
            { label: "Capacitor Circuit Numericals & PYQs", url: "" }
          ],
          customNotes: "📌 [PHYSICS CH 2 NOTEPAD]\n- Dielectric slab of thickness t: C = ε₀A / (d - t + t/K)."
        }
      },
      {
        id: "phy-ch3",
        number: 3,
        name: "Current Electricity",
        priority: "Important",
        prioritySymbol: "🔴",
        startDate: "Sep 02, 2026 (Wed)",
        endDate: "Sep 13, 2026 (Sun)",
        numberOfDays: 12,
        studyHours: 24,
        revisionFrequency: "Revise every 2 weeks",
        topics: [
          "Drift Velocity Derivation & Ohm's Law",
          "Temperature Dependence of Resistance",
          "EMF, Internal Resistance & Cell Combinations",
          "Kirchhoff's Laws & Wheatstone Bridge Applications"
        ],
        notepad: {
          videos: [
            { label: "Drift Velocity Expression v_d = eEτ/m Derivation", url: "" },
            { label: "Kirchhoff Laws & Circuit Solving Tricks", url: "" }
          ],
          notes: [
            { label: "Current Electricity Derivations & Circuits PDF", url: "" }
          ],
          practice: [
            { label: "Wheatstone Bridge & Kirchhoff Numericals", url: "" }
          ],
          customNotes: "📌 [PHYSICS CH 3 NOTEPAD]\n- Vector form of Ohm's Law: J = σE.\n- Kirchhoff's Loop Rule is based on Energy Conservation."
        }
      },
      {
        id: "phy-ch4",
        number: 4,
        name: "Moving Charges and Magnetism",
        priority: "Important",
        prioritySymbol: "🔴",
        startDate: "Sep 16, 2026 (Wed)",
        endDate: "Sep 27, 2026 (Sun)",
        numberOfDays: 12,
        studyHours: 24,
        revisionFrequency: "Revise every 2 weeks",
        topics: [
          "Biot-Savart Law & Circular Loop Field Derivation",
          "Ampere's Circuital Law & Solenoid Field",
          "Force Between Parallel Current Conductors",
          "Moving Coil Galvanometer (Conversion to Ammeter/Voltmeter)"
        ],
        notepad: {
          videos: [
            { label: "Biot-Savart Circular Coil Field on Axis Derivation", url: "" },
            { label: "Galvanometer to Ammeter & Voltmeter Conversions", url: "" }
          ],
          notes: [
            { label: "Magnetism Derivations & Formulas Sheet", url: "" }
          ],
          practice: [
            { label: "Galvanometer Conversion Solved PYQs", url: "" }
          ],
          customNotes: "📌 [PHYSICS CH 4 NOTEPAD]\n- Force per unit length between parallel wires: F/L = (μ₀ I₁ I₂) / (2π d)."
        }
      },
      {
        id: "phy-ch5",
        number: 5,
        name: "Magnetism and Matter",
        priority: "Easy",
        prioritySymbol: "🟢",
        startDate: "Sep 30, 2026 (Wed)",
        endDate: "Oct 04, 2026 (Sun)",
        numberOfDays: 5,
        studyHours: 10,
        revisionFrequency: "Revise before exams",
        topics: [
          "Bar Magnet as Equivalent Solenoid",
          "Earth's Magnetic Field Elements",
          "Diamagnetic, Paramagnetic & Ferromagnetic Materials"
        ],
        notepad: {
          videos: [
            { label: "Dia, Para & Ferromagnetic Material Properties Table", url: "" }
          ],
          notes: [
            { label: "Earth Magnetism & Material Properties Summary PDF", url: "" }
          ],
          practice: [
            { label: "NCERT Ch 5 Conceptual Questions", url: "" }
          ],
          customNotes: "📌 [PHYSICS CH 5 NOTEPAD]\n- Diamagnetic: χ is small & negative (recalled by magnet).\n- Ferromagnetic: χ is very large & positive."
        }
      },
      {
        id: "phy-ch6",
        number: 6,
        name: "Electromagnetic Induction",
        priority: "Moderate",
        prioritySymbol: "🟡",
        startDate: "Oct 07, 2026 (Wed)",
        endDate: "Oct 15, 2026 (Thu)",
        numberOfDays: 9,
        studyHours: 18,
        revisionFrequency: "Revise Monthly",
        topics: [
          "Faraday's Laws of EMI & Lenz's Law",
          "Motional EMF Derivation",
          "Self and Mutual Inductance & Eddy Currents"
        ],
        notepad: {
          videos: [
            { label: "Lenz Law & Motional EMF e = Blv Derivation", url: "" },
            { label: "Self Inductance L & Mutual Inductance M Solenoids", url: "" }
          ],
          notes: [
            { label: "EMI Formulas & Inductance Notes PDF", url: "" }
          ],
          practice: [
            { label: "Motional EMF & Inductance PYQs", url: "" }
          ],
          customNotes: "📌 [PHYSICS CH 6 NOTEPAD]\n- Self inductance of solenoid L = (μ₀ N² A) / l."
        }
      },
      {
        id: "phy-ch7",
        number: 7,
        name: "Alternating Current",
        priority: "Important",
        prioritySymbol: "🔴",
        startDate: "Oct 21, 2026 (Wed)",
        endDate: "Nov 01, 2026 (Sun)",
        numberOfDays: 12,
        studyHours: 24,
        revisionFrequency: "Revise every 2 weeks",
        topics: [
          "AC Voltage applied to L, C, R & Series LCR Circuit",
          "Phasor Diagrams & Impedance Derivation",
          "Resonance, Q-Factor & Power in AC Circuits",
          "Transformers Construction, Principle & Energy Losses"
        ],
        notepad: {
          videos: [
            { label: "Series LCR Impedance Z & Phasor Diagram Derivation", url: "" },
            { label: "Transformers Construction, Working & Energy Losses", url: "" }
          ],
          notes: [
            { label: "AC Circuits Phasor Diagrams & Formulas PDF", url: "" }
          ],
          practice: [
            { label: "Series LCR Resonance & Transformer Numericals", url: "" }
          ],
          customNotes: "📌 [PHYSICS CH 7 NOTEPAD]\n- Resonance Frequency f_r = 1 / (2π√(LC)). Power factor cosφ = R/Z."
        }
      },
      {
        id: "phy-ch8",
        number: 8,
        name: "Electromagnetic Waves",
        priority: "Easy",
        prioritySymbol: "🟢",
        startDate: "Nov 04, 2026 (Wed)",
        endDate: "Nov 08, 2026 (Sun)",
        numberOfDays: 5,
        studyHours: 10,
        revisionFrequency: "Revise before exams",
        topics: [
          "Displacement Current & Ampere-Maxwell Law",
          "EM Waves Characteristics & Transverse Nature",
          "Electromagnetic Spectrum (Radio to Gamma Rays & Uses)"
        ],
        notepad: {
          videos: [
            { label: "Displacement Current & EM Spectrum Wavelength Table", url: "" }
          ],
          notes: [
            { label: "EM Spectrum Uses & Frequency Chart", url: "" }
          ],
          practice: [
            { label: "EM Waves NCERT Back Exercise", url: "" }
          ],
          customNotes: "📌 [PHYSICS CH 8 NOTEPAD]\n- Displacement current i_d = ε₀ (dΦ_E / dt)."
        }
      },
      {
        id: "phy-ch9",
        number: 9,
        name: "Ray Optics and Optical Instruments",
        priority: "Important",
        prioritySymbol: "🔴",
        startDate: "Nov 11, 2026 (Wed)",
        endDate: "Nov 27, 2026 (Fri)",
        numberOfDays: 16,
        studyHours: 32,
        revisionFrequency: "Revise every 2 weeks",
        topics: [
          "Refraction at Spherical Surfaces & Lens Maker's Formula",
          "Total Internal Reflection & Applications",
          "Refraction through Prism & Dispersion",
          "Microscopes & Telescopes (Ray Diagrams & Magnifying Power)"
        ],
        notepad: {
          videos: [
            { label: "Lens Maker's Formula Step-by-Step Derivation", url: "" },
            { label: "Refraction through Prism Derivation & Graph", url: "" },
            { label: "Compound Microscope & Telescope Ray Diagrams", url: "" }
          ],
          notes: [
            { label: "Ray Optics All 8 Board Derivations & Ray Diagrams PDF", url: "" }
          ],
          practice: [
            { label: "Telescope/Microscope Solved Board PYQs", url: "" }
          ],
          customNotes: "📌 [PHYSICS CH 9 NOTEPAD]\n- Lens Maker Formula: 1/f = (μ-1)(1/R₁ - 1/R₂).\n- Telescope Magnifying Power M = -f_o / f_e."
        }
      },
      {
        id: "phy-ch10",
        number: 10,
        name: "Wave Optics",
        priority: "Important",
        prioritySymbol: "🔴",
        startDate: "Dec 02, 2026 (Wed)",
        endDate: "Dec 11, 2026 (Fri)",
        numberOfDays: 10,
        studyHours: 20,
        revisionFrequency: "Revise every 2 weeks",
        topics: [
          "Huygens Principle (Reflection & Refraction Proofs)",
          "Young's Double Slit Experiment (Fringe Width Derivation)",
          "Diffraction Single Slit & Brewster's Law of Polarization"
        ],
        notepad: {
          videos: [
            { label: "Huygens Proof of Laws of Reflection & Refraction", url: "" },
            { label: "Young's Double Slit Experiment Fringe Width β = λD/d Proof", url: "" }
          ],
          notes: [
            { label: "Wave Optics Interference vs Diffraction Notes PDF", url: "" }
          ],
          practice: [
            { label: "YDSE Fringe Width Numericals & PYQs", url: "" }
          ],
          customNotes: "📌 [PHYSICS CH 10 NOTEPAD]\n- Brewster's Law: μ = tan i_p."
        }
      },
      {
        id: "phy-ch11",
        number: 11,
        name: "Dual Nature of Radiation and Matter",
        priority: "Easy",
        prioritySymbol: "🟢",
        startDate: "Dec 16, 2026 (Wed)",
        endDate: "Dec 20, 2026 (Sun)",
        numberOfDays: 5,
        studyHours: 10,
        revisionFrequency: "Revise before exams",
        topics: [
          "Photoelectric Effect Observations & Einstein Equation",
          "De Broglie Wavelength of Matter Waves"
        ],
        notepad: {
          videos: [
            { label: "Photoelectric Effect Einstein Equation & Graphs", url: "" }
          ],
          notes: [
            { label: "Dual Nature Formula Sheet & Graphs PDF", url: "" }
          ],
          practice: [
            { label: "De Broglie Wavelength Numericals", url: "" }
          ],
          customNotes: "📌 [PHYSICS CH 11 NOTEPAD]\n- Einstein equation: K_max = hν - Φ₀ = eV₀."
        }
      },
      {
        id: "phy-ch12",
        number: 12,
        name: "Atoms",
        priority: "Easy",
        prioritySymbol: "🟢",
        startDate: "Dec 23, 2026 (Wed)",
        endDate: "Dec 27, 2026 (Sun)",
        numberOfDays: 5,
        studyHours: 10,
        revisionFrequency: "Revise before exams",
        topics: [
          "Alpha-particle Scattering & Rutherford Model",
          "Bohr's Atomic Model Postulates & Hydrogen Line Spectrum"
        ],
        notepad: {
          videos: [
            { label: "Bohr Atomic Model Radius & Energy Derivations", url: "" }
          ],
          notes: [
            { label: "Hydrogen Line Spectrum Formulas PDF", url: "" }
          ],
          practice: [
            { label: "Rydberg Formula Solved PYQs", url: "" }
          ],
          customNotes: "📌 [PHYSICS CH 12 NOTEPAD]\n- Radius r_n ∝ n², Energy E_n = -13.6 / n² eV."
        }
      },
      {
        id: "phy-ch13",
        number: 13,
        name: "Nuclei",
        priority: "Easy",
        prioritySymbol: "🟢",
        startDate: "Dec 30, 2026 (Wed)",
        endDate: "Jan 03, 2027 (Sun)",
        numberOfDays: 5,
        studyHours: 10,
        revisionFrequency: "Revise before exams",
        topics: [
          "Composition & Size of Nucleus",
          "Mass Defect & Binding Energy per Nucleon Curve",
          "Nuclear Fission & Fusion Reactions"
        ],
        notepad: {
          videos: [
            { label: "Binding Energy Curve Explanation & Mass Defect", url: "" }
          ],
          notes: [
            { label: "Nuclei Mass Defect & Energy Release Notes PDF", url: "" }
          ],
          practice: [
            { label: "Binding Energy Solved Problems", url: "" }
          ],
          customNotes: "📌 [PHYSICS CH 13 NOTEPAD]\n- Nuclear Radius R = R₀ A^(1/3) where R₀ ≈ 1.2 fm."
        }
      },
      {
        id: "phy-ch14",
        number: 14,
        name: "Semiconductor Electronics",
        priority: "Moderate",
        prioritySymbol: "🟡",
        startDate: "Jan 06, 2027 (Wed)",
        endDate: "Jan 15, 2027 (Fri)",
        numberOfDays: 10,
        studyHours: 20,
        revisionFrequency: "Revise Monthly",
        topics: [
          "Energy Bands (Intrinsic & Extrinsic Semiconductors)",
          "p-n Junction Diode Characteristics (Forward & Reverse Bias)",
          "Half-wave & Full-wave Rectifier Circuits"
        ],
        notepad: {
          videos: [
            { label: "Half Wave & Full Wave Rectifier Circuit Working", url: "" },
            { label: "Energy Band Diagram & Diode Characteristics", url: "" }
          ],
          notes: [
            { label: "Semiconductor Circuits & Diagrams PDF", url: "" }
          ],
          practice: [
            { label: "Rectifier & Diode Solved PYQs", url: "" }
          ],
          customNotes: "📌 [PHYSICS CH 14 NOTEPAD]\n- Full wave rectifier efficiency = 81.2%, Half wave = 40.6%."
        }
      }
    ],

    Chemistry: [
      {
        id: "chem-ch1",
        number: 1,
        name: "Solutions",
        priority: "Moderate",
        prioritySymbol: "🟡",
        startDate: "Aug 01, 2026 (Sat)",
        endDate: "Aug 08, 2026 (Sat)",
        numberOfDays: 8,
        studyHours: 16,
        revisionFrequency: "Revise Monthly",
        topics: [
          "Expressing Concentration (Molarity, Molality, Mole Fraction)",
          "Henry's Law & Raoult's Law (Ideal & Non-ideal Solutions)",
          "Colligative Properties & vant Hoff Factor"
        ],
        links: [
          { label: "Video Lecture: Solutions Full Chapter Video", url: "https://www.youtube.com/watch?v=rAchBEU49SQ" },
          { label: "Handwritten Notes PDF: Class 12 Solutions Drive Notes", url: "https://drive.google.com/file/d/1CLMz3aX1a84cQVowBfh7oSjo0y0lb28X/view?usp=drivesdk" },
          { label: "Revision Video: Solutions One Shot Quick Revision", url: "https://youtu.be/wONsfq3rw1w?si=pDr_3f-0YBdzQhWL" },
          { label: "Practice MCQs: Sanfoundry Types of Solutions", url: "https://www.sanfoundry.com/chemistry-questions-answers-types-solutions/" },
          { label: "Practice MCQs: Sanfoundry School Chemistry Questions", url: "https://www.sanfoundry.com/chemistry-multiple-choice-questions-schools/" }
        ],
        notepad: {
          videos: [
            { label: "Raoult's Law Ideal & Non-Ideal Solutions", url: "" },
            { label: "Colligative Properties & vant Hoff Factor Numericals", url: "" }
          ],
          notes: [
            { label: "Solutions Formulas & Colligative Summary PDF", url: "" }
          ],
          practice: [
            { label: "NCERT Solutions Intext & Exercise Numericals", url: "" }
          ],
          customNotes: "📌 [CHEMISTRY CH 1 NOTEPAD]\n- Osmotic Pressure π = iCRT.\n- Positive deviation from Raoult's law: ΔH_mix > 0, ΔV_mix > 0."
        }
      },
      {
        id: "chem-ch2",
        number: 2,
        name: "Electrochemistry",
        priority: "Important",
        prioritySymbol: "🔴",
        startDate: "Aug 14, 2026 (Fri)",
        endDate: "Aug 25, 2026 (Tue)",
        numberOfDays: 12,
        studyHours: 24,
        revisionFrequency: "Revise every 2 weeks",
        topics: [
          "Galvanic Cells, Standard Electrode Potential & Nernst Equation",
          "Molar Conductivity & Kohlrausch Law",
          "Electrolysis, Faraday's Laws & Primary/Secondary Batteries"
        ],
        notepad: {
          videos: [
            { label: "Nernst Equation Cell EMF Numericals", url: "" },
            { label: "Kohlrausch Law & Faraday's Laws Masterclass", url: "" }
          ],
          notes: [
            { label: "Electrochemistry Formula Sheet & Battery Reactions PDF", url: "" }
          ],
          practice: [
            { label: "NCERT Electrochemistry Core PYQs", url: "" }
          ],
          customNotes: "📌 [CHEMISTRY CH 2 NOTEPAD]\n- Nernst Equation: E_cell = E°_cell - (0.0591/n) log [Products]/[Reactants]."
        }
      },
      {
        id: "chem-ch3",
        number: 3,
        name: "Chemical Kinetics",
        priority: "Moderate",
        prioritySymbol: "🟡",
        startDate: "Aug 28, 2026 (Fri)",
        endDate: "Sep 05, 2026 (Sat)",
        numberOfDays: 9,
        studyHours: 18,
        revisionFrequency: "Revise Monthly",
        topics: [
          "Rate of Reaction, Order & Molecularity",
          "Integrated Rate Equations for Zero & First Order",
          "Half-life Period & Arrhenius Equation (Activation Energy)"
        ],
        notepad: {
          videos: [
            { label: "First Order Kinetics Rate Law & Half Life Derivation", url: "" },
            { label: "Arrhenius Equation Activation Energy Problems", url: "" }
          ],
          notes: [
            { label: "Chemical Kinetics Formulas & Graphs PDF", url: "" }
          ],
          practice: [
            { label: "NCERT Chemical Kinetics Solved Problems", url: "" }
          ],
          customNotes: "📌 [CHEMISTRY CH 3 NOTEPAD]\n- First order half life t½ = 0.693 / k (independent of initial concentration)."
        }
      },
      {
        id: "chem-ch4",
        number: 4,
        name: "The d- and f-Block Elements",
        priority: "Moderate",
        prioritySymbol: "🟡",
        startDate: "Sep 11, 2026 (Fri)",
        endDate: "Sep 19, 2026 (Sat)",
        numberOfDays: 9,
        studyHours: 18,
        revisionFrequency: "Revise Monthly",
        topics: [
          "d-Block Trends: Electronic Config, Oxidation States, Color, Magnetism",
          "Preparation & Properties of K2Cr2O7 & KMnO4",
          "Lanthanoid Contraction Causes & Consequences"
        ],
        notepad: {
          videos: [
            { label: "K2Cr2O7 & KMnO4 Preparation & Oxidizing Reactions", url: "" },
            { label: "Lanthanoid Contraction Reasoning Questions", url: "" }
          ],
          notes: [
            { label: "d & f Block Reasoning Answers Sheet PDF", url: "" }
          ],
          practice: [
            { label: "d-Block Board PYQs & Reasoning List", url: "" }
          ],
          customNotes: "📌 [CHEMISTRY CH 4 NOTEPAD]\n- Magnetic moment μ = √(n(n+2)) BM where n = number of unpaired electrons."
        }
      },
      {
        id: "chem-ch5",
        number: 5,
        name: "Coordination Compounds",
        priority: "Important",
        prioritySymbol: "🔴",
        startDate: "Sep 25, 2026 (Fri)",
        endDate: "Oct 06, 2026 (Tue)",
        numberOfDays: 12,
        studyHours: 24,
        revisionFrequency: "Revise every 2 weeks",
        topics: [
          "Werner's Theory & IUPAC Nomenclature",
          "Isomerism (Structural & Stereoisomerism)",
          "Valence Bond Theory (VBT) & Crystal Field Theory (CFT)"
        ],
        notepad: {
          videos: [
            { label: "Coordination IUPAC Nomenclature Rules", url: "" },
            { label: "VBT & CFT Octahedral / Tetrahedral Hybridization", url: "" }
          ],
          notes: [
            { label: "Coordination Compounds Formula & Isomerism Summary PDF", url: "" }
          ],
          practice: [
            { label: "IUPAC & VBT Solved NCERT Questions", url: "" }
          ],
          customNotes: "📌 [CHEMISTRY CH 5 NOTEPAD]\n- Strong field ligands (CN⁻, CO, NH₃) cause electron pairing; Weak field (F⁻, Cl⁻) do not."
        }
      },
      {
        id: "chem-ch6",
        number: 6,
        name: "Haloalkanes and Haloarenes",
        priority: "Moderate",
        prioritySymbol: "🟡",
        startDate: "Oct 16, 2026 (Fri)",
        endDate: "Oct 24, 2026 (Sat)",
        numberOfDays: 9,
        studyHours: 18,
        revisionFrequency: "Revise Monthly",
        topics: [
          "Preparation Methods of Haloalkanes & Haloarenes",
          "SN1 and SN2 Reaction Mechanisms & Reactivity Comparison",
          "Stereochemical Aspects (Chirality & Inversion)"
        ],
        notepad: {
          videos: [
            { label: "SN1 vs SN2 Reaction Mechanisms Masterclass", url: "" },
            { label: "Finkelstein & Swarts Reaction Tricks", url: "" }
          ],
          notes: [
            { label: "Organic Haloalkanes Reactions Mindmap PDF", url: "" }
          ],
          practice: [
            { label: "SN1 vs SN2 Reactivity Order PYQs", url: "" }
          ],
          customNotes: "📌 [CHEMISTRY CH 6 NOTEPAD]\n- SN1 order: 3° > 2° > 1° (via carbocation).\n- SN2 order: 1° > 2° > 3° (inversion of config)."
        }
      },
      {
        id: "chem-ch7",
        number: 7,
        name: "Alcohols, Phenols and Ethers",
        priority: "Moderate",
        prioritySymbol: "🟡",
        startDate: "Oct 30, 2026 (Fri)",
        endDate: "Nov 07, 2026 (Sat)",
        numberOfDays: 9,
        studyHours: 18,
        revisionFrequency: "Revise Monthly",
        topics: [
          "Preparation & Acidity Comparison of Alcohols & Phenols",
          "Name Reactions: Kolbe's Reaction, Reimer-Tiemann Reaction",
          "Preparation & Cleavage of Ethers"
        ],
        notepad: {
          videos: [
            { label: "Reimer-Tiemann & Kolbe Reactions Mechanisms", url: "" },
            { label: "Acidity of Phenols vs Alcohols Reasoning", url: "" }
          ],
          notes: [
            { label: "Alcohols & Phenols Name Reactions Chart PDF", url: "" }
          ],
          practice: [
            { label: "Ether Cleavage with HI Solved Questions", url: "" }
          ],
          customNotes: "📌 [CHEMISTRY CH 7 NOTEPAD]\n- Reimer-Tiemann reaction converts Phenol to Salicylaldehyde using CHCl₃ + NaOH."
        }
      },
      {
        id: "chem-ch8",
        number: 8,
        name: "Aldehydes, Ketones and Carboxylic Acids",
        priority: "Important",
        prioritySymbol: "🔴",
        startDate: "Nov 13, 2026 (Fri)",
        endDate: "Nov 27, 2026 (Fri)",
        numberOfDays: 14,
        studyHours: 28,
        revisionFrequency: "Revise every 2 weeks",
        topics: [
          "Nucleophilic Addition Reaction Mechanism",
          "Aldol Condensation & Cannizzaro Reaction",
          "Carboxylic Acids Preparation & Acidity Trends"
        ],
        notepad: {
          videos: [
            { label: "Aldol & Cross Aldol Condensation Mechanism", url: "" },
            { label: "Cannizzaro Reaction & Clemmensen Reduction", url: "" },
            { label: "Tollens & Fehling Test Distinguishing Tests", url: "" }
          ],
          notes: [
            { label: "Aldehydes & Ketones Conversions & Mechanisms PDF", url: "" }
          ],
          practice: [
            { label: "Organic Conversions 5-Mark Solved Board PYQs", url: "" }
          ],
          customNotes: "📌 [CHEMISTRY CH 8 NOTEPAD]\n- Aldol requires α-hydrogen; Cannizzaro requires NO α-hydrogen."
        }
      },
      {
        id: "chem-ch9",
        number: 9,
        name: "Amines",
        priority: "Moderate",
        prioritySymbol: "🟡",
        startDate: "Dec 04, 2026 (Fri)",
        endDate: "Dec 13, 2026 (Sun)",
        numberOfDays: 9,
        studyHours: 18,
        revisionFrequency: "Revise Monthly",
        topics: [
          "Gabriel Phthalimide & Hoffmann Bromamide Reactions",
          "Basicity of Amines in Aqueous/Gas Phase",
          "Distinguishing Tests (Hinsberg Test, Carbylamine Test)"
        ],
        notepad: {
          videos: [
            { label: "Gabriel Phthalimide & Hoffmann Bromamide Reactions", url: "" },
            { label: "Basicity Order of Amines in Aqueous Solution", url: "" }
          ],
          notes: [
            { label: "Amines Tests & Reactions Summary PDF", url: "" }
          ],
          practice: [
            { label: "Carbylamine & Hinsberg Test Solved PYQs", url: "" }
          ],
          customNotes: "📌 [CHEMISTRY CH 9 NOTEPAD]\n- Aqueous basicity order for (CH₃)₂NH > CH₃NH₂ > (CH₃)₃N (2° > 1° > 3°)."
        }
      },
      {
        id: "chem-ch10",
        number: 10,
        name: "Biomolecules",
        priority: "Easy",
        prioritySymbol: "🟢",
        startDate: "Dec 18, 2026 (Fri)",
        endDate: "Jan 15, 2027 (Fri)",
        numberOfDays: 10,
        studyHours: 20,
        revisionFrequency: "Revise before exams",
        topics: [
          "Glucose Open & Cyclic Structure Reactions",
          "Proteins: Amino Acids, Peptide Bond, Primary to Quaternary Structure",
          "Nucleic Acids (DNA vs RNA Differences)"
        ],
        notepad: {
          videos: [
            { label: "Glucose Structure Proof Reactions (HI, HNO₃, Br₂ water)", url: "" },
            { label: "Proteins Primary/Secondary Structure & Denaturation", url: "" }
          ],
          notes: [
            { label: "Biomolecules Glucose Reactions & DNA/RNA Differences PDF", url: "" }
          ],
          practice: [
            { label: "Biomolecules NCERT Exercise Solutions", url: "" }
          ],
          customNotes: "📌 [CHEMISTRY CH 10 NOTEPAD]\n- Glucose + HI -> n-hexane (proves straight 6-carbon chain)."
        }
      }
    ]
  },

  // ----------------------------------------------------
  // WEEKLY ROADMAP PLAN (WEEKS 1 TO 28 COMPLETE SCHEDULE)
  // ----------------------------------------------------
  weeks: [
    {
      weekNumber: 1,
      phaseId: 1,
      phaseName: "Phase 1: Pure NCERT Study",
      title: "Week 1",
      dateRange: "Aug 01 (Sat) - Aug 07 (Fri), 2026",
      dailyPlan: [
        { days: "Sat - Sun (Aug 01 - Aug 02)", subject: "Chemistry", chapter: "Solutions", topicsToCover: "Concentration terms: Molarity, Molality, Mole fraction & Henry's Law.", estimatedHours: 5 },
        { days: "Mon - Tue (Aug 03 - Aug 04)", subject: "Mathematics", chapter: "Relations and Functions", topicsToCover: "Reflexive, Symmetric, Transitive & Equivalence relations.", estimatedHours: 5 },
        { days: "Wed - Thu (Aug 05 - Aug 06)", subject: "Physics", chapter: "Electric Charges and Fields", topicsToCover: "Quantization of charge, Coulomb's Law in vector form.", estimatedHours: 5 },
        { days: "Fri - Sat (Aug 07 - Aug 08)", subject: "Chemistry", chapter: "Solutions", topicsToCover: "Raoult's Law & Ideal/Non-ideal solutions.", estimatedHours: 5 },
        { days: "Sunday (Aug 09)", subject: "All Subjects", chapter: "Weekly Revision & Backlog", topicsToCover: "Weekly formulas recap, NCERT exercise problem solving.", estimatedHours: 5 }
      ],
      notepad: {
        videos: [
          { label: "Week 1 - Chemistry Solutions Concentration Terms", url: "" },
          { label: "Week 1 - Math Relations Types", url: "" }
        ],
        notes: [{ label: "Week 1 Summary Formula Sheet PDF", url: "" }],
        practice: [{ label: "Week 1 Practice Set", url: "" }],
        customNotes: "📌 [WEEK 1 STUDY NOTEPAD]\n- Target: Complete 35 hours.\n- Focus: Solutions Molarity/Molality formulas and Relations proofs."
      }
    },
    {
      weekNumber: 2,
      phaseId: 1,
      phaseName: "Phase 1: Pure NCERT Study",
      title: "Week 2",
      dateRange: "Aug 08 (Sat) - Aug 14 (Fri), 2026",
      dailyPlan: [
        { days: "Mon - Tue (Aug 10 - Aug 11)", subject: "Mathematics", chapter: "Inverse Trig Functions", topicsToCover: "Domain, Range & Principal value branches of Inverse Trig functions.", estimatedHours: 5 },
        { days: "Wed - Thu (Aug 12 - Aug 13)", subject: "Physics", chapter: "Electric Charges and Fields", topicsToCover: "Electric Dipole axial & equatorial field derivations, Gauss's Law.", estimatedHours: 5 },
        { days: "Fri - Sat (Aug 14 - Aug 15)", subject: "Chemistry", chapter: "Solutions & Electrochemistry", topicsToCover: "Colligative properties & intro to Galvanic cells.", estimatedHours: 5 },
        { days: "Sunday (Aug 16)", subject: "All Subjects", chapter: "Weekly Revision & Backlog", topicsToCover: "Gauss Law derivations & Raoult's Law numericals recap.", estimatedHours: 5 }
      ],
      notepad: {
        videos: [{ label: "Week 2 - Inverse Trig & Gauss Law Video", url: "" }],
        notes: [{ label: "Week 2 Summary Notes", url: "" }],
        practice: [{ label: "Week 2 Practice Worksheet", url: "" }],
        customNotes: "📌 [WEEK 2 STUDY NOTEPAD]\n- Complete Gauss Law 3 derivations."
      }
    },
    {
      weekNumber: 3,
      phaseId: 1,
      phaseName: "Phase 1: Pure NCERT Study",
      title: "Week 3",
      dateRange: "Aug 15 (Sat) - Aug 21 (Fri), 2026",
      dailyPlan: [
        { days: "Mon - Tue (Aug 17 - Aug 18)", subject: "Mathematics", chapter: "Matrices", topicsToCover: "Matrix operations: Addition, Multiplication, Transpose & Symmetric matrices.", estimatedHours: 5 },
        { days: "Wed - Thu (Aug 19 - Aug 20)", subject: "Physics", chapter: "Electrostatic Potential & Capacitance", topicsToCover: "Electric potential due to point charge & dipole, Equipotential surfaces.", estimatedHours: 5 },
        { days: "Fri - Sat (Aug 21 - Aug 22)", subject: "Chemistry", chapter: "Electrochemistry", topicsToCover: "Standard electrode potential, Nernst Equation & Gibbs Energy.", estimatedHours: 5 },
        { days: "Sunday (Aug 23)", subject: "All Subjects", chapter: "Weekly Revision & Backlog", topicsToCover: "Nernst equation numericals & matrix multiplication drill.", estimatedHours: 5 }
      ],
      notepad: {
        videos: [{ label: "Week 3 - Matrices & Nernst Equation Video", url: "" }],
        notes: [{ label: "Week 3 Summary Notes", url: "" }],
        practice: [{ label: "Week 3 Practice Set", url: "" }],
        customNotes: "📌 [WEEK 3 STUDY NOTEPAD]\n- Practice matrix multiplication problems."
      }
    },
    {
      weekNumber: 4,
      phaseId: 1,
      phaseName: "Phase 1: Pure NCERT Study",
      title: "Week 4",
      dateRange: "Aug 22 (Sat) - Aug 28 (Fri), 2026",
      dailyPlan: [
        { days: "Mon - Tue (Aug 24 - Aug 25)", subject: "Mathematics", chapter: "Determinants", topicsToCover: "Determinants of 3x3 matrix, Minors, Cofactors & Adjoint formula.", estimatedHours: 5 },
        { days: "Wed - Thu (Aug 26 - Aug 27)", subject: "Physics", chapter: "Electrostatic Potential & Capacitance", topicsToCover: "Parallel plate capacitor with dielectric, Series & parallel capacitor combinations.", estimatedHours: 5 },
        { days: "Fri - Sat (Aug 28 - Aug 29)", subject: "Chemistry", chapter: "Electrochemistry & Kinetics", topicsToCover: "Molar conductivity, Kohlrausch Law & intro to Chemical Kinetics rate laws.", estimatedHours: 5 },
        { days: "Sunday (Aug 30)", subject: "All Subjects", chapter: "Weekly Revision & Backlog", topicsToCover: "Capacitance derivations & matrix inverse practice.", estimatedHours: 5 }
      ],
      notepad: {
        videos: [{ label: "Week 4 - Determinants & Capacitance Video", url: "" }],
        notes: [{ label: "Week 4 Summary Notes", url: "" }],
        practice: [{ label: "Week 4 Practice Set", url: "" }],
        customNotes: "📌 [WEEK 4 STUDY NOTEPAD]\n- Complete August Month Revision Check."
      }
    },
    {
      weekNumber: 5,
      phaseId: 1,
      phaseName: "Phase 1: Pure NCERT Study",
      title: "Week 5",
      dateRange: "Aug 29 (Sat) - Sep 04 (Fri), 2026",
      dailyPlan: [
        { days: "Mon - Tue (Aug 31 - Sep 01)", subject: "Mathematics", chapter: "Continuity and Differentiability", topicsToCover: "Continuity at a point, Differentiability & Chain Rule derivatives.", estimatedHours: 5 },
        { days: "Wed - Thu (Sep 02 - Sep 03)", subject: "Physics", chapter: "Current Electricity", topicsToCover: "Drift velocity derivation, Vector form of Ohm's law, Resistance temperature dependence.", estimatedHours: 5 },
        { days: "Fri - Sat (Sep 04 - Sep 05)", subject: "Chemistry", chapter: "Chemical Kinetics", topicsToCover: "Integrated rate equations for zero and first order reactions & half-life.", estimatedHours: 5 },
        { days: "Sunday (Sep 06)", subject: "All Subjects", chapter: "Weekly Revision & Backlog", topicsToCover: "Drift velocity numericals & First-order kinetics practice.", estimatedHours: 5 }
      ],
      notepad: {
        videos: [{ label: "Week 5 - Continuity & Drift Velocity Video", url: "" }],
        notes: [{ label: "Week 5 Notes", url: "" }],
        practice: [{ label: "Week 5 Practice Set", url: "" }],
        customNotes: "📌 [WEEK 5 STUDY NOTEPAD]\n- Focus: Drift velocity formula derivation."
      }
    },
    {
      weekNumber: 6,
      phaseId: 1,
      phaseName: "Phase 1: Pure NCERT Study",
      title: "Week 6",
      dateRange: "Sep 05 (Sat) - Sep 11 (Fri), 2026",
      dailyPlan: [
        { days: "Mon - Tue (Sep 07 - Sep 08)", subject: "Mathematics", chapter: "Continuity & Differentiability", topicsToCover: "Implicit functions differentiation, Derivatives of Inverse Trig Functions.", estimatedHours: 5 },
        { days: "Wed - Thu (Sep 09 - Sep 10)", subject: "Physics", chapter: "Current Electricity", topicsToCover: "EMF, Cell internal resistance, Cell combinations, Kirchhoff's Laws.", estimatedHours: 5 },
        { days: "Fri - Sat (Sep 11 - Sep 12)", subject: "Chemistry", chapter: "The d- and f-Block Elements", topicsToCover: "d-block general properties, Oxidation states, Color & Magnetic properties.", estimatedHours: 5 },
        { days: "Sunday (Sep 13)", subject: "All Subjects", chapter: "Weekly Revision & Backlog", topicsToCover: "Kirchhoff loop numericals & kinetics rate constant drill.", estimatedHours: 5 }
      ],
      notepad: {
        videos: [{ label: "Week 6 - Kirchhoff Laws & d-Block Video", url: "" }],
        notes: [{ label: "Week 6 Notes", url: "" }],
        practice: [{ label: "Week 6 Practice Set", url: "" }],
        customNotes: "📌 [WEEK 6 STUDY NOTEPAD]\n- Kirchhoff's loop rule numerical practice."
      }
    },
    {
      weekNumber: 7,
      phaseId: 1,
      phaseName: "Phase 1: Pure NCERT Study",
      title: "Week 7",
      dateRange: "Sep 12 (Sat) - Sep 18 (Fri), 2026",
      dailyPlan: [
        { days: "Mon - Tue (Sep 14 - Sep 15)", subject: "Mathematics", chapter: "Application of Derivatives", topicsToCover: "Rate of change of quantities, Increasing & Decreasing functions criteria.", estimatedHours: 5 },
        { days: "Wed - Thu (Sep 16 - Sep 17)", subject: "Physics", chapter: "Moving Charges and Magnetism", topicsToCover: "Biot-Savart Law & application to circular coil, Ampere's Circuital Law.", estimatedHours: 5 },
        { days: "Fri - Sat (Sep 18 - Sep 19)", subject: "Chemistry", chapter: "The d- and f-Block Elements", topicsToCover: "Potassium dichromate & permanganate reactions, Lanthanoid contraction.", estimatedHours: 5 },
        { days: "Sunday (Sep 20)", subject: "All Subjects", chapter: "Weekly Revision & Backlog", topicsToCover: "Biot-Savart circular coil derivations & Monotonicity intervals.", estimatedHours: 5 }
      ],
      notepad: {
        videos: [{ label: "Week 7 - AOD & Biot-Savart Video", url: "" }],
        notes: [{ label: "Week 7 Notes", url: "" }],
        practice: [{ label: "Week 7 Practice Set", url: "" }],
        customNotes: "📌 [WEEK 7 STUDY NOTEPAD]\n- Biot-Savart law circular loop field derivation."
      }
    },
    {
      weekNumber: 8,
      phaseId: 1,
      phaseName: "Phase 1: Pure NCERT Study",
      title: "Week 8",
      dateRange: "Sep 19 (Sat) - Sep 25 (Fri), 2026",
      dailyPlan: [
        { days: "Mon - Tue (Sep 21 - Sep 22)", subject: "Mathematics", chapter: "Application of Derivatives", topicsToCover: "Maxima and Minima (First and Second derivative tests, word problems).", estimatedHours: 5 },
        { days: "Wed - Thu (Sep 23 - Sep 24)", subject: "Physics", chapter: "Moving Charges and Magnetism", topicsToCover: "Force between parallel conductors, Moving Coil Galvanometer conversion.", estimatedHours: 5 },
        { days: "Fri - Sat (Sep 25 - Sep 26)", subject: "Chemistry", chapter: "Coordination Compounds", topicsToCover: "Werner's Theory, Ligands, Oxidation states & IUPAC Nomenclature.", estimatedHours: 5 },
        { days: "Sunday (Sep 27)", subject: "All Subjects", chapter: "Weekly Revision & Backlog", topicsToCover: "Galvanometer conversion practice & AOD Maxima-Minima NCERT problems.", estimatedHours: 5 }
      ],
      notepad: {
        videos: [{ label: "Week 8 - Maxima Minima & Galvanometer Video", url: "" }],
        notes: [{ label: "Week 8 Notes", url: "" }],
        practice: [{ label: "Week 8 Practice Set", url: "" }],
        customNotes: "📌 [WEEK 8 STUDY NOTEPAD]\n- Maxima Minima mensuration 6-mark word problems."
      }
    },
    {
      weekNumber: 9,
      phaseId: 1,
      phaseName: "Phase 1: Pure NCERT Study",
      title: "Week 9",
      dateRange: "Sep 26 (Sat) - Oct 02 (Fri), 2026",
      dailyPlan: [
        { days: "Mon - Tue (Sep 28 - Sep 29)", subject: "Mathematics", chapter: "Integrals", topicsToCover: "Integration as anti-derivative, Standard integral formulas & Substitution method.", estimatedHours: 5 },
        { days: "Wed - Thu (Sep 30 - Oct 01)", subject: "Physics", chapter: "Magnetism and Matter", topicsToCover: "Bar magnet, Earth's magnetic field & Magnetic material properties.", estimatedHours: 5 },
        { days: "Fri - Sat (Oct 02 - Oct 03)", subject: "Chemistry", chapter: "Coordination Compounds", topicsToCover: "Isomerism in coordination complexes, Valence Bond Theory (VBT).", estimatedHours: 5 },
        { days: "Sunday (Oct 04)", subject: "All Subjects", chapter: "Weekly Revision & Backlog", topicsToCover: "VBT Octahedral/Tetrahedral hybridization practice & Substitution integrals.", estimatedHours: 5 }
      ],
      notepad: {
        videos: [{ label: "Week 9 - Integrals Intro & VBT Video", url: "" }],
        notes: [{ label: "Week 9 Notes", url: "" }],
        practice: [{ label: "Week 9 Practice Set", url: "" }],
        customNotes: "📌 [WEEK 9 STUDY NOTEPAD]\n- Master 15 basic integration formulas."
      }
    },
    {
      weekNumber: 10,
      phaseId: 1,
      phaseName: "Phase 1: Pure NCERT Study",
      title: "Week 10",
      dateRange: "Oct 03 (Sat) - Oct 09 (Fri), 2026",
      dailyPlan: [
        { days: "Mon - Tue (Oct 05 - Oct 06)", subject: "Mathematics", chapter: "Integrals", topicsToCover: "Integration using Trigonometric Identities & Partial Fractions.", estimatedHours: 5 },
        { days: "Wed - Thu (Oct 07 - Oct 08)", subject: "Physics", chapter: "Electromagnetic Induction", topicsToCover: "Faraday's Laws of EMI, Lenz's Law, Motional EMF & Eddy Currents.", estimatedHours: 5 },
        { days: "Fri - Sat (Oct 09 - Oct 10)", subject: "Chemistry", chapter: "Coordination Compounds", topicsToCover: "Crystal Field Theory (CFT) splitting, Spectrochemical series & applications.", estimatedHours: 5 },
        { days: "Sunday (Oct 11)", subject: "All Subjects", chapter: "Weekly Revision & Backlog", topicsToCover: "Lenz law conceptual questions & Partial fraction integration drill.", estimatedHours: 5 }
      ],
      notepad: {
        videos: [{ label: "Week 10 - Partial Fractions & EMI Video", url: "" }],
        notes: [{ label: "Week 10 Notes", url: "" }],
        practice: [{ label: "Week 10 Practice Set", url: "" }],
        customNotes: "📌 [WEEK 10 STUDY NOTEPAD]\n- Partial fraction 3 standard forms."
      }
    },
    {
      weekNumber: 11,
      phaseId: 1,
      phaseName: "Phase 1: Pure NCERT Study",
      title: "Week 11",
      dateRange: "Oct 10 (Sat) - Oct 16 (Fri), 2026",
      dailyPlan: [
        { days: "Mon - Tue (Oct 12 - Oct 13)", subject: "Mathematics", chapter: "Integrals", topicsToCover: "Integration by Parts method & Special Integrals formulas.", estimatedHours: 5 },
        { days: "Wed - Thu (Oct 14 - Oct 15)", subject: "Physics", chapter: "Electromagnetic Induction & AC", topicsToCover: "Self and Mutual Inductance, Intro to AC peak vs RMS values.", estimatedHours: 5 },
        { days: "Fri - Sat (Oct 16 - Oct 17)", subject: "Chemistry", chapter: "Haloalkanes and Haloarenes", topicsToCover: "Classification, Nomenclature & Methods of Preparation of Haloalkanes.", estimatedHours: 5 },
        { days: "Sunday (Oct 18)", subject: "All Subjects", chapter: "Weekly Revision & Backlog", topicsToCover: "Integration by parts drill & Inductance numericals.", estimatedHours: 5 }
      ],
      notepad: {
        videos: [{ label: "Week 11 - Integration by Parts & Haloalkanes Video", url: "" }],
        notes: [{ label: "Week 11 Notes", url: "" }],
        practice: [{ label: "Week 11 Practice Set", url: "" }],
        customNotes: "📌 [WEEK 11 STUDY NOTEPAD]\n- Integration by parts ILATE rule."
      }
    },
    {
      weekNumber: 12,
      phaseId: 1,
      phaseName: "Phase 1: Pure NCERT Study",
      title: "Week 12",
      dateRange: "Oct 17 (Sat) - Oct 23 (Fri), 2026",
      dailyPlan: [
        { days: "Mon - Tue (Oct 19 - Oct 20)", subject: "Mathematics", chapter: "Application of Integrals", topicsToCover: "Area bounded under simple curves (Circles, Parabolas, Lines).", estimatedHours: 5 },
        { days: "Wed - Thu (Oct 21 - Oct 22)", subject: "Physics", chapter: "Alternating Current", topicsToCover: "AC through L, C, R individually, Series LCR Circuit & Resonance.", estimatedHours: 5 },
        { days: "Fri - Sat (Oct 23 - Oct 24)", subject: "Chemistry", chapter: "Haloalkanes and Haloarenes", topicsToCover: "SN1 and SN2 Reaction mechanisms & stereochemical aspects.", estimatedHours: 5 },
        { days: "Sunday (Oct 25)", subject: "All Subjects", chapter: "Weekly Revision & Backlog", topicsToCover: "LCR resonance problems & SN1 vs SN2 reactivity order practice.", estimatedHours: 5 }
      ],
      notepad: {
        videos: [{ label: "Week 12 - LCR Circuit & SN1 SN2 Video", url: "" }],
        notes: [{ label: "Week 12 Notes", url: "" }],
        practice: [{ label: "Week 12 Practice Set", url: "" }],
        customNotes: "📌 [WEEK 12 STUDY NOTEPAD]\n- Series LCR resonance impedance derivation."
      }
    },
    {
      weekNumber: 13,
      phaseId: 1,
      phaseName: "Phase 1: Pure NCERT Study",
      title: "Week 13",
      dateRange: "Oct 24 (Sat) - Oct 30 (Fri), 2026",
      dailyPlan: [
        { days: "Mon - Tue (Oct 26 - Oct 27)", subject: "Mathematics", chapter: "Differential Equations", topicsToCover: "Order & Degree of DE, Variable Separable method.", estimatedHours: 5 },
        { days: "Wed - Thu (Oct 28 - Oct 29)", subject: "Physics", chapter: "Alternating Current & EM Waves", topicsToCover: "AC Transformers & Generators. Displacement current & EM spectrum.", estimatedHours: 5 },
        { days: "Fri - Sat (Oct 30 - Oct 31)", subject: "Chemistry", chapter: "Alcohols, Phenols and Ethers", topicsToCover: "Nomenclature, Preparation & Acidity of Alcohols & Phenols.", estimatedHours: 5 },
        { days: "Sunday (Nov 01)", subject: "All Subjects", chapter: "Weekly Revision & Backlog", topicsToCover: "Transformer efficiency problems & Variable separable DE drill.", estimatedHours: 5 }
      ],
      notepad: {
        videos: [{ label: "Week 13 - Transformers & Differential Equations Video", url: "" }],
        notes: [{ label: "Week 13 Notes", url: "" }],
        practice: [{ label: "Week 13 Practice Set", url: "" }],
        customNotes: "📌 [WEEK 13 STUDY NOTEPAD]\n- Transformer energy losses 4 points."
      }
    },
    {
      weekNumber: 14,
      phaseId: 1,
      phaseName: "Phase 1: Pure NCERT Study",
      title: "Week 14",
      dateRange: "Oct 31 (Sat) - Nov 06 (Fri), 2026",
      dailyPlan: [
        { days: "Mon - Tue (Nov 02 - Nov 03)", subject: "Mathematics", chapter: "Differential Equations", topicsToCover: "Homogeneous DE & Linear Differential Equations (Integrating Factor).", estimatedHours: 5 },
        { days: "Wed - Thu (Nov 04 - Nov 05)", subject: "Physics", chapter: "Ray Optics and Optical Instruments", topicsToCover: "Reflection, Spherical Mirrors, Refraction & Total Internal Reflection.", estimatedHours: 5 },
        { days: "Fri - Sat (Nov 06 - Nov 07)", subject: "Chemistry", chapter: "Alcohols, Phenols and Ethers", topicsToCover: "Reimer-Tiemann & Kolbe Reactions, Preparation & cleavage of Ethers.", estimatedHours: 5 },
        { days: "Sunday (Nov 08)", subject: "All Subjects", chapter: "Weekly Revision & Backlog", topicsToCover: "Integrating Factor DE drill & TIR optical fiber applications.", estimatedHours: 5 }
      ],
      notepad: {
        videos: [{ label: "Week 14 - Ray Optics TIR & Phenols Video", url: "" }],
        notes: [{ label: "Week 14 Notes", url: "" }],
        practice: [{ label: "Week 14 Practice Set", url: "" }],
        customNotes: "📌 [WEEK 14 STUDY NOTEPAD]\n- Reimer-Tiemann reaction mechanism."
      }
    },
    {
      weekNumber: 15,
      phaseId: 1,
      phaseName: "Phase 1: Pure NCERT Study",
      title: "Week 15",
      dateRange: "Nov 07 (Sat) - Nov 13 (Fri), 2026",
      dailyPlan: [
        { days: "Mon - Tue (Nov 09 - Nov 10)", subject: "Mathematics", chapter: "Vector Algebra", topicsToCover: "Position vectors, Dot (Scalar) product & Vector projection.", estimatedHours: 5 },
        { days: "Wed - Thu (Nov 11 - Nov 12)", subject: "Physics", chapter: "Ray Optics and Optical Instruments", topicsToCover: "Refraction at Spherical Surfaces, Lens Maker's Formula derivation.", estimatedHours: 5 },
        { days: "Fri - Sat (Nov 13 - Nov 14)", subject: "Chemistry", chapter: "Aldehydes, Ketones & Carboxylic Acids", topicsToCover: "Nomenclature of carbonyls, Methods of preparation of Aldehydes & Ketones.", estimatedHours: 5 },
        { days: "Sunday (Nov 15)", subject: "All Subjects", chapter: "Weekly Revision & Backlog", topicsToCover: "Lens Maker formula numericals & Vector dot product practice.", estimatedHours: 5 }
      ],
      notepad: {
        videos: [{ label: "Week 15 - Lens Maker Formula & Vectors Video", url: "" }],
        notes: [{ label: "Week 15 Notes", url: "" }],
        practice: [{ label: "Week 15 Practice Set", url: "" }],
        customNotes: "📌 [WEEK 15 STUDY NOTEPAD]\n- Lens Maker formula step-by-step proof."
      }
    },
    {
      weekNumber: 16,
      phaseId: 1,
      phaseName: "Phase 1: Pure NCERT Study",
      title: "Week 16",
      dateRange: "Nov 14 (Sat) - Nov 20 (Fri), 2026",
      dailyPlan: [
        { days: "Mon - Tue (Nov 16 - Nov 17)", subject: "Mathematics", chapter: "Three Dimensional Geometry", topicsToCover: "Direction cosines & ratios, Vector/Cartesian equation of a line in 3D.", estimatedHours: 5 },
        { days: "Wed - Thu (Nov 18 - Nov 19)", subject: "Physics", chapter: "Ray Optics & Optical Instruments", topicsToCover: "Refraction through Prism, Compound Microscope & Telescope ray diagrams.", estimatedHours: 5 },
        { days: "Fri - Sat (Nov 20 - Nov 21)", subject: "Chemistry", chapter: "Aldehydes, Ketones & Carboxylic Acids", topicsToCover: "Nucleophilic addition mechanism, Aldol Condensation & Cannizzaro Reaction.", estimatedHours: 5 },
        { days: "Sunday (Nov 22)", subject: "All Subjects", chapter: "Weekly Revision & Backlog", topicsToCover: "Telescope/Microscope ray diagram practice & Aldol reaction mechanism.", estimatedHours: 5 }
      ],
      notepad: {
        videos: [{ label: "Week 16 - Telescope & Aldol Condensation Video", url: "" }],
        notes: [{ label: "Week 16 Notes", url: "" }],
        practice: [{ label: "Week 16 Practice Set", url: "" }],
        customNotes: "📌 [WEEK 16 STUDY NOTEPAD]\n- Telescope ray diagram drawing practice."
      }
    },
    {
      weekNumber: 17,
      phaseId: 1,
      phaseName: "Phase 1: Pure NCERT Study",
      title: "Week 17",
      dateRange: "Nov 21 (Sat) - Nov 27 (Fri), 2026",
      dailyPlan: [
        { days: "Mon - Tue (Nov 23 - Nov 24)", subject: "Mathematics", chapter: "Three Dimensional Geometry", topicsToCover: "Shortest distance between two skew lines & coplanar lines.", estimatedHours: 5 },
        { days: "Wed - Thu (Nov 25 - Nov 26)", subject: "Physics", chapter: "Wave Optics", topicsToCover: "Huygens Wavefront theory, Proof of laws of Reflection & Refraction.", estimatedHours: 5 },
        { days: "Fri - Sat (Nov 27 - Nov 28)", subject: "Chemistry", chapter: "Aldehydes, Ketones & Carboxylic Acids", topicsToCover: "Carboxylic Acids acidity trends, preparation & important chemical reactions.", estimatedHours: 5 },
        { days: "Sunday (Nov 29)", subject: "All Subjects", chapter: "Weekly Revision & Backlog", topicsToCover: "Shortest distance 3D geometry 6-mark problems & Huygens proof.", estimatedHours: 5 }
      ],
      notepad: {
        videos: [{ label: "Week 17 - 3D Skew Lines & Wave Optics Video", url: "" }],
        notes: [{ label: "Week 17 Notes", url: "" }],
        practice: [{ label: "Week 17 Practice Set", url: "" }],
        customNotes: "📌 [WEEK 17 STUDY NOTEPAD]\n- 3D geometry shortest distance formula."
      }
    },
    {
      weekNumber: 18,
      phaseId: 1,
      phaseName: "Phase 1: Pure NCERT Study",
      title: "Week 18",
      dateRange: "Nov 28 (Sat) - Dec 04 (Fri), 2026",
      dailyPlan: [
        { days: "Mon - Tue (Nov 30 - Dec 01)", subject: "Mathematics", chapter: "Linear Programming", topicsToCover: "LPP formulation, Feasible region & Corner Point Method.", estimatedHours: 5 },
        { days: "Wed - Thu (Dec 02 - Dec 03)", subject: "Physics", chapter: "Wave Optics", topicsToCover: "Interference of light & Young's Double Slit Experiment (Fringe width).", estimatedHours: 5 },
        { days: "Fri - Sat (Dec 04 - Dec 05)", subject: "Chemistry", chapter: "Amines", topicsToCover: "Classification, Gabriel Phthalimide & Hoffmann Bromamide degradation.", estimatedHours: 5 },
        { days: "Sunday (Dec 06)", subject: "All Subjects", chapter: "Weekly Revision & Backlog", topicsToCover: "YDSE fringe width numericals & LPP graphical solutions.", estimatedHours: 5 }
      ],
      notepad: {
        videos: [{ label: "Week 18 - YDSE Fringe Width & Amines Video", url: "" }],
        notes: [{ label: "Week 18 Notes", url: "" }],
        practice: [{ label: "Week 18 Practice Set", url: "" }],
        customNotes: "📌 [WEEK 18 STUDY NOTEPAD]\n- YDSE fringe width β = λD/d derivation."
      }
    },
    {
      weekNumber: 19,
      phaseId: 1,
      phaseName: "Phase 1: Pure NCERT Study",
      title: "Week 19",
      dateRange: "Dec 05 (Sat) - Dec 11 (Fri), 2026",
      dailyPlan: [
        { days: "Mon - Tue (Dec 07 - Dec 08)", subject: "Mathematics", chapter: "Probability", topicsToCover: "Conditional Probability & Multiplication Theorem.", estimatedHours: 5 },
        { days: "Wed - Thu (Dec 09 - Dec 10)", subject: "Physics", chapter: "Wave Optics & Dual Nature", topicsToCover: "Diffraction single slit, Brewster's Law & Photoelectric effect.", estimatedHours: 5 },
        { days: "Fri - Sat (Dec 11 - Dec 12)", subject: "Chemistry", chapter: "Amines & Biomolecules", topicsToCover: "Basicity of Amines, Carbylamine test, Glucose open & cyclic structure.", estimatedHours: 5 },
        { days: "Sunday (Dec 13)", subject: "All Subjects", chapter: "Weekly Revision & Backlog", topicsToCover: "Photoelectric graph numericals & Carbylamine test drill.", estimatedHours: 5 }
      ],
      notepad: {
        videos: [{ label: "Week 19 - Photoelectric Effect & Amines Video", url: "" }],
        notes: [{ label: "Week 19 Notes", url: "" }],
        practice: [{ label: "Week 19 Practice Set", url: "" }],
        customNotes: "📌 [WEEK 19 STUDY NOTEPAD]\n- Carbylamine & Hinsberg distinguishing tests."
      }
    },
    {
      weekNumber: 20,
      phaseId: 1,
      phaseName: "Phase 1: Pure NCERT Study",
      title: "Week 20",
      dateRange: "Dec 12 (Sat) - Dec 18 (Fri), 2026",
      dailyPlan: [
        { days: "Mon - Tue (Dec 14 - Dec 15)", subject: "Mathematics", chapter: "Probability", topicsToCover: "Bayes' Theorem & Partition of Sample Space.", estimatedHours: 5 },
        { days: "Wed - Thu (Dec 16 - Dec 17)", subject: "Physics", chapter: "Atoms and Nuclei", topicsToCover: "Bohr's Atomic Model, Hydrogen spectrum lines, Mass defect.", estimatedHours: 5 },
        { days: "Fri - Sat (Dec 18 - Dec 19)", subject: "Chemistry", chapter: "Biomolecules", topicsToCover: "Proteins structure, Amino acids Zwitterion, Nucleic acids (DNA vs RNA).", estimatedHours: 5 },
        { days: "Sunday (Dec 20)", subject: "All Subjects", chapter: "Weekly Revision & Backlog", topicsToCover: "Bayes Theorem 6-mark word problems & Bohr energy levels.", estimatedHours: 5 }
      ],
      notepad: {
        videos: [{ label: "Week 20 - Bayes Theorem & Bohr Model Video", url: "" }],
        notes: [{ label: "Week 20 Notes", url: "" }],
        practice: [{ label: "Week 20 Practice Set", url: "" }],
        customNotes: "📌 [WEEK 20 STUDY NOTEPAD]\n- Bayes Theorem tree diagram word problems."
      }
    },
    {
      weekNumber: 21,
      phaseId: 1,
      phaseName: "Phase 1: Pure NCERT Study",
      title: "Week 21",
      dateRange: "Dec 19 (Sat) - Dec 25 (Fri), 2026",
      dailyPlan: [
        { days: "Mon - Tue (Dec 21 - Dec 22)", subject: "Mathematics", chapter: "Probability & Calculus Brushup", topicsToCover: "Random Variables & Probability Distributions. Calculus core formulas.", estimatedHours: 5 },
        { days: "Wed - Thu (Dec 23 - Dec 24)", subject: "Physics", chapter: "Atoms, Nuclei & Electrodynamics", topicsToCover: "Nuclear fission/fusion, Gauss Law & Ampere's Law review.", estimatedHours: 5 },
        { days: "Fri - Sat (Dec 25 - Dec 26)", subject: "Chemistry", chapter: "Biomolecules & Physical Chem", topicsToCover: "DNA vs RNA structures, Solutions & Electrochemistry recap.", estimatedHours: 5 },
        { days: "Sunday (Dec 27)", subject: "All Subjects", chapter: "Weekly Revision & Backlog", topicsToCover: "Physical chemistry numericals & calculus formula review.", estimatedHours: 5 }
      ],
      notepad: {
        videos: [{ label: "Week 21 - Physical Chemistry & Probability Video", url: "" }],
        notes: [{ label: "Week 21 Notes", url: "" }],
        practice: [{ label: "Week 21 Practice Set", url: "" }],
        customNotes: "📌 [WEEK 21 STUDY NOTEPAD]\n- Physical chemistry formula recap."
      }
    },
    {
      weekNumber: 22,
      phaseId: 1,
      phaseName: "Phase 1: Pure NCERT Study",
      title: "Week 22",
      dateRange: "Dec 26 (Sat), 2026 - Jan 01 (Fri), 2027",
      dailyPlan: [
        { days: "Mon - Tue (Dec 28 - Dec 29)", subject: "Mathematics", chapter: "Probability & Vectors Practice", topicsToCover: "NCERT Miscellaneous probability questions & Vector dot/cross product.", estimatedHours: 5 },
        { days: "Wed - Thu (Dec 30 - Dec 31)", subject: "Physics", chapter: "Semiconductors & Optics Review", topicsToCover: "Semiconductor energy bands, Intrinsic/Extrinsic, Lens Maker formula.", estimatedHours: 5 },
        { days: "Fri - Sat (Jan 01 - Jan 02)", subject: "Chemistry", chapter: "Organic Reactions & Inorganic Trends", topicsToCover: "Named organic reactions review & d-Block element trends.", estimatedHours: 5 },
        { days: "Sunday (Jan 03)", subject: "All Subjects", chapter: "Weekly Revision & Backlog", topicsToCover: "Semiconductor p-n junction diode I-V characteristics.", estimatedHours: 5 }
      ],
      notepad: {
        videos: [{ label: "Week 22 - Semiconductor Energy Bands Video", url: "" }],
        notes: [{ label: "Week 22 Notes", url: "" }],
        practice: [{ label: "Week 22 Practice Set", url: "" }],
        customNotes: "📌 [WEEK 22 STUDY NOTEPAD]\n- Semiconductor diode I-V characteristics curve."
      }
    },
    {
      weekNumber: 23,
      phaseId: 1,
      phaseName: "Phase 1: Pure NCERT Study",
      title: "Week 23",
      dateRange: "Jan 02 (Sat) - Jan 08 (Fri), 2027",
      dailyPlan: [
        { days: "Mon - Tue (Jan 04 - Jan 05)", subject: "Mathematics", chapter: "3D Geometry & Differential Equations", topicsToCover: "Shortest distance between skew lines & Integrating Factor DEs.", estimatedHours: 5 },
        { days: "Wed - Thu (Jan 06 - Jan 07)", subject: "Physics", chapter: "Semiconductor Electronics", topicsToCover: "Half-wave and Full-wave rectifiers, Zener diode characteristics.", estimatedHours: 5 },
        { days: "Fri - Sat (Jan 08 - Jan 09)", subject: "Chemistry", chapter: "Coordination Compounds & Organic", topicsToCover: "CFT octahedral splitting & Aldol/Cannizzaro mechanisms.", estimatedHours: 5 },
        { days: "Sunday (Jan 10)", subject: "All Subjects", chapter: "Weekly Revision & Backlog", topicsToCover: "Rectifier circuit diagrams & organic conversion chart.", estimatedHours: 5 }
      ],
      notepad: {
        videos: [{ label: "Week 23 - Rectifiers & CFT Splitting Video", url: "" }],
        notes: [{ label: "Week 23 Notes", url: "" }],
        practice: [{ label: "Week 23 Practice Set", url: "" }],
        customNotes: "📌 [WEEK 23 STUDY NOTEPAD]\n- Full wave rectifier circuit diagram."
      }
    },
    {
      weekNumber: 24,
      phaseId: 1,
      phaseName: "Phase 1: Pure NCERT Study (Final Week)",
      title: "Week 24 (NCERT Completion)",
      dateRange: "Jan 09 (Sat) - Jan 15 (Fri), 2027",
      dailyPlan: [
        { days: "Mon - Tue (Jan 11 - Jan 12)", subject: "Mathematics", chapter: "NCERT Class 12 Syllabus Mastery", topicsToCover: "Final 100% Math NCERT formula book completion & confidence check.", estimatedHours: 5 },
        { days: "Wed - Thu (Jan 13 - Jan 14)", subject: "Physics", chapter: "NCERT Class 12 Syllabus Mastery", topicsToCover: "Final 100% Physics NCERT derivations & formula book completion.", estimatedHours: 5 },
        { days: "Fri (Jan 15)", subject: "Chemistry", chapter: "NCERT Class 12 Syllabus Mastery", topicsToCover: "Final 100% Chemistry NCERT reactions & physical formulas completion.", estimatedHours: 5 },
        { days: "Sat - Sun (Jan 16)", subject: "All Subjects", chapter: "Phase 1 NCERT Completion Milestone!", topicsToCover: "🎉 100% NCERT PCM Syllabus Completed! Ready for Post-Jan 15 Revision & PYQs.", estimatedHours: 5 }
      ],
      notepad: {
        videos: [{ label: "Week 24 - 100% NCERT Mastery Recap", url: "" }],
        notes: [{ label: "Complete NCERT Formula Booklet PDF", url: "" }],
        practice: [{ label: "Full Syllabus NCERT Check Set", url: "" }],
        customNotes: "🎉 [MILESTONE NOTEPAD]\n- 100% NCERT Syllabus Completed by Jan 15!"
      }
    },

    // POST-JAN 15 PHASES: PHASE 2 & PHASE 3
    {
      weekNumber: 25,
      phaseId: 2,
      phaseName: "Phase 2: Post-Jan 15 Intensive Revision & PYQs",
      title: "Week 25 (Post-Jan 15)",
      dateRange: "Jan 16 (Sat) - Jan 22 (Fri), 2027",
      dailyPlan: [
        { days: "Mon - Tue (Jan 18 - Jan 19)", subject: "Mathematics", chapter: "Post-Jan 15 PYQ Marathon: Calculus", topicsToCover: "Past 10 Years Board Questions on Continuity, AOD & Integrals.", estimatedHours: 5 },
        { days: "Wed - Thu (Jan 20 - Jan 21)", subject: "Physics", chapter: "Post-Jan 15 PYQ Marathon: Electrodynamics", topicsToCover: "Past 10 Years Board Questions on Electrostatics, Current & Magnetism.", estimatedHours: 5 },
        { days: "Fri - Sat (Jan 22 - Jan 23)", subject: "Chemistry", chapter: "Post-Jan 15 PYQ Marathon: Physical Chem", topicsToCover: "Past 10 Years Board Questions on Solutions, Electrochemistry & Kinetics.", estimatedHours: 5 },
        { days: "Sunday (Jan 24)", subject: "All Subjects", chapter: "Revision Test 1", topicsToCover: "Full Timed Board Revision Test 1.", estimatedHours: 5 }
      ],
      notepad: {
        videos: [{ label: "Week 25 - Past 10 Years PYQs Marathon Video", url: "" }],
        notes: [{ label: "Past 10 Years Solved PYQs PDF", url: "" }],
        practice: [{ label: "Board Revision Paper 1", url: "" }],
        customNotes: "📌 [WEEK 25 POST-JAN 15 PYQS]\n- Target 100 PYQs this week."
      }
    },
    {
      weekNumber: 26,
      phaseId: 2,
      phaseName: "Phase 2: Post-Jan 15 Intensive Revision & PYQs",
      title: "Week 26 (Post-Jan 15)",
      dateRange: "Jan 23 (Sat) - Jan 29 (Fri), 2027",
      dailyPlan: [
        { days: "Mon - Tue (Jan 25 - Jan 26)", subject: "Mathematics", chapter: "Post-Jan 15 PYQ Marathon: Vectors, 3D & Prob", topicsToCover: "3D Shortest distance, Vector products & Bayes' Theorem PYQs.", estimatedHours: 5 },
        { days: "Wed - Thu (Jan 27 - Jan 28)", subject: "Physics", chapter: "Post-Jan 15 PYQ Marathon: Optics & Modern", topicsToCover: "Lens Maker, YDSE, Photoelectric & Bohr Model PYQs.", estimatedHours: 5 },
        { days: "Fri - Sat (Jan 29 - Jan 30)", subject: "Chemistry", chapter: "Post-Jan 15 PYQ Marathon: Organic & Coordination", topicsToCover: "Aldehydes, Amines, Coordination Compounds & d-Block PYQs.", estimatedHours: 5 },
        { days: "Sunday (Jan 31)", subject: "All Subjects", chapter: "Phase 2 PYQ Master Test", topicsToCover: "Full PYQ Assessment Test (Analyze time management & accuracy).", estimatedHours: 5 }
      ],
      notepad: {
        videos: [{ label: "Week 26 - Optics & Organic PYQ Marathon", url: "" }],
        notes: [{ label: "Organic Conversions & Optics PYQ Sheet", url: "" }],
        practice: [{ label: "Board Revision Paper 2", url: "" }],
        customNotes: "📌 [WEEK 26 POST-JAN 15 PYQS]\n- Solve Organic conversion 5-markers."
      }
    },
    {
      weekNumber: 27,
      phaseId: 3,
      phaseName: "Phase 3: Post-Jan 15 Final Board Prep & Mocks",
      title: "Week 27 (Post-Jan 15 Mocks)",
      dateRange: "Jan 30 (Sat) - Feb 05 (Fri), 2027",
      dailyPlan: [
        { days: "Mon - Tue (Feb 01 - Feb 02)", subject: "Mathematics", chapter: "Math Full Board Mock Paper 1", topicsToCover: "Official CBSE Sample Paper Mock 1 + Formula Sheet review.", estimatedHours: 5 },
        { days: "Wed - Thu (Feb 03 - Feb 04)", subject: "Physics", chapter: "Physics Derivations & Board Mock 1", topicsToCover: "Top 30 Mandatory Board Derivations + Full Mock Paper 1.", estimatedHours: 5 },
        { days: "Fri - Sat (Feb 05 - Feb 06)", subject: "Chemistry", chapter: "Chemistry Reactions & Board Mock 1", topicsToCover: "Complete Organic Conversions Chart & Inorganic Reactions + Mock 1.", estimatedHours: 5 },
        { days: "Sunday (Feb 07)", subject: "All Subjects", chapter: "Mock Analysis & Doubt Clearance", topicsToCover: "CBSE official marking scheme check & mistake notebook review.", estimatedHours: 5 }
      ],
      notepad: {
        videos: [{ label: "Week 27 - Official CBSE Sample Paper Discussion", url: "" }],
        notes: [{ label: "Top 30 Physics Derivations & Organic Charts", url: "" }],
        practice: [{ label: "CBSE Official Sample Paper PDF", url: "" }],
        customNotes: "📌 [WEEK 27 BOARD MOCKS]\n- Timed 3-Hour paper practice."
      }
    },
    {
      weekNumber: 28,
      phaseId: 3,
      phaseName: "Phase 3: Post-Jan 15 Final Board Prep & Mocks",
      title: "Week 28 (Final Board Grand Review)",
      dateRange: "Feb 06 (Sat) - Feb 15 (Mon), 2027",
      dailyPlan: [
        { days: "Mon - Tue (Feb 08 - Feb 09)", subject: "Mathematics", chapter: "Grand Math Board Final Mock 2", topicsToCover: "Full 3-Hour Timed Board Paper 2 + NCERT core focus.", estimatedHours: 5 },
        { days: "Wed - Thu (Feb 10 - Feb 11)", subject: "Physics", chapter: "Grand Physics Board Final Mock 2", topicsToCover: "Full 3-Hour Timed Board Paper 2 + Ray & Circuit diagrams brushup.", estimatedHours: 5 },
        { days: "Fri - Sat (Feb 12 - Feb 13)", subject: "Chemistry", chapter: "Grand Chemistry Board Final Mock 2", topicsToCover: "Full 3-Hour Timed Board Paper 2 + Organic distinguishing tests.", estimatedHours: 5 },
        { days: "Sun - Mon (Feb 14 - Feb 15)", subject: "All Subjects", chapter: "100% Board Readiness Peak!", topicsToCover: "🔥 Final Formula Sheets & High-Confidence Board Strategy Alignment!", estimatedHours: 5 }
      ],
      notepad: {
        videos: [{ label: "Week 28 - Grand Final Board Tips & Formula Recap", url: "" }],
        notes: [{ label: "Ultimate 1-Page Formula Sheets PCM", url: "" }],
        practice: [{ label: "Grand Board Mock Paper 2", url: "" }],
        customNotes: "🔥 [FINAL BOARD READINESS]\n- Peak confidence achieved! Good luck for CBSE Class 12 Boards!"
      }
    }
  ]
};
