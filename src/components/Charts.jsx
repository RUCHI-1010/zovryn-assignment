import {
  LineChart, Line, XAxis, YAxis, Tooltip, PieChart, Pie, Cell
} from "recharts";

export default function Charts({ transactions }) {

  // Line Chart Data (by date)
  const lineData = transactions.map(t => ({
    date: t.date,
    amount: t.amount
  }));

  // Pie Chart Data (category-wise expenses)
  const categoryData = {};

  transactions.forEach(t => {
    if (t.type === "expense") {
      categoryData[t.category] =
        (categoryData[t.category] || 0) + t.amount;
    }
  });

  const pieData = Object.keys(categoryData).map(key => ({
    name: key,
    value: categoryData[key]
  }));

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

  return (
    <div className="grid grid-cols-2 gap-4 p-4">

      {/* Line Chart */}
      <div className="bg-white p-4 rounded shadow">
        <h2 className="font-bold mb-2">Balance Trend</h2>
        <LineChart width={300} height={200} data={lineData}>
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="amount" />
        </LineChart>
      </div>

      {/* Pie Chart */}
      <div className="bg-white p-4 rounded shadow">
        <h2 className="font-bold mb-2">Spending Breakdown</h2>
        <PieChart width={300} height={200}>
          <Pie data={pieData} dataKey="value" nameKey="name">
            {pieData.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </div>

    </div>
  );
}