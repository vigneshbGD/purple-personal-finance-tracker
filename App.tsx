import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { AppState, Transaction, Account, TransactionType, User, View, Budget, AppNotification, RecurringTransaction, Frequency } from './types';
import { DEFAULT_ACCOUNTS, DEFAULT_EXPENSE_CATEGORIES, DEFAULT_INCOME_CATEGORIES } from './constants';
import SignUpScreen from './components/SignUpScreen';
import RegistrationScreen from './components/RegistrationScreen';
import LockScreen from './components/LockScreen';
import MainLayout from './components/MainLayout';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.SIGN_UP);
  const [view, setView] = useState<View>(View.DASHBOARD);
  const [user, setUser] = useState<User | null>(null);
  const [pin, setPin] = useState<string | null>(null);
  
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [recurringTransactions, setRecurringTransactions] = useState<RecurringTransaction[]>([]);
  const [accounts, setAccounts] = useState<Account[]>(DEFAULT_ACCOUNTS);
  const [expenseCategories, setExpenseCategories] = useState<string[]>(DEFAULT_EXPENSE_CATEGORIES);
  const [incomeCategories, setIncomeCategories] = useState<string[]>(DEFAULT_INCOME_CATEGORIES);
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [triggeredNotifications, setTriggeredNotifications] = useState<Record<string, 'warned' | 'exceeded'>>({});
  const [currentMonthYear, setCurrentMonthYear] = useState(new Date().toISOString().slice(0, 7)); // e.g. "2023-10"

  // Reset triggered notifications if the month changes
  useEffect(() => {
    const newMonthYear = new Date().toISOString().slice(0, 7);
    if (currentMonthYear !== newMonthYear) {
      setCurrentMonthYear(newMonthYear);
      setTriggeredNotifications({});
    }
  }, [transactions, currentMonthYear]);


  const handleRegister = (newUser: User) => {
    setUser(newUser);
    setAppState(AppState.PIN_SETUP);
  };

  const handlePinSetup = (newPin: string) => {
    setPin(newPin);
    setAppState(AppState.LOCKED);
  };

  const handlePinUpdate = (newPin: string) => {
    setPin(newPin);
    addNotification('Your PIN has been updated successfully.', 'warning');
  };

  const handleUnlock = () => {
    setAppState(AppState.UNLOCKED);
  };

  const handleLock = () => {
    setAppState(AppState.LOCKED);
  };

  // --- Notifications Management ---
  const addNotification = useCallback((message: string, type: AppNotification['type']) => {
    const id = `notif-${Date.now()}`;
    setNotifications(prev => [...prev, { id, message, type }]);
  }, []);

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  // --- Recurring Transactions Logic ---
  const generateTransactionsFromRecurring = useCallback(() => {
    let newTransactions: Omit<Transaction, 'id'>[] = [];
    const today = new Date();
    today.setHours(23, 59, 59, 999); // Consider end of today

    const updatedRecurringTransactions = recurringTransactions.map(rt => {
      let nextDueDate = new Date(rt.nextDueDate);
      const updatedRt = { ...rt };

      while (nextDueDate <= today) {
        newTransactions.push({
          type: rt.type,
          amount: rt.amount,
          category: rt.category,
          account: rt.account,
          description: `${rt.description} (Recurring)`,
          date: nextDueDate.toISOString(),
        });

        if (rt.frequency === Frequency.MONTHLY) {
          nextDueDate.setMonth(nextDueDate.getMonth() + 1);
        } else if (rt.frequency === Frequency.YEARLY) {
          nextDueDate.setFullYear(nextDueDate.getFullYear() + 1);
        }
        updatedRt.nextDueDate = nextDueDate.toISOString();
      }
      return updatedRt;
    });

    if (newTransactions.length > 0) {
      const fullNewTransactions = newTransactions.map((t, index) => ({
        ...t,
        id: `txn-${Date.now()}-${index}`,
      }));

      setTransactions(prev => [...fullNewTransactions, ...prev].sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
      setRecurringTransactions(updatedRecurringTransactions);
      addNotification(`${newTransactions.length} recurring transaction(s) were automatically added.`, 'warning');
    }
  }, [recurringTransactions, addNotification]);

  useEffect(() => {
    if (appState === AppState.UNLOCKED) {
      generateTransactionsFromRecurring();
    }
  }, [appState, generateTransactionsFromRecurring]);


  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: `txn-${Date.now()}-${Math.random()}`,
    };
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const updateTransaction = (updatedTransaction: Transaction) => {
    setTransactions(prev => prev.map(t => t.id === updatedTransaction.id ? updatedTransaction : t));
  };

  // --- Recurring Transactions Management ---
  const addRecurringTransaction = (recurringTransaction: Omit<RecurringTransaction, 'id'>) => {
    const newRecurringTransaction: RecurringTransaction = {
      ...recurringTransaction,
      id: `rec-${Date.now()}-${Math.random()}`,
    };
    setRecurringTransactions(prev => [...prev, newRecurringTransaction]);
  };

  const updateRecurringTransaction = (updatedRecurringTransaction: RecurringTransaction) => {
    setRecurringTransactions(prev => prev.map(rt => rt.id === updatedRecurringTransaction.id ? updatedRecurringTransaction : rt));
  };

  const deleteRecurringTransaction = (id: string) => {
    setRecurringTransactions(prev => prev.filter(rt => rt.id !== id));
  };


  // --- Accounts Management ---
  const addAccount = (name: string): Account | undefined => {
    if (name && !accounts.find(a => a.name.toLowerCase() === name.toLowerCase())) {
      const newAccount: Account = { id: `acc-${Date.now()}`, name };
      setAccounts(prev => [...prev, newAccount]);
      return newAccount;
    }
    return accounts.find(a => a.name.toLowerCase() === name.toLowerCase());
  };
  
  const updateAccount = (id: string, newName: string) => {
    if (accounts.some(a => a.name.toLowerCase() === newName.toLowerCase() && a.id !== id)) {
      alert('An account with this name already exists.');
      return;
    }
    const oldName = accounts.find(a => a.id === id)?.name;
    setTransactions(prev => prev.map(t => t.account === oldName ? {...t, account: newName} : t));
    setRecurringTransactions(prev => prev.map(rt => rt.account === oldName ? {...rt, account: newName} : rt));
    setAccounts(prev => prev.map(a => a.id === id ? { ...a, name: newName } : a));
  };
  
  const deleteAccount = (id: string) => {
    const accountToDelete = accounts.find(a => a.id === id);
    if (transactions.some(t => t.account === accountToDelete?.name) || recurringTransactions.some(rt => rt.account === accountToDelete?.name)) {
      alert('Cannot delete an account with existing transactions (including recurring). Please re-assign them first.');
      return;
    }
    setAccounts(prev => prev.filter(a => a.id !== id));
  };

  // --- Categories Management ---
  const addCategory = (name: string, type: TransactionType) => {
    if (type === TransactionType.EXPENSE) {
      if (name && !expenseCategories.includes(name)) {
        setExpenseCategories(prev => [...prev, name]);
      }
    } else {
      if (name && !incomeCategories.includes(name)) {
        setIncomeCategories(prev => [...prev, name]);
      }
    }
  };

  const updateCategory = (oldName: string, newName: string, type: TransactionType) => {
    const list = type === TransactionType.EXPENSE ? expenseCategories : incomeCategories;
    const setter = type === TransactionType.EXPENSE ? setExpenseCategories : setIncomeCategories;
    if (list.some(c => c.toLowerCase() === newName.toLowerCase() && c.toLowerCase() !== oldName.toLowerCase())) {
        alert('A category with this name already exists.');
        return;
    }
    setTransactions(prev => prev.map(t => t.category === oldName ? {...t, category: newName} : t));
    setRecurringTransactions(prev => prev.map(rt => rt.category === oldName ? {...rt, category: newName} : rt));
    setter(prev => prev.map(c => c === oldName ? newName : c));
  };

  const deleteCategory = (name: string, type: TransactionType) => {
    const setter = type === TransactionType.EXPENSE ? setExpenseCategories : setIncomeCategories;
     if (transactions.some(t => t.category === name) || recurringTransactions.some(rt => rt.category === name)) {
      alert('Cannot delete a category with existing transactions (including recurring). Please re-assign them first.');
      return;
    }
    setBudgets(prev => prev.filter(b => b.category !== name)); // Also remove budget
    setter(prev => prev.filter(c => c !== name));
  };

  // --- Budgets Management ---
  const setBudget = (category: string, amount: number) => {
    setBudgets(prev => {
      const existing = prev.find(b => b.category === category);
      if (existing) {
        if (amount > 0) {
          return prev.map(b => b.category === category ? { ...b, amount } : b);
        } else {
          return prev.filter(b => b.category !== category); // Remove if amount is 0 or less
        }
      } else if (amount > 0) {
        return [...prev, { category, amount }];
      }
      return prev;
    });
  };

  // --- Memoized Calculations ---
  const balances = useMemo(() => {
    const accountBalances = accounts.reduce((acc, account) => {
      acc[account.name] = 0;
      return acc;
    }, {} as Record<string, number>);

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(t => {
      if (t.type === TransactionType.INCOME) {
        accountBalances[t.account] += t.amount;
        totalIncome += t.amount;
      } else {
        accountBalances[t.account] -= t.amount;
        totalExpense += t.amount;
      }
    });

    const totalBalance = totalIncome - totalExpense;

    return { accountBalances, totalIncome, totalExpense, totalBalance };
  }, [transactions, accounts]);

  const monthlySpending = useMemo(() => {
    const spending: Record<string, number> = {};
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    transactions
      .filter(t => t.type === TransactionType.EXPENSE)
      .forEach(t => {
        const tDate = new Date(t.date);
        if (tDate.getMonth() === currentMonth && tDate.getFullYear() === currentYear) {
          spending[t.category] = (spending[t.category] || 0) + t.amount;
        }
      });
    return spending;
  }, [transactions]);

  // --- Budget Notification Logic ---
  useEffect(() => {
    budgets.forEach(budget => {
      const spent = monthlySpending[budget.category] || 0;
      const percent = (spent / budget.amount) * 100;
      const key = `${budget.category}-${currentMonthYear}`;

      if (percent >= 100 && triggeredNotifications[key] !== 'exceeded') {
        addNotification(`You've exceeded your budget for ${budget.category}!`, 'error');
        setTriggeredNotifications(prev => ({...prev, [key]: 'exceeded'}));
      } else if (percent >= 90 && percent < 100 && triggeredNotifications[key] !== 'warned' && triggeredNotifications[key] !== 'exceeded') {
        addNotification(`You've used over 90% of your budget for ${budget.category}.`, 'warning');
        setTriggeredNotifications(prev => ({...prev, [key]: 'warned'}));
      }
    });
  }, [monthlySpending, budgets, addNotification, currentMonthYear, triggeredNotifications]);


  const renderContent = () => {
    switch (appState) {
      case AppState.SIGN_UP:
        return <SignUpScreen onRegister={handleRegister} />;
      case AppState.PIN_SETUP:
        return <RegistrationScreen user={user!} onSetPin={handlePinSetup} />;
      case AppState.LOCKED:
        return <LockScreen correctPin={pin!} onUnlock={handleUnlock} user={user} />;
      case AppState.UNLOCKED:
        return (
           <MainLayout
            user={user!}
            onLock={handleLock}
            view={view}
            setView={setView}
            transactions={transactions}
            recurringTransactions={recurringTransactions}
            accounts={accounts}
            expenseCategories={expenseCategories}
            incomeCategories={incomeCategories}
            balances={balances}
            budgets={budgets}
            setBudget={setBudget}
            monthlySpending={monthlySpending}
            notifications={notifications}
            removeNotification={removeNotification}
            addTransaction={addTransaction}
            updateTransaction={updateTransaction}
            addRecurringTransaction={addRecurringTransaction}
            updateRecurringTransaction={updateRecurringTransaction}
            deleteRecurringTransaction={deleteRecurringTransaction}
            addAccount={addAccount}
            updateAccount={updateAccount}
            deleteAccount={deleteAccount}
            addCategory={addCategory}
            updateCategory={updateCategory}
            deleteCategory={deleteCategory}
            pin={pin!}
            updatePin={handlePinUpdate}
          />
        );
      default:
        return <SignUpScreen onRegister={handleRegister} />;
    }
  };

  return (
    <div className="min-h-screen bg-primary-950 font-sans">
      {renderContent()}
    </div>
  );
};

export default App;