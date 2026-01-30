import React from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ZAxis } from 'recharts';

const VisualizationPanel = ({ rawEvents, executedEvents }) => {
    // Combine data for easier rendering if needed, or keep separate scatters
    // We want time on X axis.
    // We can just use raw timestamp, but might want to normalize to start time = 0

    const minTime = Math.min(
        ...(rawEvents.length ? [rawEvents[0].time] : []),
        ...(executedEvents.length ? [executedEvents[0].time] : [])
    ) || Date.now();

    const normalize = (events, type) => events.map(e => ({
        x: e.time - minTime, // relative time
        y: type === 'Raw' ? 1 : 0, // Separate Y levels
        value: e.value,
        originalTime: e.time
    }));

    const dataRaw = normalize(rawEvents, 'Raw');
    const dataExecuted = normalize(executedEvents, 'Executed');

    return (
        <div className="panel" data-testid="visualization-panel">
            <h2>Visualization</h2>
            <div data-testid="visualization-chart" style={{ height: '300px', width: '100%' }}>
                <ResponsiveContainer>
                    <ScatterChart
                        margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
                    >
                        <CartesianGrid strokDasharray="3 3" vertical={false} stroke="#444" />
                        <XAxis
                            type="number"
                            dataKey="x"
                            name="Time"
                            unit="ms"
                            tick={{ fill: '#a0a0a0' }}
                            stroke="#555"
                        />
                        <YAxis
                            type="number"
                            dataKey="y"
                            name="Type"
                            ticks={[0, 1]}
                            tickFormatter={(val) => val === 1 ? 'Raw' : 'Executed'}
                            tick={{ fill: '#a0a0a0' }}
                            stroke="#555"
                            domain={[-0.5, 1.5]}
                            allowDecimals={false}
                        />
                        <Tooltip
                            cursor={{ strokeDasharray: '3 3' }}
                            contentStyle={{ backgroundColor: '#1e1e1e', borderColor: '#333' }}
                            labelStyle={{ color: '#fff' }}
                        />
                        <Legend />
                        <Scatter name="Raw Events" data={dataRaw} fill="#8884d8" shape="circle" />
                        <Scatter name="Executed Events" data={dataExecuted} fill="#82ca9d" shape="cross" />
                    </ScatterChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default VisualizationPanel;
