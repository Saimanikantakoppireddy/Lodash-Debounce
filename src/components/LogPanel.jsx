import React, { useRef, useEffect } from 'react';

const LogPanel = ({ logs }) => {
    const endRef = useRef(null);

    useEffect(() => {
        endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [logs]);

    return (
        <div className="panel" data-testid="log-panel" style={{ height: '300px', display: 'flex', flexDirection: 'column' }}>
            <h2>Log Panel</h2>
            <div data-testid="log-output" style={{ flex: 1, overflowY: 'auto', border: '1px solid #333', borderRadius: '4px', padding: '0.5rem', background: '#000' }}>
                {logs.length === 0 && <span style={{ color: '#666' }}>Waiting for input...</span>}
                {logs.map((log) => (
                    <div
                        key={log.id}
                        className={`log-entry ${log.type}`}
                        data-testid={log.type === 'raw' ? 'log-entry-raw' : 'log-entry-executed'}
                    >
                        [{log.timestamp}] {log.type === 'raw' ? 'Raw Input' : 'Function Executed'}: {log.value}
                    </div>
                ))}
                <div ref={endRef} />
            </div>
        </div>
    );
};

export default LogPanel;
