import React from 'react';
import { Budget } from '../types';
import { formatCurrency } from '../utils/formatters';
import { View } from '../types';

interface BudgetProgressProps {
    budgets: Budget[];
    monthlySpending: Record<string, number>;
}

const BudgetProgress: React.FC<BudgetProgressProps> = ({ budgets, monthlySpending }) => {
    
    if (budgets.length === 0) {
        return <p className="text-center text-primary-400 py-4">No budgets set for this month. Go to the Budgets page to add one!</p>;
    }

    return (
        <div className="space-y-4">
            {budgets.map(budget => {
                const spent = monthlySpending[budget.category] || 0;
                const progress = Math.min((spent / budget.amount) * 100, 100);
                
                let progressBarColor = 'bg-green-500';
                if (progress > 90) {
                    progressBarColor = 'bg-red-500';
                } else if (progress > 75) {
                    progressBarColor = 'bg-yellow-500';
                }

                return (
                    <div key={budget.category}>
                        <div className="flex justify-between items-center mb-1 text-sm">
                            <span className="font-semibold text-white">{budget.category}</span>
                            <span className="text-primary-300">
                                {formatCurrency(spent)} / <span className="font-medium text-primary-200">{formatCurrency(budget.amount)}</span>
                            </span>
                        </div>
                        <div className="w-full bg-primary-800 rounded-full h-2.5">
                            <div className={`${progressBarColor} h-2.5 rounded-full`} style={{ width: `${progress}%` }}></div>
                        </div>
                    </div>
                )
            })}
        </div>
    );
};

export default BudgetProgress;
