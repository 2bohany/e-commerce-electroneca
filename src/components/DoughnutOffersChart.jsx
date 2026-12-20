import React from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const DoughnutOffersChart = ({ products }) => {
  const offerCount = products.filter(p => p.offer && p.offer !== "0").length;
  const regularCount = products.length - offerCount;

  const data = {
    labels: ["On Offer", "Regular Price"],
    datasets: [
      {
        data: [offerCount, regularCount],
        backgroundColor: ["#E0045D", "#001937"],
        borderWidth: 2,
      },
    ],
  };

  const options = {
    cutout: "65%",
    responsive: true,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          color: "#445a79",
          font: {
            size: 13,
            weight: "500",
          },
          padding: 16,
        },
      },
      tooltip: {
        callbacks: {
          label: (context) =>
            `${context.label}: ${context.raw} product(s)`,
        },
      },
    },
  };

  return (
    <div className="panel h-full p-6">
      <h2 className="text-base font-semibold text-ink-900 mb-1">Offer distribution</h2>
      <p className="mb-4 text-sm text-ink-400">Discounted vs. regular-price products</p>
      <div className="relative h-[300px]">
        <Doughnut data={data} options={options} />
      </div>
    </div>
  );
};

export default DoughnutOffersChart;
