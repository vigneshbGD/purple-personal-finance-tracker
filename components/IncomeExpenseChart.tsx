import React, { useMemo } from 'react';
import { Transaction, TransactionType } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { formatCurrency } from '../utils/formatters';

interface IncomeExpenseChartProps {
  transactions: Transaction[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-primary-800 p-3 border border-primary-700 rounded-md shadow-lg">
        <p className="text-white font-semibold mb-2">{label}</p>
        <p className="text-green-400">{`Income: ${formatCurrency(payload[0].value)}`}</p>
        <p className="text-red-400">{`Expense: ${formatCurrency(payload[1].value)}`}</p>
      </div>
    );
  }
  return null;
};

const IncomeExpenseChart: React.FC<IncomeExpenseChartProps> = ({ transactions }) => {
  const chartData = useMemo(() => {
    const dataByMonth: Record<string, { name: string; income: number; expense: number }> = {};

    transactions.forEach(t => {
      const month = new Date(t.date).toLocaleString('default', { month: 'short', year: '2-digit' });
      if (!dataByMonth[month]) {
        dataByMonth[month] = { name: month, income: 0, expense: 0 };
      }
      if (t.type === TransactionType.INCOME) {
        dataByMonth[month].income += t.amount;
      } else {
        dataByMonth[month].expense += t.amount;
      }
    });

    // Sort data by date
    return Object.values(dataByMonth).sort((a,b) => {
        const dateA = new Date(`01 ${a.name.replace("'", " ")}`);
        const dateB = new Date(`01 ${b.name.replace("'", " ")}`);
        return dateA.getTime() - dateB.getTime();
    });

  }, [transactions]);

  if (chartData.length === 0) {
    return <div className="flex items-center justify-center h-80 text-primary-400">Not enough data for chart.</div>;
  }

  return (
    <div style={{ width: '100%', height: 320 }}>
      <ResponsiveContainer>
        <BarChart
          data={chartData}
          margin={{
            top: 5,
            right: 20,
            left: -10,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
          <XAxis dataKey="name" tick={{ fill: '#a78bfa' }} />
          <YAxis tickFormatter={(value) => `${formatCurrency(Number(value)/1000)}k`} tick={{ fill: '#a78bfa' }} />
          <Tooltip content={<CustomTooltip />} cursor={{fill: 'rgba(139, 92, 246, 0.1)'}} />
          <Legend iconType="circle" />
          <Bar dataKey="income" fill="#22c55e" name="Income" radius={[4, 4, 0, 0]} />
          <Bar dataKey="expense" fill="#ef4444" name="Expense" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default IncomeExpenseChart;
