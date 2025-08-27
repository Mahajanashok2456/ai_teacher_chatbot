
import React, { useState, useMemo } from 'react';
import { Expense, NewExpense } from './types';
import Header from './components/Header';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import CategoryChart from './components/CategoryChart';
import Card from './components/Card';

const App: React.FC = () => {
  const [expenses, setExpenses] = useState<Expense[]>([
    { id: 'e1', description: 'Groceries', amount: 75.40, category: 'Food', date: '2023-10-26' },
    { id: 'e2', description: 'Gasoline', amount: 50.00, category: 'Transport', date: '2023-10-25' },
    { id: 'e3', description: 'Movie Tickets', amount: 30.00, category: 'Entertainment', date: '2023-10-24' },
    { id: 'e4', description: 'Electric Bill', amount: 120.15, category: 'Utilities', date: '2023-10-22' },
    { id: 'e5', description: 'New T-shirt', amount: 25.50, category: 'Shopping', date: '2023-10-21' },
  ]);

  const addExpenseHandler = (expenseData: NewExpense) => {
    const newExpense: Expense = {
      ...expenseData,
      id: `e${Math.random().toString()}`,
    };
    setExpenses((prevExpenses) => [newExpense, ...prevExpenses]);
  };

  const totalExpenses = useMemo(() => {
    return expenses.reduce((total, expense) => total + expense.amount, 0);
  }, [expenses]);

  return (
    <div className="min-h-screen bg-slate-900 text-gray-200 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 flex flex-col gap-8">
            <Card>
              <h2 className="text-xl font-bold text-cyan-400 mb-4">Add New Expense</h2>
              <ExpenseForm onAddExpense={addExpenseHandler} />
            </Card>
            <Card>
                <h2 className="text-xl font-bold text-purple-400 mb-2">Total Spending</h2>
                <p className="text-4xl font-bold text-white tracking-tight">${totalExpenses.toFixed(2)}</p>
            </Card>
          </div>
          <div className="lg:col-span-2 flex flex-col gap-8">
             <Card>
                <h2 className="text-xl font-bold text-cyan-400 mb-4">Spending by Category</h2>
                <div className="h-72 w-full">
                    <CategoryChart expenses={expenses} />
                </div>
            </Card>
            <Card>
              <h2 className="text-xl font-bold text-cyan-400 mb-4">Recent Expenses</h2>
              <ExpenseList expenses={expenses} />
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
