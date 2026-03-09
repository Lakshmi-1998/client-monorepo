'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export const SectionCard = ({
  title,
  icon: Icon,
  children,
  defaultOpen = true,
  count=0,
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      viewport={{ once: true }}
      className="group relative rounded-2xl bg-white border border-gray-200/70 
                 hover:border-brand/40 transition-all duration-300 
                 shadow-sm hover:shadow-md overflow-hidden"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between 
                   px-4 py-3 focus:outline-none"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-2.5">
          {Icon && (
            <div
              className="flex items-center justify-center 
                            w-8 h-8 rounded-lg 
                            bg-brand/10 text-brand"
            >
              <Icon className="w-4 h-4" />
            </div>
          )}
          <h3 className="text-sm font-semibold text-gray-800 flex items-center gap-2">
            {title}
            {count !== 0 && (
              <span
                className="min-w-[20px] h-5 px-1.5 
                               text-[11px] font-medium 
                               rounded-full 
                               bg-gray-100 text-gray-600 
                               flex items-center justify-center"
              >
                {count}
              </span>
            )}
          </h3>
        </div>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="text-gray-400 group-hover:text-gray-600"
        >
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 pt-2 border-t border-gray-100 text-sm text-gray-600">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
