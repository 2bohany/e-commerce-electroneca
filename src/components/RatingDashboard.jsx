import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const RatingDashboard = ({ products }) => {
  const sortedByRate = [...products]
    .filter((p) => p.rating)
    .sort((a, b) => b.rating.rate - a.rating.rate)
    .slice(0, 5);

  const bestSeller = [...products]
    .filter((p) => p.rating)
    .sort((a, b) => b.rating.count - a.rating.count)[0];

  const data = {
    labels: sortedByRate.map((p) => p.title),
    datasets: [
      {
        label: "Rating (out of 5)",
        data: sortedByRate.map((p) => p.rating.rate),
        backgroundColor: "#001937",
        borderRadius: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 5,
      },
    },
  };

  return (
    <div className="panel flex h-full flex-col gap-6 p-6">
      <div>
        <h2 className="text-base font-semibold text-ink-900 mb-1">Top rated products</h2>
        <p className="text-sm text-ink-400">Average customer rating (out of 5)</p>
      </div>
      <div className="w-full">
        <Bar data={data} options={options} />
      </div>

      {bestSeller && (
        <div className="mt-auto rounded-xl border border-amber-200 bg-amber-50 p-5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-amber-700">Most reviewed</h3>
          <p className="mt-1 font-semibold text-ink-900">{bestSeller.title}</p>
          <p className="mt-0.5 text-sm text-ink-500">
            {bestSeller.rating.count} Reviews • Avg. Rating: {bestSeller.rating.rate}
          </p>
        </div>
      )}
    </div>
  );
};

export default RatingDashboard;
