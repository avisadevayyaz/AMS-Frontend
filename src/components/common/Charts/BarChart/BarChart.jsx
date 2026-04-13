import React, { useMemo } from "react";
import BaseChart from "../BaseChart";
import "../../Charts/Charts.css";

const BarChart = ({ financialData = [] }) => {

  const chartOptions = useMemo(() => {
    const safeData = Array.isArray(financialData) ? financialData : [];

    return {
      title: {
        text: "Financial Overview",
        subtext: "Salary, Allowances & Net/Gross Salary",
        left: "center",
        top: "0%",
        textStyle: {
          color: "#6b7280",
          fontSize: 16,
          fontWeight: 600,
        },
        subtextStyle: {
          color: "#9ca3af",
          fontSize: 12,
        },
      },

      tooltip: {
        trigger: "axis",
        backgroundColor: "#fff",
        borderColor: "#e5e7eb",
        borderWidth: 1,
        textStyle: { color: "#374151" },
        formatter: (params) => {
          const item = params[0];
          return `
            <div style="padding:8px">
              <strong>${item.name}</strong><br/>
              Rs ${item.value?.toLocaleString()}
            </div>
          `;
        },
      },

      grid: {
        left: "3%",
        right: "4%",
        bottom: "5%",
        top: "20%",
        containLabel: true,
      },

      xAxis: {
        type: "category",
        data: safeData.map((item) => item.name),
        axisLabel: {
          color: "#6B7280",
          fontSize: 12,
          interval: 0,
        },
        axisLine: {
          lineStyle: { color: "#E5E7EB" },
        },
      },

      yAxis: {
        type: "value",
        axisLabel: {
          color: "#6B7280",
          fontSize: 12,
          formatter: (value) =>
            value >= 1000 ? `${(value / 1000).toFixed(1)}K` : value,
        },
        splitLine: {
          lineStyle: {
            color: "#F3F4F6",
            type: "dashed",
          },
        },
      },

      series: [
        {
          name: "Amount",
          type: "bar",
          barWidth: "45%",
          data: safeData.map((item) => ({
            value: item.value,
            itemStyle: {
              color: item.color || "#4B97CB",
              borderRadius: [6, 6, 0, 0],
            },
          })),
          label: {
            show: true,
            position: "top",
            color: "#374151",
            formatter: (params) =>
              params.value >= 1000
                ? `${(params.value / 1000).toFixed(1)}K`
                : params.value,
          },
        },
      ],
    };
  }, [financialData]);

  return (
    <div className="enhanced-bar-chart">
      <BaseChart options={chartOptions} height={420} />
    </div>
  );
};

export default BarChart;
