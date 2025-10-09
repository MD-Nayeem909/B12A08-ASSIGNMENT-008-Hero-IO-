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

const ChartBar = ({ state }) => {
  const { ratings } = state;
  return (
    <div className="w-full">
      <p className="border-b-2 border-gray-300 my-10"></p>
      <h2 className="text-xl font-bold mb-4">Ratings</h2>
      <div className="">
        <ResponsiveContainer width="100%" height={400}>
          <BarChart
            layout="vertical"
            data={ratings}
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
              dataKey="count"
              fill="#FF8811"
              barSize={35}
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
