import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
} from "recharts";

export default function KpiChart({ data }: any) {
  return (
    <div className="h-64 bg-white rounded-xl shadow-sm p-4">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="stock" stroke="#2563eb" name="Stock" />
          <Line
            type="monotone"
            dataKey="demand"
            stroke="#dc2626"
            name="Demand"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
