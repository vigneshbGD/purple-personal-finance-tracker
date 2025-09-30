import React, { useState } from 'react';
import { Account } from '../types';
import { formatCurrency } from '../utils/formatters';
import Icon from './common/Icon';
import Modal from './common/Modal';
import ConfirmationModal from './common/ConfirmationModal';

interface AccountFormProps {
    onSave: (name: string) => void;
    onClose: () => void;
    account?: Account | null;
}

const AccountForm: React.FC<AccountFormProps> = ({ onSave, onClose, account }) => {
    const [name, setName] = useState(account?.name || '');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (name.trim()) {
            onSave(name.trim());
        }
    };

    return (
        <Modal title={account ? "Edit Account" : "Add Account"} onClose={onClose}>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="account-name" className="block text-sm font-medium text-primary-200 mb-1">Account Name</label>
                    <input
                        id="account-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-primary-800 border border-primary-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                        required
                        autoFocus
                    />
                </div>
                <div className="pt-2 flex justify-end gap-3">
                    <button type="button" onClick={onClose} className="px-4 py-2 rounded-lg bg-primary-700 hover:bg-primary-600 text-white font-semibold">Cancel</button>
                    <button type="submit" className="px-4 py-2 rounded-lg bg-primary-600 hover:bg-primary-500 text-white font-semibold">Save</button>
                </div>
            </form>
        </Modal>
    );
};


interface AccountsScreenProps {
  accounts: Account[];
  balances: Record<string, number>;
  addAccount: (name: string) => void;
  updateAccount: (id: string, newName: string) => void;
  deleteAccount: (id: string) => void;
}

const AccountsScreen: React.FC<AccountsScreenProps> = (props) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingAccount, setEditingAccount] = useState<Account | null>(null);
    const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
    const [accountToDelete, setAccountToDelete] = useState<Account | null>(null);

    const handleAdd = () => {
        setEditingAccount(null);
        setIsModalOpen(true);
    };
    
    const handleEdit = (account: Account) => {
        setEditingAccount(account);
        setIsModalOpen(true);
    };
    
    const handleSave = (name: string) => {
        if (editingAccount) {
            props.updateAccount(editingAccount.id, name);
        } else {
            props.addAccount(name);
        }
        setIsModalOpen(false);
        setEditingAccount(null);
    };
    
    const handleDelete = (account: Account) => {
        setAccountToDelete(account);
        setIsConfirmModalOpen(true);
    };
    
    const handleConfirmDelete = () => {
        if (accountToDelete) {
            props.deleteAccount(accountToDelete.id);
        }
    };
    
    const handleCloseConfirm = () => {
        setIsConfirmModalOpen(false);
        setAccountToDelete(null);
    }

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-white">Manage Accounts</h1>
        <button onClick={handleAdd} className="flex items-center gap-2 bg-primary-600 hover:bg-primary-500 text-white font-bold py-2 px-4 rounded-lg transition-colors">
            <Icon name="plus" className="w-5 h-5" />
            <span>Add Account</span>
        </button>
      </div>
      <div className="bg-primary-900/80 rounded-xl p-4 md:p-6 shadow-lg border border-primary-800">
        <div className="space-y-3">
            {props.accounts.length > 0 ? props.accounts.map(account => (
                <div key={account.id} className="flex items-center justify-between bg-primary-900 p-3 rounded-lg hover:bg-primary-800/50 transition-colors">
                    <div>
                        <p className="font-semibold text-white">{account.name}</p>
                        <p className="text-lg font-bold text-primary-200">{formatCurrency(props.balances[account.name] || 0)}</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <button onClick={() => handleEdit(account)} className="p-2 rounded-full hover:bg-primary-800 text-primary-300 hover:text-white" aria-label={`Edit ${account.name}`}>
                            <Icon name="edit" className="w-5 h-5"/>
                        </button>
                         <button onClick={() => handleDelete(account)} className="p-2 rounded-full hover:bg-primary-800 text-red-400 hover:text-red-300" aria-label={`Delete ${account.name}`}>
                            <Icon name="trash" className="w-5 h-5"/>
                        </button>
                    </div>
                </div>
            )) : (
              <p className="text-center text-primary-400 py-8">No accounts found. Add one to get started!</p>
            )}
        </div>
      </div>
      {isModalOpen && <AccountForm onClose={() => setIsModalOpen(false)} onSave={handleSave} account={editingAccount} />}
      {isConfirmModalOpen && accountToDelete && (
        <ConfirmationModal 
          title="Delete Account"
          message={`Are you sure you want to delete the account "${accountToDelete.name}"? This action cannot be undone.`}
          onConfirm={handleConfirmDelete}
          onClose={handleCloseConfirm}
        />
      )}
    </div>
  );
};

export default AccountsScreen;
