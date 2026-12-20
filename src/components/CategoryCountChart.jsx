import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const getCategoryCounts = (products) => {
  const categoryMap = {};

  products.forEach((product) => {
    const category = product.category || "Uncategorized";
    categoryMap[category] = (categoryMap[category] || 0) + 1;
  });

  return Object.entries(categoryMap).map(([category, count]) => ({
    category,
    count,
  }));
};

const CategoryCountChart = ({ products }) => {
  const data = getCategoryCounts(products);

  return (
    <div className="panel p-6">
      <h2 className="text-base font-semibold text-ink-900 mb-1">Products per category</h2>
      <p className="mb-4 text-sm text-ink-400">Catalogue distribution</p>
      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e3e9f1" vertical={false} />
          <XAxis dataKey="category" angle={-45} textAnchor="end" interval={0} height={100} tick={{ fontSize: 11, fill: "#627897" }} />
          <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: "#627897" }} axisLine={false} tickLine={false} />
          <Tooltip cursor={{ fill: "#f2f5f9" }} />
          <Bar dataKey="count" fill="#001937" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CategoryCountChart;
