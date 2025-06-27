import React from "react";

interface PseudoCodePanelProps {
  pseudocode: string[];
  currentLine: number;
}

const PseudoCodePanel: React.FC<PseudoCodePanelProps> = ({
  pseudocode,
  currentLine,
}) => {
  return (
    <pre className="text-white p-2 overflow-auto max-h-full break-words font-mono tsext-sm">
      {pseudocode.map((line, index) => (
        <div
          key={index}
          className={index === currentLine ? "bg-blue-500/50" : ""}
        >
          {line}
        </div>
      ))}
    </pre>
  );
};

export default PseudoCodePanel;
