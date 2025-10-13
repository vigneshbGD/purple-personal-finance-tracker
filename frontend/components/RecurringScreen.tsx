import React, { useState } from 'react';
import { RecurringTransaction, Account, TransactionType } from '../types';
import { formatCurrency } from '../utils/formatters';
import Icon from './common/Icon';
import RecurringTransactionForm from './RecurringTransactionForm';
import ConfirmationModal from './common/ConfirmationModal';

interface RecurringScreenProps {
  recurringTransactions: RecurringTransaction[];
  addRecurringTransaction: (recurringTransaction: Omit<RecurringTransaction, 'id'>) => void;
  updateRecurringTransaction: (recurringTransaction: RecurringTransaction) => void;
  deleteRecurringTransaction: (id: string) => void;
  accounts: Account[];
  expenseCategories: string[];
  incomeCategories: string[];
  addAccount: (name: string) => Account | undefined;
  addCategory: (name: string, type: TransactionType) => void;
}

const RecurringScreen: React.FC<RecurringScreenProps> = (props) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTransaction, setEditingTransaction] = useState<RecurringTransaction | null>(null);
    const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
    const [transactionToDelete, setTransactionToDelete] = useState<RecurringTransaction | null>(null);

    const handleAdd = () => {
        setEditingTransaction(null);
        setIsModalOpen(true);
    };

    const handleEdit = (transaction: RecurringTransaction) => {
        setEditingTransaction(transaction);
        setIsModalOpen(true);
    };

    const handleClose = () => {
        setIsModalOpen(false);
        setEditingTransaction(null);
    }
    
    const handleDelete = (transaction: RecurringTransaction) => {
        setTransactionToDelete(transaction);
        setIsConfirmModalOpen(true);
    };

    const handleConfirmDelete = () => {
        if (transactionToDelete) {
            props.deleteRecurringTransaction(transactionToDelete.id);
        }
    };
    
    const handleCloseConfirm = () => {
        setIsConfirmModalOpen(false);
        setTransactionToDelete(null);
    }
  
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <div className="flex flex-col md:flex-row justify-between md:items-center mb-6 gap-4">
        <div className="flex items-center gap-3">
            <Icon name="repeat" className="w-8 h-8 text-primary-300" />
            <h1 className="text-2xl font-bold text-white">Recurring Transactions</h1>
        </div>
        <button onClick={handleAdd} className="flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-500 text-white font-bold py-2 px-4 rounded-lg transition-colors">
            <Icon name="plus" className="w-5 h-5" />
            <span>Add Recurring Entry</span>
        </button>
      </div>
       <p className="text-primary-300 mb-6 max-w-2xl">Manage transactions that occur regularly, like salaries or subscriptions. The app will automatically create these transactions for you on their due date.</p>

      <div className="bg-primary-900/80 rounded-xl p-4 md:p-6 shadow-lg border border-primary-800">
        <div className="space-y-3">
            {props.recurringTransactions.length > 0 ? props.recurringTransactions.map(rt => {
                const isIncome = rt.type === TransactionType.INCOME;
                return (
                    <div key={rt.id} className="flex items-center justify-between bg-primary-900 p-3 rounded-lg hover:bg-primary-800/50 transition-colors">
                        <div className="flex items-center gap-4">
                             <div className={`p-2 rounded-full ${isIncome ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                                <Icon name={isIncome ? 'arrow-up' : 'arrow-down'} className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="font-semibold text-white">{rt.description}</p>
                                <p className={`text-sm font-bold ${isIncome ? 'text-green-400' : 'text-red-400'}`}>
                                    {isIncome ? '+' : '-'} {formatCurrency(rt.amount)}
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="text-right hidden sm:block">
                                <p className="text-primary-200 capitalize">{rt.frequency.toLowerCase()}</p>
                                <p className="text-sm text-primary-400">Next: {new Date(rt.nextDueDate).toLocaleDateString()}</p>
                            </div>
                            <div className="flex items-center gap-1">
                                <button onClick={() => handleEdit(rt)} className="p-2 rounded-full hover:bg-primary-800 text-primary-300 hover:text-white" aria-label={`Edit ${rt.description}`}>
                                    <Icon name="edit" className="w-5 h-5"/>
                                </button>
                                <button onClick={() => handleDelete(rt)} className="p-2 rounded-full hover:bg-primary-800 text-red-400 hover:text-red-300" aria-label={`Delete ${rt.description}`}>
                                    <Icon name="trash" className="w-5 h-5"/>
                                </button>
                            </div>
                        </div>
                    </div>
                );
            }) : (
              <p className="text-center text-primary-400 py-8">No recurring transactions set up. Add one to automate your finances!</p>
            )}
        </div>
      </div>
      {isModalOpen && (
        <RecurringTransactionForm
            onClose={handleClose}
            accounts={props.accounts}
            expenseCategories={props.expenseCategories}
            incomeCategories={props.incomeCategories}
            addAccount={props.addAccount}
            addCategory={props.addCategory}
            addRecurringTransaction={props.addRecurringTransaction}
            updateRecurringTransaction={props.updateRecurringTransaction}
            transactionToEdit={editingTransaction}
        />
      )}
      {isConfirmModalOpen && transactionToDelete && (
        <ConfirmationModal 
          title="Delete Recurring Entry"
          message={`Are you sure you want to delete the recurring entry for "${transactionToDelete.description}"? This action cannot be undone.`}
          onConfirm={handleConfirmDelete}
          onClose={handleCloseConfirm}
        />
      )}
    </div>
  );
};

export default RecurringScreen;
