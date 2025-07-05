import React, { useState } from 'react';

/**
 * Very lightweight pseudocode panel for expression conversions.
 * Re-uses the card look-and-feel of the existing PseudoCodePanel component
 * but without animation/highlighting logic – conversion steps list is static.
 */

const pseudoCode = {
  infix: [
    'procedure infixToPostfix(expr)',
    '    create empty stack S',
    '    output = []',
    '    for each token t in expr do',
    '        if t is operand then',
    '            append t to output',
    '        else if t is "(" then',
    '            push t onto S',
    '        else if t is ")" then',
    '            while top of S is not "(" do',
    '                pop from S and append to output',
    '            pop "(" from S',
    '        else // operator',
    '            while S not empty and precedence(top) >= precedence(t) do',
    '                pop from S and append to output',
    '            push t onto S',
    '    while S not empty do',
    '        pop from S and append to output',
    '    return output joined by space',
  ],
  infixToPostfix: [
    'procedure infixToPostfix(expr)',
    '    create empty stack S',
    '    output = []',
    '    for each token t in expr do',
    '        if t is operand then',
    '            append t to output',
    '        else if t is "(" then',
    '            push t onto S',
    '        else if t is ")" then',
    '            while top of S is not "(" do',
    '                pop from S and append to output',
    '            pop "(" from S',
    '        else // operator',
    '            while S not empty and precedence(top) >= precedence(t) do',
    '                pop from S and append to output',
    '            push t onto S',
    '    while S not empty do',
    '        pop from S and append to output',
    '    return output joined by space',
  ],
  postfixToInfix: [
    'procedure postfixToInfix(expr)',
    '    create empty stack S',
    '    for each token t in expr do',
    '        if t is operand then',
    '            push t onto S',
    '        else // operator',
    '            op2 = pop S',
    '            op1 = pop S',
    '            push "(" + op1 + t + op2 + ")" onto S',
    '    return pop S',
  ],
  postfixToPrefix: [
    'procedure postfixToPrefix(expr)',
    '    create empty stack S',
    '    for each token t in expr do',
    '        if t is operand then',
    '            push t onto S',
    '        else // operator',
    '            op2 = pop S',
    '            op1 = pop S',
    '            push t + " " + op1 + " " + op2 onto S',
    '    return pop S',
  ],
  prefixToInfix: [
    'procedure prefixToInfix(expr)',
    '    S = empty stack',
    '    traverse tokens from right to left',
    '    for each token t do',
    '        if t is operand then',
    '            push t onto S',
    '        else // operator',
    '            op1 = pop S',
    '            op2 = pop S',
    '            push "(" + op1 + t + op2 + ")" onto S',
    '    return pop S',
  ],
};

export default function ConversionPseudoCodePanel({ mode }) {
  if (!mode) return null;
  let key;
  switch (mode) {
    case 'postfix':
      key = 'infixToPostfix';
      break;
    case 'prefix':
      key = 'postfixToPrefix';
      break;
    case 'infix':
    default:
      key = 'postfixToInfix';
  }
  const code = pseudoCode[key] || [];
  if (!code.length) return null;

  return (
    <div className="border border-purple-600/60 rounded-xl p-4 backdrop-blur-sm bg-[#1a1a2e]/40 w-full max-w-lg mx-auto">
      <h3 className="text-xl font-semibold text-white mb-3">Pseudocode – {key}</h3>
      <pre className="text-sm leading-relaxed whitespace-pre-wrap break-words overflow-x-auto">
        {code.map((line, idx) => (
          <div key={idx} className="text-gray-300">
            <span className="text-gray-500 select-none mr-2" style={{minWidth:24, textAlign:'right'}}>{(idx+1).toString().padStart(2,' ')}.</span>{line}
          </div>
        ))}
      </pre>
    </div>
  );
}
