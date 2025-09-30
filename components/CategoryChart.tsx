import React, { useMemo } from 'react';
import { Transaction, TransactionType } from '../types';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface CategoryChartProps {
  transactions: Transaction[];
}

const COLORS = ['#8b5cf6', '#6366f1', '#8884d8', '#a78bfa', '#d8b4fe', '#f0abfc'];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-primary-800 p-2 border border-primary-700 rounded-md shadow-lg">
        <p className="text-white">{`${payload[0].name} : ${payload[0].value.toFixed(2)} (${payload[0].payload.percent}%)`}</p>
      </div>
    );
  }
  return null;
};

const CategoryChart: React.FC<CategoryChartProps> = ({ transactions }) => {
  const expenseData = useMemo(() => {
    const expenseByCategory = transactions
      .filter((t) => t.type === TransactionType.EXPENSE)
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
      }, {} as Record<string, number>);

    const totalExpense = Object.values(expenseByCategory).reduce((sum, amount) => sum + amount, 0);

    return Object.entries(expenseByCategory).map(([name, value]) => ({
      name,
      value,
      percent: totalExpense > 0 ? ((value / totalExpense) * 100).toFixed(0) : 0,
    })).sort((a,b) => b.value - a.value);
  }, [transactions]);

  if (expenseData.length === 0) {
    return <div className="flex items-center justify-center h-64 text-primary-400">No expense data to display.</div>;
  }

  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={expenseData}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
            nameKey="name"
          >
            {expenseData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend iconType="circle" />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CategoryChart;
