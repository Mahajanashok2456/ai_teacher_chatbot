
import React from 'react';
import { Category } from '../types';

const FoodIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"></path><path d="M17 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"></path><path d="M7 11v10"></path><path d="M11 11v10"></path></svg>
);
const TransportIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-1.1-.9-2-2-2H3c-1.1 0-2 .9-2 2v3c0 .6.4 1 1 1h2"></path><path d="M19 17H5v-5a7 7 0 0 1 14 0v5z"></path><circle cx="6.5" cy="17.5" r="2.5"></circle><circle cx="17.5" cy="17.5" r="2.5"></circle></svg>
);
const ShoppingIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
);
const UtilitiesIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2.69l.34.34a10 10 0 0 1 5.32 8.5V18a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-6.47a10 10 0 0 1 5.32-8.5L12 2.69z"></path></svg>
);
const EntertainmentIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="23 7 16 12 23 17 23 7"></polygon><rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect></svg>
);
const OtherIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
);


interface CategoryIconProps {
  category: Category;
  className?: string;
}

const CategoryIcon: React.FC<CategoryIconProps> = ({ category, className = '' }) => {
  const iconMap: Record<Category, { icon: React.ReactNode; color: string }> = {
    Food: { icon: <FoodIcon />, color: 'bg-emerald-500/20 text-emerald-400' },
    Transport: { icon: <TransportIcon />, color: 'bg-blue-500/20 text-blue-400' },
    Shopping: { icon: <ShoppingIcon />, color: 'bg-purple-500/20 text-purple-400' },
    Utilities: { icon: <UtilitiesIcon />, color: 'bg-yellow-500/20 text-yellow-400' },
    Entertainment: { icon: <EntertainmentIcon />, color: 'bg-red-500/20 text-red-400' },
    Other: { icon: <OtherIcon />, color: 'bg-gray-500/20 text-gray-400' },
  };

  const { icon, color } = iconMap[category] || iconMap.Other;

  return (
    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${color} ${className}`}>
      {icon}
    </div>
  );
};

export default CategoryIcon;
