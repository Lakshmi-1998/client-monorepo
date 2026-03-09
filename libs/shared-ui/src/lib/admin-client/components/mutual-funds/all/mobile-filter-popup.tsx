'use client';
import {X} from "lucide-react"

export const MobileFilterPopup = ({ children, showFilters, closeFilter }) => {
  return (
    <div
      className={`fixed inset-0 z-50 transition-all duration-500 ${
        showFilters
          ? 'opacity-100 pointer-events-auto'
          : 'opacity-0 pointer-events-none'
      }`}
    >
      <div
        onClick={closeFilter}
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
      />
      <div
        className={`absolute top-0 left-0 h-full w-[92%] max-w-[420px]
        bg-white dark:bg-gray-900
        shadow-2xl
        rounded-r-3xl
        flex flex-col
        transition-transform duration-500 ease-in-out
        ${showFilters ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="absolute top-4 right-4 z-50">
          <button
            onClick={closeFilter}
            className="h-10 w-10 rounded-full bg-white shadow-lg flex items-center justify-center hover:scale-110 active:scale-95 transition-all"
          >
            <X className="h-6 w-6 text-brand" />
          </button>
        </div>
        <div className="sticky top-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-5 py-5">
          <h2 className="text-lg font-semibold text-primaryColor">
            Filters
          </h2>
        </div>
        <div className="flex-1 overflow-y-auto  custom-scroll">
          {children}
        </div>
        {/* <div className="sticky bottom-0 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 p-4">
          <button
            onClick={closeFilter}
            className="w-full h-12 rounded-2xl bg-gradient-to-r from-primaryColor to-secondaryColor text-white font-semibold shadow-md active:scale-95 transition-all"
          >
            Apply Filters
          </button>
        </div> */}
      </div>
    </div>
  );
};