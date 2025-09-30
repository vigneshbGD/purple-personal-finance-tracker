import React from 'react';
import { Budget } from '../types';
import { formatCurrency } from '../utils/formatters';
import Icon from './common/Icon';

interface BudgetsScreenProps {
  expenseCategories: string[];
  budgets: Budget[];
  setBudget: (category: string, amount: number) => void;
  monthlySpending: Record<string, number>;
}

const BudgetsScreen: React.FC<BudgetsScreenProps> = ({ expenseCategories, budgets, setBudget, monthlySpending }) => {
    
  const handleBudgetChange = (category: string, value: string) => {
      const amount = parseFloat(value);
      setBudget(category, isNaN(amount) ? 0 : amount);
  }

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <div className="flex items-center gap-3 mb-6">
        <Icon name="target" className="w-8 h-8 text-primary-300" />
        <h1 className="text-2xl font-bold text-white">Monthly Budgets</h1>
      </div>
      <p className="text-primary-300 mb-6 max-w-2xl">Set a monthly budget for your expense categories to track your spending. Enter '0' or leave blank to remove a budget.</p>
      
      <div className="bg-primary-900/80 rounded-xl p-4 md:p-6 shadow-lg border border-primary-800">
        <div className="space-y-4">
          {expenseCategories.map(category => {
            const budget = budgets.find(b => b.category === category);
            const spent = monthlySpending[category] || 0;

            return (
              <div key={category} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center bg-primary-900 p-3 rounded-lg">
                <div className="md:col-span-1">
                  <label htmlFor={`budget-${category}`} className="font-semibold text-white">{category}</label>
                </div>
                <div className="md:col-span-2 flex items-center gap-4">
                  <div className="relative flex-1">
                     <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-primary-400">₹</span>
                     <input
                        id={`budget-${category}`}
                        type="number"
                        placeholder="Not set"
                        defaultValue={budget?.amount || ''}
                        onBlur={(e) => handleBudgetChange(category, e.target.value)}
                        className="w-full bg-primary-800 border border-primary-700 rounded-lg pl-7 pr-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                        min="0"
                        step="100"
                     />
                  </div>
                  <div className="text-sm text-right flex-1">
                     {budget && <p className="text-primary-300">{formatCurrency(spent)} of {formatCurrency(budget.amount)} spent</p>}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default BudgetsScreen;
