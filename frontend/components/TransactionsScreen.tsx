import React, { useState, useMemo } from 'react';
import { Transaction, TransactionType } from '../types';
import TransactionList from './TransactionList';
import Icon from './common/Icon';
import { formatCurrency } from '../utils/formatters';

interface TransactionsScreenProps {
  transactions: Transaction[];
  onEditTransactionClick: (transaction: Transaction) => void;
}

const TransactionsScreen: React.FC<TransactionsScreenProps> = ({ transactions, onEditTransactionClick }) => {
  const [startDate, setStartDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() - 30);
    return d.toISOString().split('T')[0];
  });
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOption, setSortOption] = useState('date-desc');

  const processedTransactions = useMemo(() => {
    const start = new Date(startDate);
    start.setHours(0, 0, 0, 0);
    const end = new Date(endDate);
    end.setHours(23, 59, 59, 999);
    
    const term = searchTerm.toLowerCase();

    const filtered = transactions.filter(t => {
      const tDate = new Date(t.date);
      const inDateRange = tDate >= start && tDate <= end;
      if (!inDateRange) return false;

      const matchesSearch = term ? 
        t.description.toLowerCase().includes(term) || t.category.toLowerCase().includes(term)
        : true;
      
      return matchesSearch;
    });

    return filtered.sort((a, b) => {
      switch (sortOption) {
        case 'date-asc':
          return new Date(a.date).getTime() - new Date(b.date).getTime();
        case 'amount-desc':
          return b.amount - a.amount;
        case 'amount-asc':
          return a.amount - b.amount;
        case 'date-desc':
        default:
          return new Date(b.date).getTime() - new Date(a.date).getTime();
      }
    });
  }, [transactions, startDate, endDate, searchTerm, sortOption]);

  const exportToPDF = () => {
    const doc = new (window as any).jspdf.jsPDF();
    const tableData = processedTransactions.map(t => [
        new Date(t.date).toLocaleDateString(),
        t.description || t.category,
        t.category,
        t.account,
        t.type === TransactionType.INCOME ? 'Income' : 'Expense',
        { content: formatCurrency(t.amount), styles: { halign: 'right', textColor: t.type === TransactionType.INCOME ? [34, 197, 94] : [239, 68, 68] } }
    ]);

    let totalIncome = 0;
    let totalExpense = 0;
    processedTransactions.forEach(t => {
        if (t.type === TransactionType.INCOME) totalIncome += t.amount;
        else totalExpense += t.amount;
    });
    const netFlow = totalIncome - totalExpense;

    doc.setFontSize(18);
    doc.text("Transaction Report", 14, 22);
    doc.setFontSize(11);
    doc.setTextColor(100);
    doc.text(`From: ${new Date(startDate).toLocaleDateString()} To: ${new Date(endDate).toLocaleDateString()}`, 14, 29);

    (doc as any).autoTable({
        head: [['Date', 'Description', 'Category', 'Account', 'Type', 'Amount']],
        body: tableData,
        startY: 35,
        headStyles: { fillColor: [76, 29, 149] }, // #4c1d95
        theme: 'grid',
    });
    
    const finalY = (doc as any).lastAutoTable.finalY;
    doc.setFontSize(12);
    doc.text("Summary", 14, finalY + 15);
    doc.setFontSize(10);
    doc.autoTable({
        body: [
            ['Total Income', { content: formatCurrency(totalIncome), styles: { halign: 'right' } }],
            ['Total Expense', { content: formatCurrency(totalExpense), styles: { halign: 'right' } }],
            ['Net Flow', { content: formatCurrency(netFlow), styles: { halign: 'right', fontStyle: 'bold' } }],
        ],
        startY: finalY + 18,
        theme: 'plain',
        tableWidth: 60,
    });
    
    doc.save(`transactions_${startDate}_to_${endDate}.pdf`);
  };

  const commonInputClasses = "w-full bg-primary-800 border border-primary-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500";

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <div className="flex flex-col md:flex-row justify-between md:items-center mb-6 gap-4">
        <h1 className="text-2xl font-bold text-white">All Transactions</h1>
        <div className="flex flex-col sm:flex-row items-center gap-2">
            <div className="flex items-center gap-2">
                <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className={commonInputClasses} />
                <span className="text-primary-400">to</span>
                <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} className={commonInputClasses} />
            </div>
            <button
              onClick={exportToPDF}
              disabled={processedTransactions.length === 0}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-500 text-white font-bold py-2 px-4 rounded-lg transition-colors disabled:bg-primary-800 disabled:cursor-not-allowed"
            >
              <Icon name="download" className="w-5 h-5" />
              <span>Export PDF</span>
            </button>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
        <div className="md:col-span-2 relative">
           <Icon name="search" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-primary-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Search by description or category..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full bg-primary-800 border border-primary-700 rounded-lg pl-10 pr-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
        <div className="flex items-center gap-2">
            <label htmlFor="sort-by" className="text-primary-300 text-sm flex-shrink-0">Sort by:</label>
            <select
              id="sort-by"
              value={sortOption}
              onChange={e => setSortOption(e.target.value)}
              className={commonInputClasses}
            >
              <option value="date-desc">Date (Newest)</option>
              <option value="date-asc">Date (Oldest)</option>
              <option value="amount-desc">Amount (Highest)</option>
              <option value="amount-asc">Amount (Lowest)</option>
            </select>
        </div>
      </div>

      <div className="bg-primary-900/80 rounded-xl p-4 md:p-6 shadow-lg border border-primary-800">
        <TransactionList transactions={processedTransactions} onEdit={onEditTransactionClick} />
      </div>
    </div>
  );
};

export default TransactionsScreen;