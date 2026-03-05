import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const TemperatureChart = ({ data }) => {
    return (
        <div className="chart-container">
            <h3>Temperature History (Cold Chain)</h3>
            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="time" />
                    <YAxis domain={[0, 10]} label={{ value: '°C', angle: -90, position: 'insideLeft' }} />
                    <Tooltip />
                    <Line
                        type="monotone"
                        dataKey="temp"
                        stroke="#2563eb"
                        strokeWidth={3}
                        dot={{ r: 4, fill: '#2563eb' }}
                        activeDot={{ r: 8 }}
                    />
                    {/* Reference Line for Thresholds */}
                    <Line type="monotone" dataKey="max" stroke="#dc2626" strokeDasharray="5 5" dot={false} />
                    <Line type="monotone" dataKey="min" stroke="#dc2626" strokeDasharray="5 5" dot={false} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};

export default TemperatureChart;
