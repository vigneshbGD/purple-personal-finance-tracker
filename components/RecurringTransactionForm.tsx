import React, { useState, useEffect } from 'react';
import { RecurringTransaction, TransactionType, Account, Frequency } from '../types';
import Modal from './common/Modal';

interface RecurringTransactionFormProps {
  onClose: () => void;
  addRecurringTransaction: (transaction: Omit<RecurringTransaction, 'id'>) => void;
  updateRecurringTransaction?: (transaction: RecurringTransaction) => void;
  transactionToEdit?: RecurringTransaction | null;
  accounts: Account[];
  expenseCategories: string[];
  incomeCategories: string[];
  addAccount: (name: string) => Account | undefined;
  addCategory: (name: string, type: TransactionType) => void;
}

const RecurringTransactionForm: React.FC<RecurringTransactionFormProps> = (props) => {
  const isEditing = !!props.transactionToEdit;

  const [type, setType] = useState<TransactionType>(TransactionType.EXPENSE);
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [newCategory, setNewCategory] = useState('');
  const [account, setAccount] = useState(props.accounts[0]?.name || '');
  const [newAccount, setNewAccount] = useState('');
  const [frequency, setFrequency] = useState<Frequency>(Frequency.MONTHLY);
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  
  useEffect(() => {
    if (props.transactionToEdit) {
        setType(props.transactionToEdit.type);
        setAmount(String(props.transactionToEdit.amount));
        setDescription(props.transactionToEdit.description);
        setCategory(props.transactionToEdit.category);
        setAccount(props.transactionToEdit.account);
        setFrequency(props.transactionToEdit.frequency);
        setStartDate(new Date(props.transactionToEdit.startDate).toISOString().split('T')[0]);
    }
}, [props.transactionToEdit]);


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || parseFloat(amount) <= 0) {
      alert('Please enter a valid amount.');
      return;
    }

    const finalAccount = newAccount || account;
    if (!finalAccount) {
        alert('Please select or add an account.');
        return;
    }
    if (newAccount) {
        props.addAccount(newAccount);
    }

    const finalCategory = newCategory || category;
    if (!finalCategory) {
        alert('Please select or add a category.');
        return;
    }
    if (newCategory) {
        props.addCategory(newCategory, type);
    }
    
    const transactionData = {
        type,
        amount: parseFloat(amount),
        category: finalCategory,
        account: finalAccount,
        description,
        frequency,
        startDate: new Date(startDate).toISOString(),
        // On creation or edit, nextDueDate is set to startDate.
        // The main app logic will handle generating past transactions if needed.
        nextDueDate: new Date(startDate).toISOString(),
      };
  
      if (isEditing && props.updateRecurringTransaction && props.transactionToEdit) {
        props.updateRecurringTransaction({
          ...transactionData,
          id: props.transactionToEdit.id,
          // When editing, preserve the original nextDueDate if it's in the future,
          // unless the start date is moved past it.
          nextDueDate: new Date(props.transactionToEdit.nextDueDate) > new Date() && new Date(startDate) < new Date(props.transactionToEdit.nextDueDate)
            ? props.transactionToEdit.nextDueDate
            : new Date(startDate).toISOString(),
        });
      } else {
        props.addRecurringTransaction(transactionData);
      }
  
    props.onClose();
  };

  const categories = type === TransactionType.EXPENSE ? props.expenseCategories : props.incomeCategories;
  
  const commonInputClasses = "w-full bg-primary-800 border border-primary-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500";

  return (
    <Modal title={isEditing ? "Edit Recurring Entry" : "Add Recurring Entry"} onClose={props.onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-2 bg-primary-800 p-1 rounded-lg">
          <button type="button" onClick={() => setType(TransactionType.EXPENSE)} className={`px-4 py-2 text-sm font-semibold rounded-md ${type === TransactionType.EXPENSE ? 'bg-red-500 text-white' : 'text-primary-300'}`}>Expense</button>
          <button type="button" onClick={() => setType(TransactionType.INCOME)} className={`px-4 py-2 text-sm font-semibold rounded-md ${type === TransactionType.INCOME ? 'bg-green-500 text-white' : 'text-primary-300'}`}>Income</button>
        </div>

        <div>
          <label htmlFor="amount" className="block text-sm font-medium text-primary-200 mb-1">Amount</label>
          <input type="number" id="amount" value={amount} onChange={(e) => setAmount(e.target.value)} className={commonInputClasses} placeholder="0.00" required />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-primary-200 mb-1">Description</label>
          <input type="text" id="description" value={description} onChange={(e) => setDescription(e.target.value)} className={commonInputClasses} placeholder="e.g., Netflix Subscription" required/>
        </div>

        <div>
          <label htmlFor="category" className="block text-sm font-medium text-primary-200 mb-1">Category</label>
          <select id="category" value={category} onChange={(e) => {setCategory(e.target.value); setNewCategory('');}} className={commonInputClasses}>
            <option value="">Select Category</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
            <option value="new">-- Add New Category --</option>
          </select>
          {category === 'new' && <input type="text" value={newCategory} onChange={(e) => setNewCategory(e.target.value)} className={`${commonInputClasses} mt-2`} placeholder="New category name" />}
        </div>
        
        <div>
          <label htmlFor="account" className="block text-sm font-medium text-primary-200 mb-1">Account</label>
          <select id="account" value={account} onChange={(e) => {setAccount(e.target.value); setNewAccount('');}} className={commonInputClasses}>
             <option value="">Select Account</option>
            {props.accounts.map(a => <option key={a.id} value={a.name}>{a.name}</option>)}
            <option value="new">-- Add New Account --</option>
          </select>
          {account === 'new' && <input type="text" value={newAccount} onChange={(e) => setNewAccount(e.target.value)} className={`${commonInputClasses} mt-2`} placeholder="New account name" />}
        </div>

        <div className="grid grid-cols-2 gap-4">
            <div>
                <label htmlFor="frequency" className="block text-sm font-medium text-primary-200 mb-1">Frequency</label>
                <select id="frequency" value={frequency} onChange={(e) => setFrequency(e.target.value as Frequency)} className={commonInputClasses}>
                    <option value={Frequency.MONTHLY}>Monthly</option>
                    <option value={Frequency.YEARLY}>Yearly</option>
                </select>
            </div>
            <div>
                <label htmlFor="start-date" className="block text-sm font-medium text-primary-200 mb-1">Start Date</label>
                <input type="date" id="start-date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className={commonInputClasses} required />
            </div>
        </div>
        
        <div className="pt-2 flex justify-end gap-3">
            <button type="button" onClick={props.onClose} className="px-4 py-2 rounded-lg bg-primary-700 hover:bg-primary-600 text-white font-semibold">Cancel</button>
            <button type="submit" className="px-4 py-2 rounded-lg bg-primary-600 hover:bg-primary-500 text-white font-semibold">{isEditing ? "Save Changes" : "Add Entry"}</button>
        </div>

      </form>
    </Modal>
  );
};

export default RecurringTransactionForm;
