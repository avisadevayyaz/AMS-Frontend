import { formatCount } from './dashboardData';

// Base tooltip formatter for multi-series charts
export const createMultiSeriesTooltip = (colors = ['#3b82f6', '#10b981', '#f59e0b']) => {
    return function (params) {
        let tooltip = `<div style="font-weight: 600; margin-bottom: 8px; color: #1f2937;">
      ${params[0].name}
    </div>`;

        params.forEach((param, index) => {
            const color = colors[index] || colors[0];
            tooltip += `<div style="margin: 4px 0; display: flex; align-items: center;">
        <span style="color: ${color}; margin-right: 8px;">●</span>
        <span style="color: #374151; font-weight: 500;">${param.seriesName}:</span>
        <span style="color: ${color}; font-weight: 600; margin-left: 8px;">
          ${formatCount(param.value)}
        </span>
      </div>`;
        });

        return tooltip;
    };
};

// Base grid configuration
export const baseGrid = {
    left: '1%',
    right: '1%',
    bottom: '1%',
    top: '9%',
    containLabel: true
};

// Base tooltip configuration
export const baseTooltip = {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderColor: '#4b97cb',
    trigger: 'axis',
    borderWidth: 3,
    textStyle: {
        color: '#374151'
    }
};

// Base legend configuration
export const baseLegend = {
    top: '0%',
    textStyle: {
        color: '#6b7280',
        fontSize: 12
    },
    itemGap: 20,
   
};

// Base axis configuration
export const baseAxis = {
    axisLine: {
        lineStyle: {
            color: '#e5e7eb'
        }
    },
    axisTick: {
        show: false
    },
    axisLabel: {
        color: '#6b7280',
        fontSize: 12
    }
};

// Base split line configuration
export const baseSplitLine = {
    show: true,
    lineStyle: {
        color: '#EAEFF4'
    }
};

// Y-axis formatter
export const yAxisFormatter = (value) => formatCount(value);

// Create line series configuration
export const createLineSeries = (name, data, color, options = {}) => ({
    name,
    data,
    type: 'line',
    smooth: true,
    symbol: 'circle',
    symbolSize: options.symbolSize || 6,
    lineStyle: {
        color,
        width: options.lineWidth || 3
    },
    itemStyle: {
        color,
        borderColor: '#ffffff',
        borderWidth: 2
    },
    areaStyle: {
        color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
                { offset: 0, color: `${color}30` },
                { offset: 1, color: `${color}05` }
            ]
        }
    },
    ...options
});

export const COLORS = ['#7cb1db', '#10b981', '#f59e0b'];

export const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

