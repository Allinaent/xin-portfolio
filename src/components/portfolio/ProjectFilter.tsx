'use client';

import { motion } from 'framer-motion';
import { ProjectCategory } from '@/types';
import { filterCategories } from '@/data/projects';

interface ProjectFilterProps {
  activeFilter: ProjectCategory;
  onFilterChange: (filter: ProjectCategory) => void;
  counts: Record<ProjectCategory, number>;
}

export function ProjectFilter({ activeFilter, onFilterChange, counts }: ProjectFilterProps) {
  return (
    <div className="flex flex-wrap justify-center gap-2 mb-8">
      {filterCategories.map((category) => (
        <motion.button
          key={category.id}
          onClick={() => onFilterChange(category.id)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
            activeFilter === category.id
              ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25'
              : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
          }`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {category.label}
          <span className="ml-1.5 opacity-60">({counts[category.id]})</span>
        </motion.button>
      ))}
    </div>
  );
}
