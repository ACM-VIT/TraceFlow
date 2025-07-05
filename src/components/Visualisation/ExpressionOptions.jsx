import React, { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { infixToPostfixSteps, postfixToInfixSteps, postfixToPrefixSteps } from '../../utils/ExpressionUtils';
import { prefixToInfixSteps } from '../../utils/PrefixUtils';

const modes = [
  { id: 'infix', label: 'Infix' },
  { id: 'postfix', label: 'Postfix' },
  { id: 'prefix', label: 'Prefix' },
];

export default function ExpressionOptions({ onSteps }) {
  const cardRef = useRef(null);
  useEffect(() => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    let angle = 135;
    let tween;
    const mouseEnter = () => {
      tween = gsap.to({}, {
        duration: 0.03,
        repeat: -1,
        onRepeat: () => {
          angle += 2;
          card.style.setProperty('--angle', `${angle % 360}deg`);
        },
      });
    };
    const mouseLeave = () => {
      if (tween) tween.kill();
      gsap.to({}, {
        duration: 1.2,
        ease: 'power2.out',
        onUpdate: () => {
          angle = gsap.utils.interpolate(angle, 135, 0.1);
          card.style.setProperty('--angle', `${angle % 360}deg`);
        },
      });
    };
    card.addEventListener('mouseenter', mouseEnter);
    card.addEventListener('mouseleave', mouseLeave);
    return () => {
      card.removeEventListener('mouseenter', mouseEnter);
      card.removeEventListener('mouseleave', mouseLeave);
      if (tween) tween.kill();
    };
  }, []);
  const [expr, setExpr] = useState('');
  const [selected, setSelected] = useState('');
  const [result, setResult] = useState('');

  const handleConvert = (target) => {
    if (!expr.trim()) return;
    // guess source format
    const guessFormat = (e) => {
      const trimmed = e.trim();
      const hasSpace = trimmed.includes(' ');
      const tokens = hasSpace ? trimmed.split(/\s+/) : trimmed.split('');
      const ops = ['+', '-', '*', '/', '^'];
      if (ops.includes(tokens[0])) return 'prefix';
      if (ops.includes(tokens[tokens.length - 1])) return 'postfix';
      return 'infix';
    };

    const sourceFmt = guessFormat(expr);
    let steps = [];
    if (target === 'postfix') {
      if (sourceFmt === 'infix') {
        steps = infixToPostfixSteps(expr);
      } else if (sourceFmt === 'prefix') {
        const { result: infixMid, steps: s1 } = prefixToInfixSteps(expr);
        const s2 = infixToPostfixSteps(infixMid.replace(/[()]/g, ''));
        steps = [...s1, ...s2];
      } else {
        // already postfix
        steps = [];
      }
    } else if (target === 'infix') {
      if (sourceFmt === 'postfix') {
        const { steps: s } = postfixToInfixSteps(expr);
        steps = s;
      } else if (sourceFmt === 'prefix') {
        const { steps: s } = prefixToInfixSteps(expr);
        steps = s;
      }
    } else if (target === 'prefix') {
      if (sourceFmt === 'infix') {
        const postSteps = infixToPostfixSteps(expr);
        steps = postSteps; // reuse steps; final conversion to prefix is simple reverse
      } else if (sourceFmt === 'postfix') {
        // maybe no steps for now
        steps = [];
      } else {
        steps = [];
      }
    }
    // send new steps (can be empty)
    // will emit after result calc

    // derive converted expression string based on source/target
    let converted = '';
    if (target === 'postfix') {
      if (sourceFmt === 'infix') {
        converted = steps.slice(-1)[0].output.join(' ');
      } else if (sourceFmt === 'prefix') {
        // result is last step of second phase (s2)
        if (steps.length) {
          converted = steps.slice(-1)[0].output.join(' ');
        }
      } else {
        converted = expr.trim();
      }
    } else if (target === 'infix') {
      if (sourceFmt === 'postfix') {
        converted = postfixToInfixSteps(expr).result;
      } else if (sourceFmt === 'prefix') {
        converted = prefixToInfixSteps(expr).result;
      } else {
        converted = expr.trim();
      }
    } else if (target === 'prefix') {
      if (sourceFmt === 'infix') {
        const infixToPostStepsArr = infixToPostfixSteps(expr);
        const postfixExpr = infixToPostStepsArr[infixToPostStepsArr.length - 1].output.join(' ');
        const { steps: preSteps, result: preRes } = postfixToPrefixSteps(postfixExpr);
        steps = [...infixToPostStepsArr, ...preSteps];
        converted = preRes;
      } else if (sourceFmt === 'postfix') {
        const { steps: s2, result: res2 } = postfixToPrefixSteps(expr);
        steps = s2;
        converted = res2;
      } else {
        converted = expr.trim();
      }
    }
    setResult(converted);
    // emit final steps for visualization
    if (onSteps) onSteps(steps, target);
  };

  // very simple conversion helpers
  const basicConvert = (expression, target) => {
    const trim = expression.replace(/\s+/g, '');
    if (target === 'infix') {
      if (/[()+\-*/^]/.test(trim)) return trim; // assume already infix
      // postfix to infix simple 2 operands only fallback
      return trim;
    }
    if (target === 'postfix') {
      // naive infix to postfix without precedence for demo
      try {
        return infixToPostfixSteps(trim).slice(-1)[0].output.join(' ');
      } catch {
        return 'Error';
      }
    }
    if (target === 'prefix') {
      const post = basicConvert(trim, 'postfix');
      return post.split('').reverse().join('');
    }
    return trim;
  };

  return (
    <div ref={cardRef} className="cards border-mask relative group w-full max-w-3xl mx-auto rounded-2xl p-[2px] overflow-hidden transition-all duration-300">
      {/* Gradient overlay */}
      <div className="absolute inset-[2px] bg-gradient-to-br from-slate-800/10 to-gray-700/10 backdrop-blur-[2px] rounded-2xl z-0"></div>

      {/* Main content container */}
      <div className="relative z-10 h-full flex flex-col p-6 space-y-6">
      <div className="flex flex-wrap gap-2 justify-center">
        {modes.map(m => (
          <button
            key={m.id}
            onClick={() => { setSelected(m.id); handleConvert(m.id); }}
            className={`text-sm sm:text-base font-bold py-3 px-4 sm:px-6 border-none cursor-pointer outline-none transition-all duration-300 transform hover:scale-105 hover:shadow-lg relative overflow-hidden
              ${selected === m.id ? 'bg-gradient-to-b from-[#6D35E5] to-[#170F35] text-white shadow-lg' : 'bg-[#23223a]/80 backdrop-blur-sm text-[#bdbdbd] hover:bg-[#2a2940]/80'}
              ${m.id === modes[0].id ? 'rounded-l-2xl' : m.id === modes[modes.length-1].id ? 'rounded-r-2xl' : ''}`}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-blue-400 opacity-0 hover:opacity-20 transition-opacity duration-300"></div>
            <span className="relative z-10 whitespace-nowrap">{m.label}</span>
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-4 items-center sm:flex-row sm:justify-center">
        <input
          type="text"
          value={expr}
          onChange={e => setExpr(e.target.value)}
          placeholder="Enter expression (e.g. a+b*c)"
          className="bg-[#23223a]/80 backdrop-blur-sm text-white border border-gray-600/50 rounded-xl py-3 px-6 text-base sm:text-lg w-full sm:w-96 outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300 placeholder-gray-400"
        />
      </div>

      {result && (
        <div className="mt-4 text-center text-purple-300 font-mono break-all">
          {result}
        </div>
      )}
      </div>
    </div>
  );
}
