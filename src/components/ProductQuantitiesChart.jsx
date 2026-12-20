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

const getProductQuantities = (products) => {
  return products.map((product) => ({
    name: product.title || "Unnamed",
    quantity: product.quantity || 0,
  }));
};

const ProductQuantitiesChart = ({ products }) => {
  const data = getProductQuantities(products);

  return (
    <div className="panel p-6">
      <h2 className="text-base font-semibold text-ink-900 mb-1">Stock by product</h2>
      <p className="mb-4 text-sm text-ink-400">Units currently available</p>
      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e3e9f1" vertical={false} />
          <XAxis dataKey="name" angle={-45} textAnchor="end" interval={0} height={100} tick={{ fontSize: 10, fill: "#627897" }} />
          <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: "#627897" }} axisLine={false} tickLine={false} />
          <Tooltip cursor={{ fill: "#f2f5f9" }} />
          <Bar dataKey="quantity" fill="#E0045D" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ProductQuantitiesChart;
