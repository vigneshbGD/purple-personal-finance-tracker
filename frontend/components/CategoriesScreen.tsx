import React, { useState } from 'react';
import { TransactionType } from '../types';
import Icon from './common/Icon';
import Modal from './common/Modal';
import ConfirmationModal from './common/ConfirmationModal';

interface CategoryFormProps {
    onSave: (name: string) => void;
    onClose: () => void;
    category?: string | null;
    type: TransactionType;
}

const CategoryForm: React.FC<CategoryFormProps> = ({ onSave, onClose, category, type }) => {
    const [name, setName] = useState(category || '');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (name.trim()) {
            onSave(name.trim());
        }
    };

    return (
        <Modal title={`${category ? "Edit" : "Add"} ${type === TransactionType.INCOME ? "Income" : "Expense"} Category`} onClose={onClose}>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="cat-name" className="block text-sm font-medium text-primary-200 mb-1">Category Name</label>
                    <input
                        id="cat-name"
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

interface CategoryListProps {
    title: string;
    categories: string[];
    type: TransactionType;
    onAdd: (type: TransactionType) => void;
    onEdit: (name: string, type: TransactionType) => void;
    onDelete: (name: string, type: TransactionType) => void;
}

const CategoryList: React.FC<CategoryListProps> = ({ title, categories, type, onAdd, onEdit, onDelete }) => (
    <div className="bg-primary-900/80 rounded-xl p-4 md:p-6 shadow-lg border border-primary-800">
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-white">{title}</h2>
            <button onClick={() => onAdd(type)} className="flex items-center gap-1 text-sm bg-primary-700 hover:bg-primary-600 text-white font-semibold py-1 px-3 rounded-lg transition-colors">
                <Icon name="plus" className="w-4 h-4" />
                <span>Add</span>
            </button>
        </div>
        <div className="space-y-2">
            {categories.map(category => (
                <div key={category} className="flex items-center justify-between bg-primary-900 p-3 rounded-lg hover:bg-primary-800/50 transition-colors">
                    <p className="font-medium text-primary-200">{category}</p>
                    <div className="flex items-center gap-1">
                        <button onClick={() => onEdit(category, type)} className="p-2 rounded-full hover:bg-primary-800 text-primary-300 hover:text-white" aria-label={`Edit ${category}`}>
                            <Icon name="edit" className="w-5 h-5"/>
                        </button>
                        <button onClick={() => onDelete(category, type)} className="p-2 rounded-full hover:bg-primary-800 text-red-400 hover:text-red-300" aria-label={`Delete ${category}`}>
                            <Icon name="trash" className="w-5 h-5"/>
                        </button>
                    </div>
                </div>
            ))}
        </div>
    </div>
);


interface CategoriesScreenProps {
  incomeCategories: string[];
  expenseCategories: string[];
  addCategory: (name: string, type: TransactionType) => void;
  updateCategory: (oldName: string, newName: string, type: TransactionType) => void;
  deleteCategory: (name: string, type: TransactionType) => void;
}

const CategoriesScreen: React.FC<CategoriesScreenProps> = (props) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCategory, setEditingCategory] = useState<{name: string, type: TransactionType} | null>(null);
    const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
    const [categoryToDelete, setCategoryToDelete] = useState<{name: string, type: TransactionType} | null>(null);

    const handleAdd = (type: TransactionType) => {
        setEditingCategory({name: '', type});
        setIsModalOpen(true);
    };
    
    const handleEdit = (name: string, type: TransactionType) => {
        setEditingCategory({name, type});
        setIsModalOpen(true);
    };

    const handleSave = (newName: string) => {
        if (!editingCategory) return;

        if (editingCategory.name) { // Editing existing
            props.updateCategory(editingCategory.name, newName, editingCategory.type);
        } else { // Adding new
            props.addCategory(newName, editingCategory.type);
        }
        setIsModalOpen(false);
        setEditingCategory(null);
    };

    const handleDelete = (name: string, type: TransactionType) => {
        setCategoryToDelete({ name, type });
        setIsConfirmModalOpen(true);
    };

    const handleConfirmDelete = () => {
        if (categoryToDelete) {
            props.deleteCategory(categoryToDelete.name, categoryToDelete.type);
        }
    };

    const handleCloseConfirm = () => {
        setIsConfirmModalOpen(false);
        setCategoryToDelete(null);
    }

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <h1 className="text-2xl font-bold text-white mb-6">Manage Categories</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <CategoryList 
            title="Expense Categories"
            categories={props.expenseCategories}
            type={TransactionType.EXPENSE}
            onAdd={handleAdd}
            onEdit={handleEdit}
            onDelete={handleDelete}
        />
        <CategoryList 
            title="Income Categories"
            categories={props.incomeCategories}
            type={TransactionType.INCOME}
            onAdd={handleAdd}
            onEdit={handleEdit}
            onDelete={handleDelete}
        />
      </div>
       {isModalOpen && editingCategory && (
        <CategoryForm 
            onClose={() => setIsModalOpen(false)} 
            onSave={handleSave} 
            category={editingCategory.name}
            type={editingCategory.type}
        />
      )}
      {isConfirmModalOpen && categoryToDelete && (
        <ConfirmationModal 
            title="Delete Category"
            message={`Are you sure you want to delete the category "${categoryToDelete.name}"? This also removes any budget set for it. This action cannot be undone.`}
            onConfirm={handleConfirmDelete}
            onClose={handleCloseConfirm}
        />
      )}
    </div>
  );
};

export default CategoriesScreen;
