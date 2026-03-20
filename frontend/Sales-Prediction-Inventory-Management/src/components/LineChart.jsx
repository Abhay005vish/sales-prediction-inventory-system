import {
  LineChart,
  Line,
  XAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const data = [
  { day: "M", value: 4 },
  { day: "T", value: 7 },
  { day: "W", value: 5 },
  { day: "T", value: 8 },
  { day: "F", value: 6 },
  { day: "S", value: 9 },
  { day: "S", value: 7 }
];

const CustomLineChart = () => {
  return (
    <ResponsiveContainer width="100%" height={120}>
      <LineChart data={data}>
        
        <XAxis
          dataKey="day"
          axisLine={false}
          tickLine={false}
          tick={{ fontSize: 12 }}
        />

        <Tooltip />

        <Line
          type="monotone"
          dataKey="value"
          stroke="#000"
          strokeWidth={2}
          dot={{ r: 3 }}
        />

      </LineChart>
    </ResponsiveContainer>
  );
};

export default CustomLineChart;