'use client';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { useTemperatureChart } from '@/hooks/useTemperatureChart';
import styles from './TemperatureChart.module.scss';

interface TemperatureChartProps {
  lat: number;
  lon: number;
}

export default function TemperatureChart({ lat, lon }: TemperatureChartProps) {
  const { chartData, isLoading, isError } = useTemperatureChart({ lat, lon });

  if (isLoading) {
    return (
      <div className={styles.container}>
        <h2>24-Hour Forecast</h2>
        <div className={styles.loading}>Loading forecast data...</div>
      </div>
    );
  }

  if (isError || !chartData) {
    return (
      <div className={styles.container}>
        <h2>24-Hour Forecast</h2>
        <div className={styles.error}>Failed to load forecast data</div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h2>24-Hour Forecast</h2>
      <div className={styles.chartWrapper}>
        <ResponsiveContainer width="100%" height={400}>
              <LineChart data={chartData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis
                  dataKey="time"
                  stroke="#666"
                  style={{ fontSize: '0.875rem' }}
                />
                <YAxis
                  stroke="#666"
                  style={{ fontSize: '0.875rem' }}
                  label={{
                    value: 'Temperature (°C)',
                    angle: -90,
                    position: 'insideLeft',
                    style: { fontSize: '0.875rem', fill: '#666' },
                  }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e5e5',
                    borderRadius: '8px',
                    padding: '8px 12px',
                  }}
                  formatter={(value: number) => [`${value}°C`, 'Temperature']}
                />
                <Line
                  type="monotone"
                  dataKey="temperature"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  dot={{ fill: '#3b82f6', r: 4 }}
                  activeDot={{ r: 6 }}
                />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

