
import React from 'react';
import { Expense } from '../types';
import CategoryIcon from './CategoryIcon';

interface ExpenseListProps {
  expenses: Expense[];
}

const ExpenseList: React.FC<ExpenseListProps> = ({ expenses }) => {
  if (expenses.length === 0) {
    return <p className="text-center text-gray-400">No expenses found. Add one to get started!</p>;
  }

  return (
    <ul className="space-y-3">
      {expenses.map((expense) => (
        <li
          key={expense.id}
          className="flex items-center justify-between bg-slate-700/50 p-3 rounded-lg border border-slate-600/50"
        >
          <div className="flex items-center gap-4">
            <CategoryIcon category={expense.category} />
            <div>
              <p className="font-semibold text-white">{expense.description}</p>
              <p className="text-sm text-gray-400">{expense.date}</p>
            </div>
          </div>
          <p className="font-bold text-lg text-white">${expense.amount.toFixed(2)}</p>
        </li>
      ))}
    </ul>
  );
};

export default ExpenseList;
