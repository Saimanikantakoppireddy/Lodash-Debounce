import React from 'react';

const ControlPanel = ({ mode, setMode, delay, setDelay, handleReset, inputText, handleInput }) => {
  return (
    <div className="panel" data-testid="control-panel">
      <h2>Control Panel</h2>
      
      <div style={{ marginBottom: '1rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem' }}>Text Input</label>
        <input 
          type="text" 
          value={inputText}
          onChange={handleInput} 
          placeholder="Type here..." 
          data-testid="text-input" 
        />
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem' }}>Mode</label>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button 
            className={mode === 'none' ? 'active' : ''} 
            onClick={() => setMode('none')}
            data-testid="mode-selector-none"
          >
            None
          </button>
          <button 
            className={mode === 'debounce' ? 'active' : ''} 
            onClick={() => setMode('debounce')}
            data-testid="mode-selector-debounce"
          >
            Debounce
          </button>
          <button 
            className={mode === 'throttle' ? 'active' : ''} 
            onClick={() => setMode('throttle')}
            data-testid="mode-selector-throttle"
          >
            Throttle
          </button>
        </div>
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label 
          data-testid="delay-label"
          style={{ display: 'block', marginBottom: '0.5rem' }}
        >
          Delay: {delay}ms
        </label>
        <input 
          type="range" 
          min="0" 
          max="2000" 
          step="50"
          value={delay}
          onChange={(e) => setDelay(Number(e.target.value))}
          data-testid="delay-slider"
        />
      </div>

      <button 
        onClick={handleReset} 
        data-testid="reset-button"
        style={{ width: '100%', marginTop: '1rem', backgroundColor: '#d32f2f', color: 'white' }}
      >
        Reset
      </button>
    </div>
  );
};

export default ControlPanel;
