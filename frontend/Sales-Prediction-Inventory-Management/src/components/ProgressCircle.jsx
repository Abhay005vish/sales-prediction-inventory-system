import {
  RadialBarChart,
  RadialBar,
  ResponsiveContainer
} from "recharts";

const ProgressCircle = ({ value = 30 }) => {
  const data = [
    {
      name: "progress",
      value: value,
      fill: "#111"
    }
  ];

  return (
    <div className="relative w-32 h-32">
      
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart
          innerRadius="70%"
          outerRadius="100%"
          data={data}
          startAngle={90}
          endAngle={-270}
        >
          <RadialBar
            dataKey="value"
            cornerRadius={10}
          />
        </RadialBarChart>
      </ResponsiveContainer>

      {/* Center Text */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-lg font-bold">{value}%</span>
      </div>

    </div>
  );
};

export default ProgressCircle;