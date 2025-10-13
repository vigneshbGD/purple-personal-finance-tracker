import React from 'react';
import { Transaction, Account, TransactionType, Budget } from '../types';
import SummaryCards from './SummaryCards';
import TransactionList from './TransactionList';
import CategoryChart from './CategoryChart';
import IncomeExpenseChart from './IncomeExpenseChart';
import Icon from './common/Icon';
import BudgetProgress from './BudgetProgress';

interface DashboardProps {
  transactions: Transaction[];
  accounts: Account[];
  expenseCategories: string[];
  incomeCategories: string[];
  balances: {
    accountBalances: Record<string, number>;
    totalIncome: number;
    totalExpense: number;
    totalBalance: number;
  };
  budgets: Budget[];
  monthlySpending: Record<string, number>;
  onAddTransactionClick: () => void;
  onEditTransactionClick: (transaction: Transaction) => void;
  addAccount: (name: string) => Account | undefined;
  addCategory: (name: string, type: TransactionType) => void;
}

const Dashboard: React.FC<DashboardProps> = (props) => {

  return (
    <>
      <div className="p-4 md:p-6 lg:p-8 space-y-6">
        <SummaryCards
          totalBalance={props.balances.totalBalance}
          totalIncome={props.balances.totalIncome}
          totalExpense={props.balances.totalExpense}
        />

        <div className="bg-primary-900/80 rounded-xl p-4 md:p-6 shadow-lg border border-primary-800">
          <h2 className="text-lg font-semibold text-white mb-4">Budget Progress</h2>
          <BudgetProgress budgets={props.budgets} monthlySpending={props.monthlySpending} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-primary-900/80 rounded-xl p-4 md:p-6 shadow-lg border border-primary-800">
            <h2 className="text-lg font-semibold text-white mb-4">Income vs Expense</h2>
            <IncomeExpenseChart transactions={props.transactions} />
          </div>
          <div className="bg-primary-900/80 rounded-xl p-4 md:p-6 shadow-lg border border-primary-800">
            <h2 className="text-lg font-semibold text-white mb-4">Expense Categories</h2>
            <CategoryChart transactions={props.transactions} />
          </div>
        </div>

        <div className="bg-primary-900/80 rounded-xl p-4 md:p-6 shadow-lg border border-primary-800">
          <h2 className="text-lg font-semibold text-white mb-4">Recent Transactions</h2>
          <TransactionList transactions={props.transactions} limit={10} onEdit={props.onEditTransactionClick} />
        </div>
      </div>

      <button
        onClick={props.onAddTransactionClick}
        className="fixed bottom-6 right-6 lg:bottom-8 lg:right-8 bg-primary-600 hover:bg-primary-500 text-white rounded-full p-4 shadow-lg transition-transform transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-primary-950 focus:ring-primary-500"
        aria-label="Add new transaction"
      >
        <Icon name="plus" className="w-8 h-8" />
      </button>
    </>
  );
};

export default Dashboard;