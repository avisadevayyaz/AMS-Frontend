import BaseChart from '../BaseChart.jsx';
import React, { useMemo } from 'react';
import {
  createMultiSeriesTooltip,
  createLineSeries,
  yAxisFormatter,
  baseSplitLine,
  baseTooltip,
  baseLegend,
  baseGrid,
  baseAxis,
  COLORS,
  months,
} from '../../../../utils/chartOptions.js';

const UserGrowthChart = ({ lineGraphData }) => {

  const legendData = lineGraphData?.users?.map(user =>
    `${user.label}: ${user.total}`
  );

  const seriesData = lineGraphData?.users?.map((user, idx) =>
    createLineSeries(
      `${user.label}: ${user.total}`,
      user.data,
      COLORS[idx % COLORS.length],
      { symbolSize: 8, lineWidth: 3 }
    )
  );

  const chartOptions = useMemo(() => {

    return {
      grid: baseGrid,

      tooltip: {
        ...baseTooltip,
        formatter: createMultiSeriesTooltip(COLORS)
      },

      legend: {
        ...baseLegend,
        data: legendData
      },

      xAxis: {
        type: 'category',
        data: months,
        ...baseAxis,
        splitLine: baseSplitLine
      },

      yAxis: {
        type: 'value',
        ...baseAxis,
        axisLine: { show: true, lineStyle: { color: '#e5e7eb' } },
        axisLabel: {
          ...baseAxis.axisLabel,
          formatter: yAxisFormatter
        },
        splitLine: baseSplitLine
      },

      series: seriesData
    }
  }, []);

  return (
    <BaseChart
      className="user-growth-chart"
      options={chartOptions}
      height={400}
    />
  );
};

export default UserGrowthChart;
