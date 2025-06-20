import React, { useState } from 'react';

const DEFAULT_SIZE = 9;
const DEFAULT_VALUE = 10;

export default function ArrayVisualizer() {
  const [mode, setMode] = useState('custom');
  const [size, setSize] = useState(DEFAULT_SIZE);
  const [input, setInput] = useState('');
  const [array, setArray] = useState(Array(DEFAULT_SIZE).fill(DEFAULT_VALUE));

  // Handle mode toggle
  const handleModeChange = (newMode) => {
    setMode(newMode);
    setInput('');
    setSize(DEFAULT_SIZE);
    setArray(Array(DEFAULT_SIZE).fill(DEFAULT_VALUE));
  };

  // Handle array size input
  const handleSizeChange = (e) => {
    const val = e.target.value.replace(/[^0-9]/g, '');
    setSize(val ? Math.max(1, Math.min(20, Number(val))) : '');
  };

  // Handle custom array input
  const handleInputChange = (e) => {
    setInput(e.target.value);
  };

  // Generate array based on mode
  const handleGenerate = () => {
    const arrSize = Number(size) || DEFAULT_SIZE;
    if (mode === 'custom') {
      const values = input.split(',').map(v => v.trim()).filter(v => v !== '').map(Number);
      const valid = values.every(v => !isNaN(v));
      if (values.length > 0 && valid) {
        setArray(values.slice(0, arrSize).concat(Array(arrSize - values.length).fill('')));
      } else {
        setArray(Array(arrSize).fill(DEFAULT_VALUE));
      }
    } else {
      // random mode
      const randomArr = Array(arrSize).fill(0).map(() => Math.floor(Math.random() * 90 + 10));
      setArray(randomArr);
    }
  };

  return (
    <div style={{ background: '#18172b', borderRadius: '1.5rem', padding: '2rem 2.5rem', marginTop: '2rem', minWidth: '600px', boxShadow: '0 4px 32px #0002' }}>
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem', justifyContent: 'center' }}>
        <button
          onClick={() => handleModeChange('custom')}
          style={{
            background: mode === 'custom' ? '#29283b' : '#23223a',
            color: mode === 'custom' ? 'white' : '#bdbdbd',
            border: 'none',
            borderRadius: '1rem 0 0 1rem',
            padding: '0.75rem 2rem',
            fontWeight: 'bold',
            fontSize: '1.1rem',
            cursor: 'pointer',
            outline: 'none',
            transition: 'background 0.2s',
            boxShadow: mode === 'custom' ? '0 0 0 2px #6c3ef4' : 'none',
          }}
        >
          Custom Array
        </button>
        <button
          onClick={() => handleModeChange('random')}
          style={{
            background: mode === 'random' ? '#6c3ef4' : '#23223a',
            color: mode === 'random' ? 'white' : '#bdbdbd',
            border: 'none',
            borderRadius: '0 1rem 1rem 0',
            padding: '0.75rem 2rem',
            fontWeight: 'bold',
            fontSize: '1.1rem',
            cursor: 'pointer',
            outline: 'none',
            transition: 'background 0.2s',
            boxShadow: mode === 'random' ? '0 0 0 2px #6c3ef4' : 'none',
          }}
        >
          Random Array
        </button>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', marginBottom: '2rem', justifyContent: 'center' }}>
        <span style={{ color: 'white', fontSize: '1.3rem' }}>Enter Array Size:</span>
        <input
          type="text"
          value={size}
          onChange={handleSizeChange}
          style={{
            background: '#23223a',
            color: 'white',
            border: 'none',
            borderRadius: '0.7rem',
            padding: '0.7rem 1.2rem',
            fontSize: '1.1rem',
            width: '60px',
            outline: 'none',
            textAlign: 'center',
          }}
        />
        {mode === 'custom' && (
          <input
            type="text"
            value={input}
            onChange={handleInputChange}
            placeholder="e.g. 5, 8, 12, 7, ..."
            style={{
              background: '#23223a',
              color: 'white',
              border: 'none',
              borderRadius: '0.7rem',
              padding: '0.7rem 2rem',
              fontSize: '1.1rem',
              width: '220px',
              outline: 'none',
            }}
          />
        )}
        <button
          onClick={handleGenerate}
          style={{
            background: 'linear-gradient(180deg, #6D35E5 0%, #170F35 100%)',
            color: 'white',
            border: 'none',
            borderRadius: '0.7rem',
            padding: '0.7rem 2.5rem',
            fontWeight: 'bold',
            fontSize: '1.1rem',
            cursor: 'pointer',
            outline: 'none',
            marginLeft: '0.5rem',
            boxShadow: '0 2px 8px #0002',
            transition: 'background 0.2s',
          }}
        >
          Generate
        </button>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1.2rem', marginTop: '2rem', flexWrap: 'wrap' }}>
        {array.map((val, idx) => (
          <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '1rem' }}>
            <span style={{ color: '#bdbdbd', fontSize: '1rem', marginBottom: '0.3rem' }}>{`i=${idx}`}</span>
            <div style={{
              background: '#23223a',
              color: 'white',
              borderRadius: '1rem',
              width: '56px',
              height: '56px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.5rem',
              fontWeight: 'bold',
              boxShadow: '0 2px 8px #0002',
            }}>
              {val !== '' ? val : ''}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
} 