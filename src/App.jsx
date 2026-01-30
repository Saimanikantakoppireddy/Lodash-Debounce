import React, { useState, useEffect, useRef, useCallback } from 'react';
import debounce from 'lodash/debounce';
import throttle from 'lodash/throttle';
import ControlPanel from './components/ControlPanel';
import LogPanel from './components/LogPanel';
import VisualizationPanel from './components/VisualizationPanel';
import EducationalPanel from './components/EducationalPanel';
import './App.css';

function App() {
  const [mode, setMode] = useState('none');
  const [delay, setDelay] = useState(500);
  const [inputText, setInputText] = useState('');
  const [logs, setLogs] = useState([]);
  const [rawEvents, setRawEvents] = useState([]);
  const [executedEvents, setExecutedEvents] = useState([]);

  // Refs to hold the stable wrapped functions
  const handlerRef = useRef(null);

  // Helper to add logs and events
  const addLog = (type, value) => {
    const now = new Date();
    const timeString = now.toLocaleTimeString() + '.' + String(now.getMilliseconds()).padStart(3, '0');

    const newLog = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: timeString,
      type,
      value
    };

    setLogs(prev => [...prev, newLog]);

    if (type === 'raw') {
      setRawEvents(prev => [...prev, { time: now.getTime(), value }]);
    } else {
      setExecutedEvents(prev => [...prev, { time: now.getTime(), value }]);
    }
  };

  // The function that eventually gets executed
  const executeFunction = useCallback((val) => {
    addLog('executed', val);
  }, []);

  // Effect to update the handlerRef when mode or delay changes
  useEffect(() => {
    // Cancel any pending execution from the previous handler
    if (handlerRef.current && handlerRef.current.cancel) {
      handlerRef.current.cancel();
    }

    if (mode === 'debounce') {
      handlerRef.current = debounce((val) => executeFunction(val), delay);
    } else if (mode === 'throttle') {
      handlerRef.current = throttle((val) => executeFunction(val), delay);
    } else {
      // None mode: direct execution
      handlerRef.current = (val) => executeFunction(val);
    }

    return () => {
      if (handlerRef.current && handlerRef.current.cancel) {
        handlerRef.current.cancel();
      }
    };
  }, [mode, delay, executeFunction]);

  const handleInput = (e) => {
    const val = e.target.value;
    setInputText(val);
    addLog('raw', val);

    if (handlerRef.current) {
      handlerRef.current(val);
    }
  };

  const handleReset = () => {
    setInputText('');
    setLogs([]);
    setRawEvents([]);
    setExecutedEvents([]);
    setMode('none');
    setDelay(500);
    if (handlerRef.current && handlerRef.current.cancel) {
      handlerRef.current.cancel();
    }
  };

  // Global exposure for testing
  useEffect(() => {
    window.getChartData = () => ({
      rawEvents,
      executedEvents
    });
  }, [rawEvents, executedEvents]);

  return (
    <div className="app-container">
      <h1>Debounce vs Throttle Playground</h1>

      <div className="layout-grid">
        <div className="left-column">
          <ControlPanel
            mode={mode}
            setMode={setMode}
            delay={delay}
            setDelay={setDelay}
            handleReset={handleReset}
            inputText={inputText}
            handleInput={handleInput}
          />
          <EducationalPanel mode={mode} />
        </div>

        <div className="right-column">
          <VisualizationPanel rawEvents={rawEvents} executedEvents={executedEvents} />
          <LogPanel logs={logs} />
        </div>
      </div>
    </div>
  );
}

export default App;
