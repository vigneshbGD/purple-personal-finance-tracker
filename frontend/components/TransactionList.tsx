import React from 'react';
import { Transaction, TransactionType } from '../types';
import { formatCurrency } from '../utils/formatters';
import Icon from './common/Icon';

interface TransactionListProps {
  transactions: Transaction[];
  limit?: number;
  onEdit?: (transaction: Transaction) => void;
}

const TransactionList: React.FC<TransactionListProps> = ({ transactions, limit, onEdit }) => {
  const transactionsToDisplay = limit ? transactions.slice(0, limit) : transactions;

  if (transactionsToDisplay.length === 0) {
    return <p className="text-center text-primary-400 py-8">No transactions yet. Add one to get started!</p>;
  }

  return (
    <div className="space-y-3">
      {transactionsToDisplay.map((t) => {
        const isIncome = t.type === TransactionType.INCOME;
        return (
          <div key={t.id} className="flex items-center justify-between bg-primary-900 p-3 rounded-lg hover:bg-primary-800/50 transition-colors">
            <div className="flex items-center gap-4">
              <div className={`p-2 rounded-full ${isIncome ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                <Icon name={isIncome ? 'arrow-up' : 'arrow-down'} className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-white">{t.description || t.category}</p>
                <p className="text-sm text-primary-300">{t.category} &bull; {t.account}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
                <div className="text-right">
                  <p className={`font-bold ${isIncome ? 'text-green-400' : 'text-red-400'}`}>
                    {isIncome ? '+' : '-'} {formatCurrency(t.amount)}
                  </p>
                   <p className="text-xs text-primary-400">{new Date(t.date).toLocaleDateString()}</p>
                </div>
                {onEdit && (
                  <button
                    onClick={() => onEdit(t)}
                    className="p-2 rounded-full text-primary-300 hover:bg-primary-800 hover:text-white"
                    aria-label={`Edit transaction ${t.description || t.category}`}
                  >
                    <Icon name="edit" className="w-5 h-5" />
                  </button>
                )}
           </div>
          </div>
        );
      })}
    </div>
  );
};

export default TransactionList;