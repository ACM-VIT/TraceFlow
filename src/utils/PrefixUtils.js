// Utility dedicated to Prefix -> Infix conversion with step capture
// local tokenizer: splits by whitespace if present otherwise splits characters keeping operands/ops separate
const tokenize = (expr) => {
  if (expr.includes(' ')) return expr.trim().split(/\s+/).filter(Boolean);
  const tokens = [];
  let cur = '';
  const push = () => { if (cur) { tokens.push(cur); cur = ''; } };
  for (const ch of expr.replace(/\s+/g, '')) {
    if (/[a-zA-Z0-9]/.test(ch)) cur += ch;
    else { push(); tokens.push(ch); }
  }
  push();
  return tokens;
};

const operators = new Set(['+', '-', '*', '/', '^']);
const isOperator = (tok) => operators.has(tok);
const isOperand = (tok) => tok && !isOperator(tok) && tok !== '(' && tok !== ')';

/**
 * Prefix -> Infix conversion with detailed steps returned.
 * Returns { result, steps }
 */
export function prefixToInfixSteps(expression) {
  const tokens = tokenize(expression).reverse(); // iterate right-to-left
  const stack = [];
  const steps = [];
  const record = (tok, desc) => {
    steps.push({ token: tok, output: [], stack: [...stack], description: desc });
  };

  for (const tok of tokens) {
    if (isOperand(tok)) {
      stack.push(tok);
      record(tok, `Push operand ${tok}`);
    } else if (isOperator(tok)) {
      const a = stack.pop();
      const b = stack.pop();
      if (a === undefined || b === undefined) {
        record(tok, 'Error: insufficient operands');
        continue;
      }
      const expr = `(${a} ${tok} ${b})`;
      stack.push(expr);
      record(tok, `Pop ${a} and ${b}, combine into ${expr}`);
    }
  }
  record('', 'Conversion complete');
  return { result: stack[stack.length - 1], steps };
}
