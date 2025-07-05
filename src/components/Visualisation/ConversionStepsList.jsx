import React from 'react';

/**
 * Renders the full list of conversion steps (no animation) in a card layout.
 * Each step object is assumed to have: description, stack (array), output (array)
 */
export default function ConversionStepsList({ steps = [], mode }) {
  if (!steps.length) return null;

  const modeLabel = mode === 'postfix' ? 'Postfix' : mode === 'infix' ? 'Infix' : 'Prefix';

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-white">{modeLabel} Conversion Steps</h3>
      {steps.map((step, idx) => (
        <div key={idx} className="border border-purple-600/60 rounded-xl p-4 backdrop-blur-sm bg-[#1a1a2e]/40">
          <p className="font-medium text-purple-200 mb-3">Step {idx + 1}: {step.description}</p>

          <div className="grid grid-cols-2 gap-4 text-sm sm:text-base">
            {/* Stack column */}
            <div>
              <p className="font-semibold text-gray-300 mb-1">Stack (top ↓)</p>
              <div className="flex flex-col items-start gap-1 min-h-[40px]">
                {step.stack.length === 0 && <span className="text-gray-500">empty</span>}
                {[...step.stack].reverse().map((tok, i) => (
                  <span key={i} className="px-3 py-1 rounded-lg bg-blue-700 text-white shadow-sm whitespace-pre">{tok}</span>
                ))}
              </div>
            </div>

            {/* Result / output column */}
            <div>
              <p className="font-semibold text-gray-300 mb-1">Result</p>
              <div className="min-h-[40px] flex items-start">
                {step.output && step.output.length ? (
                  <span className="px-4 py-1 rounded-lg bg-green-800 text-white shadow-sm break-all">{step.output.join(' ')}</span>
                ) : step.stack && step.stack.length ? (
                  <span className="px-4 py-1 rounded-lg bg-green-800 text-white shadow-sm break-all">{step.stack[step.stack.length-1]}</span>
                ) : (
                  <span className="text-gray-500">-</span>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
