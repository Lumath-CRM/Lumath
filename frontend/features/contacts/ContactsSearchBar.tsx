import React, { useState, type ChangeEvent} from 'react';
import { Search, X } from 'lucide-react';

interface ContactsSearchBarProps {
  onSearch: (query: string) => void;
}

export const ContactsSearchBar: React.FC<ContactsSearchBarProps> = ({ onSearch }) => {
  const [query, setQuery] = useState<string>('');

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    console.log(value)
    setQuery(value);
    onSearch(value);
  };

  const clearSearch = () => {
    setQuery('');
    onSearch('');
  };

  return (
    <div className="relative w-full max-w-xl mx-auto group">

      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 group-focus-within:text-warm-accent transition-colors">
        <Search size={18} />
      </div>

      <input
        type="text"
        value={query}
        onChange={handleChange}
        placeholder="Search contacts..."
        className="w-full pl-12 pr-10 py-3 bg-gray-50 dark:bg-warm-surface 
                   text-black dark:text-warm-text 
                   border border-stone-100 dark:border-white/5 rounded-2xl
                   placeholder:text-stone-400 focus:outline-none 
                   focus:ring-2 focus:ring-warm-accent/30 
                   focus:border-warm-accent transition-all"
      />

      {query && (
        <button
          onClick={clearSearch}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 hover:text-black dark:hover:text-white transition-colors"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
};