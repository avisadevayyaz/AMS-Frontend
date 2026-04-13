import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import './Charts.css';

const BaseChart = ({
    options,
    height = 400,
    width = '100%',
    className = '',
    onChartReady = null
}) => {
    
    const chartRef = useRef(null);
    const chartInstance = useRef(null);

    useEffect(() => {
        if (chartRef.current && options) {
            chartInstance.current = echarts.init(chartRef.current);
            chartInstance.current.setOption(options);

            if (onChartReady && chartInstance.current) {
                onChartReady(chartInstance.current);
            }
        }

        return () => {
            if (chartInstance.current) {
                chartInstance.current.dispose();
            }
        };
    }, [options, onChartReady]);

    useEffect(() => {
        const handleResize = () => {
            if (chartInstance.current) {
                chartInstance.current.resize();
            }
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <div className={`chart-container ${className}`}>
            <div
                style={{ width, height }}
                ref={chartRef}
            />
        </div>
    );
};

export default BaseChart;
