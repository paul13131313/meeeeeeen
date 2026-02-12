export default function Logo() {
  // Cursive "meeeeeeen" — single continuous SVG path
  // Path draws from x=2 to x=118, y=8 to y=32
  // With strokeWidth 2.2, bounding box is approx x: 0.9→119.1, y: 6.9→33.1
  // viewBox trimmed to exact bounds so SVG centers perfectly
  return (
    <svg
      viewBox="0 6 120 28"
      className="block"
      style={{ width: 120, height: 28 }}
    >
      <path
        d={[
          // === m: two humps ===
          "M 2,32",
          // first hump
          "C 2,32 2,14 2,14",
          "C 2,8 14,8 14,14",
          "L 14,32",
          // second hump
          "C 14,32 14,14 14,14",
          "C 14,8 26,8 26,14",
          "L 26,32",
          // connector to first e
          "C 28,24 30,18 34,14",

          // === e1 ===
          "C 38,10 44,10 44,15",
          "C 44,20 38,22 34,20",
          "C 30,18 32,28 38,32",
          "C 40,24 42,18 46,14",

          // === e2 ===
          "C 50,10 56,10 56,15",
          "C 56,20 50,22 46,20",
          "C 42,18 44,28 50,32",
          "C 52,24 54,18 58,14",

          // === e3 ===
          "C 62,10 68,10 68,15",
          "C 68,20 62,22 58,20",
          "C 54,18 56,28 62,32",
          "C 64,24 66,18 70,14",

          // === e4 ===
          "C 74,10 80,10 80,15",
          "C 80,20 74,22 70,20",
          "C 66,18 68,28 74,32",
          "C 76,24 78,18 82,14",

          // === e5 ===
          "C 86,10 92,10 92,15",
          "C 92,20 86,22 82,20",
          "C 78,18 80,28 86,32",
          "C 88,24 90,18 94,14",

          // === e6 ===
          "C 98,10 104,10 104,15",
          "C 104,20 98,22 94,20",
          "C 90,18 92,28 98,32",

          // connector to n
          "C 100,24 102,18 106,14",

          // === n: one hump ===
          "C 106,14 106,32 106,32",
          "L 106,14",
          "C 106,8 118,8 118,14",
          "L 118,32",
        ].join(" ")}
        fill="none"
        stroke="#f5e6c8"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
