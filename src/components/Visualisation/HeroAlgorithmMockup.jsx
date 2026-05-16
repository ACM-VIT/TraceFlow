export default function HeroAlgorithmMockup() {
  const values = [
    12, 21, 43, 23, 17, 32, 29, 16,
    45, 5, 18, 22, 28, 35, 42, 45,
    19, 21, 48, 39, 37, 24, 29, 26,
  ];

  return (
    <div className="absolute inset-0 flex items-end justify-center overflow-hidden opacity-20 px-12">
      <div className="flex h-full w-full max-w-8xl items-end justify-center gap-1">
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