import React, { useEffect, useRef } from 'react';
import {
  Chart,
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from 'chart.js';

Chart.register(BarController, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function ChartView({ staff, theme }) {
  const canvasRef = useRef();

  useEffect(() => {
    const ageGroups = { '<35': 0, '35-50': 0, '50+': 0 };
    staff.forEach((s) => {
      if (s.age < 35) ageGroups['<35']++;
      else if (s.age <= 50) ageGroups['35-50']++;
      else ageGroups['50+']++;
    });

    const ctx = canvasRef.current.getContext('2d');
    const isDark = theme === 'dark';

    const textColor = isDark ? '#EAEAEA' : '#333';
    const gridColor = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.1)';
    const borderColor = isDark ? '#3A3A4A' : '#ddd';
    const bgGradient = isDark
      ? ['#4EA1FF', '#7AC9FF', '#A5E1FF']
      : ['#007BFF', '#66B2FF', '#99D6FF'];

    const chart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: Object.keys(ageGroups),
        datasets: [
          {
            label: 'Staff Count',
            data: Object.values(ageGroups),
            backgroundColor: isDark
              ? [
                  'rgba(78,161,255,0.8)',
                  'rgba(122,201,255,0.8)',
                  'rgba(165,225,255,0.8)',
                ]
              : [
                  'rgba(0,123,255,0.8)',
                  'rgba(102,178,255,0.8)',
                  'rgba(153,214,255,0.8)',
                ],
            borderRadius: 6,
            borderColor,
            borderWidth: 1,
            hoverBackgroundColor: isDark
              ? 'rgba(78,161,255,1)'
              : 'rgba(0,123,255,1)',
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: {
            grid: { color: gridColor },
            ticks: { color: textColor, font: { size: 13, weight: 500 } },
          },
          y: {
            grid: { color: gridColor },
            ticks: { color: textColor, font: { size: 13, weight: 500 } },
            beginAtZero: true,
          },
        },
        plugins: {
          legend: {
            labels: { color: textColor, font: { size: 13, weight: 600 } },
          },
          tooltip: {
            backgroundColor: isDark ? '#2A2A3A' : '#fff',
            titleColor: isDark ? '#fff' : '#000',
            bodyColor: isDark ? '#E0E0E0' : '#000',
            borderColor: isDark ? '#444' : '#ddd',
            borderWidth: 1,
          },
        },
      },
    });

    return () => chart.destroy();
  }, [staff, theme]);

  return (
    <div style={{ height: 240 }}>
      <canvas ref={canvasRef}></canvas>
    </div>
  );
}
