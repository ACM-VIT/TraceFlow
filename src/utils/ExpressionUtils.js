// Utility helpers for expression conversion / evaluation using a stack.
// Each exported function returns an array of step objects describing the
// algorithm progress in a form suitable for driving a visualisation.
//
// A step has shape:
// {
//   token: string,          // token currently being processed
//   output: string[],       // array of output tokens built so far
//   stack: string[],        // current stack snapshot (top is last element)
//   description: string     // human-readable explanation
// }

const operators = new Set(['+', '-', '*', '/', '^']);
function isOperator(tok) {
  return operators.has(tok);
}
function isOperand(tok) {
  return tok && !isOperator(tok) && tok !== '(' && tok !== ')';
}

const precedence = {
  '^': 3,
  '*': 2, '/': 2,
  '+': 1, '-': 1,
};

function greaterPrecedence(op1, op2) {
  return (precedence[op1] || 0) > (precedence[op2] || 0);
}

/**
 * Tokenises an expression. By default splits on whitespace but will also split
 * individual operators and parentheses to their own tokens.
 */
function tokenize(expr) {
  if (expr.includes(' ')) {
    return expr.trim().split(/\s+/).filter(Boolean);
  }
  const tokens = [];
  let current = '';
  const pushCurrent = () => {
    if (current !== '') {
      tokens.push(current);
      current = '';
    }
  };
  for (const ch of expr.replace(/\s+/g, '')) {
    if (/[a-zA-Z0-9]/.test(ch)) {
      current += ch;
    } else {
      pushCurrent();
      tokens.push(ch);
    }
  }
  pushCurrent();
  return tokens;
}

/**
 * Infix -> Postfix conversion (Shunting-Yard style) with step capture.
 */
export function infixToPostfixSteps(expression) {
  const tokens = tokenize(expression);
  const output = [];
  const stack = [];
  const steps = [];

  const record = (tok, desc) => {
    steps.push({ token: tok, output: [...output], stack: [...stack], description: desc });
  };

  for (const tok of tokens) {
    if (isOperand(tok)) {
      output.push(tok);
      record(tok, `Add operand ${tok} to output`);
    } else if (tok === '(') {
      stack.push(tok);
      record(tok, 'Push ( to stack');
    } else if (tok === ')') {
      while (stack.length && stack[stack.length - 1] !== '(') {
        const op = stack.pop();
        output.push(op);
      }
      stack.pop(); // remove '('
      record(tok, 'Pop operators until ( and discard the (');
    } else { // operator
      while (stack.length && stack[stack.length - 1] !== '(' &&
             !greaterPrecedence(tok, stack[stack.length - 1])) {
        output.push(stack.pop());
      }
      stack.push(tok);
      record(tok, `Push operator ${tok} to stack after popping higher/equal precedence ops`);
    }
  }
  while (stack.length) {
    output.push(stack.pop());
    record('', 'Pop remaining operators to output');
  }
  // final state
  steps.push({ token: '', output: [...output], stack: [], description: 'Conversion complete' });
  return steps;
}

/**
 * Postfix expression evaluation, returning numeric result and steps.
 * Supports integer operands.
 */
export function evaluatePostfixSteps(expression) {
  const tokens = tokenize(expression);
  const stack = [];
  const steps = [];

  const apply = (a, b, op) => {
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case '*': return a * b;
      case '/': return Math.floor(a / b);
      case '^': return Math.pow(a, b);
      default: throw new Error('Unknown op');
    }
  };

  const record = (tok, desc) => {
    steps.push({ token: tok, output: [], stack: [...stack], description: desc });
  };

  for (const tok of tokens) {
    if (/^-?\d+$/.test(tok)) {
      stack.push(Number(tok));
      record(tok, `Push operand ${tok}`);
    } else {
      const b = stack.pop();
      const a = stack.pop();
      const res = apply(a, b, tok);
      stack.push(res.toString());
      record(tok, `Pop ${a} and ${b}, apply ${tok}, push ${res}`);
    }
  }
  record('', 'Evaluation complete');
  return { result: stack[stack.length - 1], steps };
}

/**
 * Postfix -> Infix conversion with steps (simple algorithm using stack of strings).
 */
/**
 * Postfix -> Prefix conversion with step capture.
 */
export function postfixToPrefixSteps(expression) {
  const tokens = tokenize(expression);
  const stack = [];
  const steps = [];
  const record = (tok, desc) => {
    steps.push({ token: tok, output: [], stack: [...stack], description: desc });
  };
  for (const tok of tokens) {
    if (isOperand(tok)) {
      stack.push(tok);
      record(tok, `Push operand ${tok}`);
    } else {
      const b = stack.pop();
      const a = stack.pop();
      if (a === undefined || b === undefined) {
        record(tok, 'Error: insufficient operands');
        continue;
      }
      const expr = `${tok} ${a} ${b}`;
      stack.push(expr);
      record(tok, `Pop ${a} and ${b}, combine into ${expr}`);
    }
  }
  record('', 'Conversion complete');
  return { result: stack[stack.length - 1], steps };
}

export function postfixToInfixSteps(expression) {
  const tokens = tokenize(expression);
  const stack = [];
  const steps = [];

  const record = (tok, desc) => {
    steps.push({ token: tok, output: [], stack: [...stack], description: desc });
  };

  for (const tok of tokens) {
    if (isOperand(tok)) {
      stack.push(tok);
      record(tok, `Push operand ${tok}`);
    } else { // operator
      const b = stack.pop();
      const a = stack.pop();
      if (a === undefined || b === undefined) {
        // invalid postfix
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
