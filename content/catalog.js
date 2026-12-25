/* Course map: units -> chapters -> sections. Section titles follow Stewart, Calculus: Early Transcendentals, 9th edition. */
window.CATALOG = {
  book: "Stewart, Clegg and Watson, Calculus: Early Transcendentals, 9th edition",
  units: [
    { id: "c3", name: "Calculus 3", color: "c3",
      blurb: "Functions of several variables: partial derivatives, then double and triple integrals.",
      chapters: [
        { n: 12, warm: "Warm-up", title: "Warm-up: vectors, surfaces, space curves and polar", sections: [
          ["12.3", "Vectors, the dot product and the cross product"],
          ["12.5", "Equations of lines and planes"],
          ["12.6", "Cylinders and quadric surfaces"],
          ["13.1", "Space and plane curves: tangents, slope and arc length"],
          ["10.3", "Polar coordinates and polar curves"] ] },
        { n: 14, title: "Partial Derivatives", sections: [
          ["14.1", "Functions of several variables"],
          ["14.2", "Limits and continuity"],
          ["14.3", "Partial derivatives"],
          ["14.4", "Tangent planes and linear approximations"],
          ["14.5", "The chain rule"],
          ["14.6", "Directional derivatives and the gradient vector"],
          ["14.7", "Maximum and minimum values"],
          ["14.8", "Lagrange multipliers"] ] },
        { n: 15, title: "Multiple Integrals", sections: [
          ["15.1", "Double integrals over rectangles"],
          ["15.2", "Double integrals over general regions"],
          ["15.3", "Double integrals in polar coordinates"],
          ["15.4", "Applications of double integrals"],
          ["15.5", "Surface area"],
          ["15.6", "Triple integrals"],
          ["15.7", "Triple integrals in cylindrical coordinates"],
          ["15.8", "Triple integrals in spherical coordinates"],
          ["15.9", "Change of variables in multiple integrals"] ] } ] },
    { id: "c4", name: "Calculus 4", color: "c4",
      blurb: "Vector calculus and its big theorems, then infinite series and power series.",
      chapters: [
        { n: 16, title: "Vector Calculus", sections: [
          ["16.1", "Vector fields"],
          ["16.2", "Line integrals"],
          ["16.3", "The fundamental theorem for line integrals"],
          ["16.4", "Green's theorem"],
          ["16.5", "Curl and divergence"],
          ["16.6", "Parametric surfaces and their areas"],
          ["16.7", "Surface integrals"],
          ["16.8", "Stokes' theorem"],
          ["16.9", "The divergence theorem"] ] },
        { n: 11, title: "Sequences, Series, and Power Series", sections: [
          ["11.1", "Sequences"],
          ["11.2", "Series"],
          ["11.3", "The integral test and estimates of sums"],
          ["11.4", "The comparison tests"],
          ["11.5", "Alternating series and absolute convergence"],
          ["11.6", "The ratio and root tests"],
          ["11.7", "Strategy for testing series"],
          ["11.8", "Power series"],
          ["11.9", "Representations of functions as power series"],
          ["11.10", "Taylor and Maclaurin series"],
          ["11.11", "Applications of Taylor polynomials"] ] } ] },
    { id: "ex", name: "Exam practice", color: "ex",
      blurb: "Every past paper in full, in order, with a timer, and four mock papers.",
      chapters: [
        { n: 90, label: "Exam practice", title: "Past papers and mock exams", sections: [
          ["90.1", "How the exams work"],
          ["90.2", "2026 Calc 3 paper (April 2026)"],
          ["90.3", "2025 Calc 3 paper (April 2025)"],
          ["90.4", "2024 Calc 3 paper"],
          ["90.5", "Mock Calc 3 paper"],
          ["90.10", "Mock Calc 3 paper (B)"],
          ["90.6", "2026 Calc 4 paper (June 2026)"],
          ["90.7", "2025 Calc 4 paper (June 2025)"],
          ["90.8", "2024 Calc 4 paper"],
          ["90.9", "Mock Calc 4 paper"],
          ["90.11", "Mock Calc 4 paper (B)"] ] } ] }
  ]
};
