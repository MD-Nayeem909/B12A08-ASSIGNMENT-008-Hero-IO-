import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const ChartBar = () => {
  const data = [
    { name: "5 star", value: 12000 },
    { name: "4 star", value: 8000 },
    { name: "3 star", value: 4500 },
    { name: "2 star", value: 3000 },
    { name: "1 star", value: 1500 },
  ];

  return (
    <div className="w-full">
        <p className="border-b-2 border-gray-300 my-10"></p>
      <h2 className="text-xl font-bold mb-4">Ratings</h2>
      <div className="">
        <ResponsiveContainer width="100%" height={400}>
          <BarChart
            layout="vertical"
            data={data}
            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis type="number" tick={{ fill: "#64748B" }} />
            <YAxis
              dataKey="name"
              type="category"
              tick={{ fill: "#64748B" }}
              width={50}
            />
            <Tooltip />
            <Bar
              dataKey="value"
              fill="#FF8811"
              barSize={40}
              radius={[4, 4, 4, 4]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="border-b-2 border-gray-300 my-10"></p>
    </div>
  );
};

export default ChartBar;
