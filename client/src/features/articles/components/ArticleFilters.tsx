"use client";

import { Search } from "lucide-react";

interface ArticleFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  category: string;
  onCategoryChange: (value: string) => void;
  categories: string[];
}

const ArticleFilters = ({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  categories,
}: ArticleFiltersProps) => {
  return (
    <div className="mb-10 flex flex-col gap-5 md:flex-row">
      <div className="relative flex-1">
        <Search
          size={20}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="text"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="جستجوی مقاله..."
          className="w-full rounded-xl border border-gray-200 bg-white py-4 pr-12 pl-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      <select
        value={category}
        onChange={(event) => onCategoryChange(event.target.value)}
        className="rounded-xl border border-gray-200 bg-white px-5 py-4 text-sm text-gray-700 outline-none focus:border-blue-500"
      >
        <option value="all">تمام دسته‌بندی‌ها</option>

        {categories.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
  );
};

export default ArticleFilters;
