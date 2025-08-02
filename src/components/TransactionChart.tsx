import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, BarChart, Bar,  } from 'recharts';

export type Transaction = {
  id: number;
  text: string;
  amount: number;
};

interface Props {
  transactions: Transaction[];
}
const TransactionChart: React.FC<Props> = ({ transactions }) => {

const [chartType, setChartType] = useState<"line" | "bar">("line");

const [sortBy, setSortBy] = useState<"date" | "amount">("date");

const sortedTransactions = [...transactions].sort((a, b) => {
  if (sortBy === "amount") return b.amount - a.amount;
  return a.id - b.id;
});

const chartData = sortedTransactions.map((t, index) => ({
  name: `#${index + 1}`,
  amount: t.amount,
}));

return (
  <div>
    <h2>Transaction Chart</h2>

    <select onChange={(e) => setChartType(e.target.value as "line" | "bar")}>
      <option value="line">Line Chart</option>
      <option value="bar">Bar Chart</option>
    </select>

    <select onChange={(e) => setSortBy(e.target.value as "date" | "amount")}>
      <option value="date">Sort By Date</option>
      <option value="amount">Sort By amount</option>
    </select>

    <ResponsiveContainer width="100%" height={300}>
      {chartType === "line" ? (
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name"/>
          <YAxis />
          <Tooltip />
          <Line 
          type="monotone" dataKey="amount"
          stroke="#8884d8"strokeWidth={2}
          dot={false}
          isAnimationActive={true}
          animationDuration={1000}
          animationBegin={200}
          />
        </LineChart>
      ) : (
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3 " />
          <XAxis dataKey="name"/>
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="amount" fill="#8884d8" isAnimationActive={true} />
        </BarChart>
      )}
    </ResponsiveContainer>
  </div>
 );
};
export default TransactionChart;