import React, { useState } from 'react';
import { View, User, Transaction, Account, TransactionType, Budget, AppNotification, RecurringTransaction } from '../types';
import Sidebar from './Sidebar';
import Header from './Header';
import Dashboard from './Dashboard';
import TransactionsScreen from './TransactionsScreen';
import AccountsScreen from './AccountsScreen';
import CategoriesScreen from './CategoriesScreen';
import BudgetsScreen from './BudgetsScreen';
import TransactionForm from './TransactionForm';
import NotificationContainer from './NotificationContainer';
import RecurringScreen from './RecurringScreen';
import SettingsScreen from './SettingsScreen';

interface MainLayoutProps {
  user: User;
  onLock: () => void;
  view: View;
  setView: (view: View) => void;
  transactions: Transaction[];
  recurringTransactions: RecurringTransaction[];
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
  setBudget: (category: string, amount: number) => void;
  monthlySpending: Record<string, number>;
  notifications: AppNotification[];
  removeNotification: (id: string) => void;
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  updateTransaction: (transaction: Transaction) => void;
  addRecurringTransaction: (recurringTransaction: Omit<RecurringTransaction, 'id'>) => void;
  updateRecurringTransaction: (recurringTransaction: RecurringTransaction) => void;
  deleteRecurringTransaction: (id: string) => void;
  addAccount: (name: string) => Account | undefined;
  updateAccount: (id: string, newName: string) => void;
  deleteAccount: (id: string) => void;
  addCategory: (name: string, type: TransactionType) => void;
  updateCategory: (oldName: string, newName: string, type: TransactionType) => void;
  deleteCategory: (name: string, type: TransactionType) => void;
  pin: string;
  updatePin: (newPin: string) => void;
}

const MainLayout: React.FC<MainLayoutProps> = (props) => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isTransactionFormOpen, setIsTransactionFormOpen] = useState(false);
    const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

    const handleAddTransactionClick = () => {
      setEditingTransaction(null);
      setIsTransactionFormOpen(true);
    };

    const handleEditTransactionClick = (transaction: Transaction) => {
      setEditingTransaction(transaction);
      setIsTransactionFormOpen(true);
    };

    const handleFormClose = () => {
      setIsTransactionFormOpen(false);
      setEditingTransaction(null);
    };

    const renderView = () => {
        switch (props.view) {
            case View.TRANSACTIONS:
                return <TransactionsScreen transactions={props.transactions} onEditTransactionClick={handleEditTransactionClick} />;
            case View.ACCOUNTS:
                return <AccountsScreen 
                            accounts={props.accounts} 
                            balances={props.balances.accountBalances}
                            updateAccount={props.updateAccount}
                            deleteAccount={props.deleteAccount}
                            addAccount={props.addAccount}
                        />;
            case View.CATEGORIES:
                return <CategoriesScreen 
                            expenseCategories={props.expenseCategories}
                            incomeCategories={props.incomeCategories}
                            updateCategory={props.updateCategory}
                            deleteCategory={props.deleteCategory}
                            addCategory={props.addCategory}
                        />;
            case View.BUDGETS:
                return <BudgetsScreen 
                            expenseCategories={props.expenseCategories}
                            budgets={props.budgets}
                            setBudget={props.setBudget}
                            monthlySpending={props.monthlySpending}
                        />;
            case View.RECURRING:
                return <RecurringScreen
                            recurringTransactions={props.recurringTransactions}
                            addRecurringTransaction={props.addRecurringTransaction}
                            updateRecurringTransaction={props.updateRecurringTransaction}
                            deleteRecurringTransaction={props.deleteRecurringTransaction}
                            accounts={props.accounts}
                            expenseCategories={props.expenseCategories}
                            incomeCategories={props.incomeCategories}
                            addAccount={props.addAccount}
                            addCategory={props.addCategory}
                       />;
            case View.SETTINGS:
                return <SettingsScreen pin={props.pin} updatePin={props.updatePin} />;
            case View.DASHBOARD:
            default:
                return <Dashboard 
                          transactions={props.transactions}
                          accounts={props.accounts}
                          expenseCategories={props.expenseCategories}
                          incomeCategories={props.incomeCategories}
                          balances={props.balances}
                          budgets={props.budgets}
                          monthlySpending={props.monthlySpending}
                          onAddTransactionClick={handleAddTransactionClick}
                          onEditTransactionClick={handleEditTransactionClick}
                          addAccount={props.addAccount}
                          addCategory={props.addCategory}
                       />;
        }
    }

    return (
        <div className="flex h-screen bg-primary-950">
            <Sidebar 
                user={props.user} 
                view={props.view} 
                setView={props.setView}
                onLock={props.onLock}
                isOpen={isSidebarOpen}
                setIsOpen={setIsSidebarOpen}
            />
            <div className="flex-1 flex flex-col overflow-hidden relative">
                <Header onLock={props.onLock} user={props.user} onMenuClick={() => setIsSidebarOpen(true)} />
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-primary-950">
                    {renderView()}
                </main>
                <NotificationContainer 
                    notifications={props.notifications}
                    removeNotification={props.removeNotification}
                />
                {isTransactionFormOpen && (
                  <TransactionForm
                    onClose={handleFormClose}
                    addTransaction={props.addTransaction}
                    updateTransaction={props.updateTransaction}
                    transactionToEdit={editingTransaction}
                    accounts={props.accounts}
                    expenseCategories={props.expenseCategories}
                    incomeCategories={props.incomeCategories}
                    addAccount={props.addAccount}
                    addCategory={props.addCategory}
                  />
                )}
            </div>
        </div>
    );
};

export default MainLayout;