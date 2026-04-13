import React, { useMemo } from 'react';
import BaseChart from '../BaseChart';
import '../../Charts/Charts.css';

const PieChart = ({ categoryData }) => {

  // Prepare chart options
  const chartOptions = useMemo(() => ({
    title: {
      text: 'Attendance Overview',
      left: 'center',
      top: '0%',
      textStyle: { color: '#6b7280', fontSize: 16, fontWeight: 600 },
    },
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c}',
      backgroundColor: 'rgba(255, 255, 255, 0.98)',
      borderColor: '#e5e7eb',
      borderWidth: 1,
      textStyle: { color: '#374151' }
    },
    legend: {
      orient: 'horizontal',
      left: 'center',
      bottom: '0%',
      fontSize: 12,
      itemGap: 20
    },
    series: [
      {
        name: 'Attendance',
        type: 'pie',
        radius: ['40%', '70%'],
        center: ['50%', '55%'],
        data: [
          { name: 'Present', value: categoryData?.Present || 0, itemStyle: { color: '#10B981' } },
          { name: 'Absent', value: categoryData?.Absent || 0, itemStyle: { color: '#EF4444' } },
          { name: 'Leave', value: categoryData?.Leave || 0, itemStyle: { color: '#F59E0B' } },
          { name: 'Late', value: categoryData?.Late || 0, itemStyle: { color: '#3B82F6' } },
        ],
        emphasis: {
          itemStyle: {
            shadowBlur: 15,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.3)'
          }
        },
        label: {
          show: true,
          position: 'outside',
          formatter: '{b}\n{c}',
          fontSize: 11,
          fontWeight: 500,
          color: '#374151'
        },
        labelLine: { show: true, length: 15, length2: 10 }
      }
    ]
  }), [categoryData]);

  return (
    <div className="chart-container">
      <BaseChart
        className="attendance-pie-chart"
        options={chartOptions}
        height={400}
      />
    </div>
  );
};

export default PieChart;
