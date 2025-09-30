import React from 'react';
import { formatCurrency } from '../utils/formatters';
import Icon from './common/Icon';

interface SummaryCardsProps {
  totalBalance: number;
  totalIncome: number;
  totalExpense: number;
}

const SummaryCard: React.FC<{ title: string; amount: number; icon: React.ReactNode; colorClass: string }> = ({ title, amount, icon, colorClass }) => {
    return (
        <div className={`bg-primary-900/80 p-5 rounded-xl flex items-center gap-4 shadow-lg border border-primary-800 ${colorClass}`}>
            <div className="p-3 bg-white/10 rounded-full">
                {icon}
            </div>
            <div>
                <p className="text-sm text-primary-300">{title}</p>
                <p className="text-2xl font-bold text-white">{formatCurrency(amount)}</p>
            </div>
        </div>
    );
}

const SummaryCards: React.FC<SummaryCardsProps> = ({ totalBalance, totalIncome, totalExpense }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
      <SummaryCard 
        title="Total Balance"
        amount={totalBalance}
        icon={<Icon name="wallet" className="w-6 h-6" />}
        colorClass="text-primary-400"
      />
      <SummaryCard 
        title="Total Income"
        amount={totalIncome}
        icon={<Icon name="arrow-up" className="w-6 h-6" />}
        colorClass="text-green-400"
      />
      <SummaryCard 
        title="Total Expense"
        amount={totalExpense}
        icon={<Icon name="arrow-down" className="w-6 h-6" />}
        colorClass="text-red-400"
      />
    </div>
  );
};

export default SummaryCards;
