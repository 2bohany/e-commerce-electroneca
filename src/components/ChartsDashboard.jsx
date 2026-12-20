import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const FinalPriceTrend = ({ products }) => {

  const chartData = products.map((item) => ({
    name: item.title,
    shortName: item.title.length > 20 ? item.title.slice(0, 20) + "..." : item.title,
    price: item.finalPrice,
  }));

  return (
    <div className="panel p-6">
      <h2 className="text-base font-semibold text-ink-900 mb-1">Final price by product</h2>
      <p className="mb-4 text-sm text-ink-400">Selling price after discounts</p>

      <div style={{ width: "100%", overflowX: "auto" }}>
        <div style={{ minWidth: chartData.length * 40, height: 350 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 20, right: 30, bottom: 80, left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e3e9f1" vertical={false} />
              <XAxis
                dataKey="shortName"
                angle={-45}
                textAnchor="end"
                interval={Math.floor(chartData.length / 10)}
                height={100}
                tick={{ fontSize: 11, fill: "#627897" }}
              />
              <YAxis tick={{ fontSize: 12, fill: "#627897" }} axisLine={false} tickLine={false} />
              <Tooltip
                formatter={(value) => [`$${value}`, "Final price"]}
                labelFormatter={(label) => {
                  const fullName = chartData.find(d => d.shortName === label)?.name;
                  return fullName || label;
                }}
              />
              <Line
                type="monotone"
                dataKey="price"
                stroke="#E0045D"
                strokeWidth={2}
                dot={{ r: 3 }}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default FinalPriceTrend;
