import React, { useEffect, useRef } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarController,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarController,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const ComparisonChart = ({ data }) => {
  const chartRef = useRef(null);
  const chartInstanceRef = useRef(null);

  useEffect(() => {
    const ctx = chartRef.current.getContext('2d');

    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy();
    }

    chartInstanceRef.current = new ChartJS(ctx, {
      type: 'bar',
      data: {
        labels: ['SEO Score', 'Speed'],
        datasets: [
          {
            label: 'Your Site',
            data: [data.yourSite.seo, data.yourSite.speed],
            backgroundColor: 'rgba(54, 162, 235, 0.6)',
          },
          {
            label: 'Competitor Site',
            data: [data.competitorSite.seo, data.competitorSite.speed],
            backgroundColor: 'rgba(255, 99, 132, 0.6)',
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: 'top' },
          title: { display: true, text: 'Website Comparison Chart' },
        },
      },
    });
  }, [data]);

  return <canvas ref={chartRef} />;
};

export default ComparisonChart;
