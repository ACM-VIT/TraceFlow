export default function HeroAlgorithmMockup() {
  const values = [
    12, 21, 43, 23, 17, 32, 29, 16,
    45, 5, 18, 22, 28, 35, 42, 45,
    19, 21, 48, 39, 37, 24, 29, 26,
  ];

  // Calculate SVG path for line graph
  const maxValue = Math.max(...values);
  const barWidth = 100 / values.length;
  const points = values.map((value, index) => {
    const x = (index + 0.5) * barWidth;
    const y = 100 - (value / maxValue) * 65;
    return `${x},${y}`;
  }).join(" ");

  return (
    <div 
      className="absolute inset-0 flex items-end justify-center overflow-hidden opacity-20 px-12"
      style={{
        maskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 100%)",
        WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 60%, rgba(0,0,0,0) 100%)",
      }}
    >
      <div className="flex h-full w-full max-w-8xl items-end justify-center gap-1 relative">
        {/* Line Graph */}
        <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
          <polyline
            points={points}
            fill="none"
            stroke="rgba(255, 255, 255, 0.3)"
            strokeWidth="0.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* Bars */}
        {values.map((value, index) => (
          <div
            key={index}
            className="flex-1 bg-gradient-to-t from-cyan-500/60 to-indigo-500/40"
            style={{
              height: `${value * 1.8}%`,
              minWidth: "8px",
            }}
          />
        ))}
      </div>
    </div>
  );
}