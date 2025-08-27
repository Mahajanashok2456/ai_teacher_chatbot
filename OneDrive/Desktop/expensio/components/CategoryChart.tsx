
import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { Expense, CATEGORIES } from '../types';

interface CategoryChartProps {
  expenses: Expense[];
}

const COLORS: { [key: string]: string } = {
    'Food': '#34D399', // Emerald 400
    'Transport': '#60A5FA', // Blue 400
    'Shopping': '#A78BFA', // Purple 400
    'Utilities': '#FBBF24', // Yellow 400
    'Entertainment': '#F87171', // Red 400
    'Other': '#9CA3AF', // Gray 400
};

const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-700 p-2 border border-slate-600 rounded-md shadow-lg">
          <p className="label text-white">{`${payload[0].name} : $${payload[0].value.toFixed(2)}`}</p>
        </div>
      );
    }
  
    return null;
  };

const CategoryChart: React.FC<CategoryChartProps> = ({ expenses }) => {
  const chartData = useMemo(() => {
    const categoryTotals: { [key: string]: number } = {};
    
    expenses.forEach(expense => {
      if (categoryTotals[expense.category]) {
        categoryTotals[expense.category] += expense.amount;
      } else {
        categoryTotals[expense.category] = expense.amount;
      }
    });

    return CATEGORIES
        .map(category => ({
            name: category,
            value: categoryTotals[category] || 0,
        }))
        .filter(item => item.value > 0);
  }, [expenses]);
  
  if (chartData.length === 0) {
    return <div className="flex items-center justify-center h-full text-gray-500">No data to display in chart.</div>;
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={chartData}
          cx="50%"
          cy="50%"
          labelLine={false}
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
          stroke="none"
        >
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[entry.name]} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
      </PieChart>
    </ResponsiveContainer>
  );
};

export default CategoryChart;
