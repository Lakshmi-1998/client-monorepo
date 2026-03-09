import React from 'react';
import { usePagination, DOTS } from './usePagination';
import classNames from 'classnames';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  onPageChange: (page: number) => void;
  totalCount: number;
  siblingCount?: number;
  currentPage: number;
  pageSize: number;
  className?: string;
}

export const CustomPagination: React.FC<PaginationProps> = ({
  onPageChange,
  totalCount,
  siblingCount = 1,
  currentPage,
  pageSize,
  className,
}) => {
  const paginationRange: (string | number)[] = usePagination({
    currentPage,
    totalCount,
    siblingCount,
    pageSize,
  });

  if (paginationRange.length < 2) return null;

  const lastPage =
    typeof paginationRange[paginationRange.length - 1] === 'number'
      ? (paginationRange[paginationRange.length - 1] as number)
      : 1;

  const onNext = () => {
    if (currentPage < lastPage) onPageChange(currentPage + 1);
  };

  const onPrevious = () => {
    if (currentPage > 1) onPageChange(currentPage - 1);
  };

  return (
    <div
      className={classNames(
        'w-full flex justify-center mt-6 sm:mt-8 px-2',
        className
      )}
    >
      <div className="w-full sm:w-auto overflow-x-auto scrollbar-hide">
        <ul className="flex items-center justify-center gap-1 sm:gap-2 bg-white/60 dark:bg-gray-900/60 backdrop-blur-xl px-3 sm:px-4 py-2 sm:py-3 rounded-2xl shadow-lg border border-white/20 dark:border-gray-700/50 min-w-max">
          <li>
            <button
              onClick={currentPage > 1 ? onPrevious : undefined}
              disabled={currentPage === 1}
              className={classNames(
                'flex items-center justify-center rounded-xl transition-all duration-300',
                'w-8 h-8 sm:w-10 sm:h-10',
                'bg-gradient-to-br from-primaryColor/20 to-secondaryColor/20',
                'active:scale-95',
                currentPage === 1
                  ? 'opacity-40 cursor-not-allowed'
                  : 'hover:scale-110 hover:shadow-md hover:from-primaryColor hover:to-secondaryColor hover:text-white'
              )}
            >
              <ChevronLeft size={16} className="sm:w-[18px] sm:h-[18px]" />
            </button>
          </li>
          {paginationRange.map((pageNumber, index) => {
            if (pageNumber === DOTS) {
              return (
                <li
                  key={`dots-${index}`}
                  className="px-1 sm:px-2 text-gray-400 dark:text-gray-500 font-semibold text-xs sm:text-sm"
                >
                  ...
                </li>
              );
            }

            const isActive = pageNumber === currentPage;

            return (
              <li key={`page-${pageNumber}`}>
                <button
                  onClick={() =>
                    typeof pageNumber === 'number' && onPageChange(pageNumber)
                  }
                  className={classNames(
                    'flex items-center justify-center rounded-xl font-semibold transition-all duration-300',
                    'w-8 h-8 sm:w-10 sm:h-10 text-xs sm:text-sm',
                    isActive
                      ? 'text-white bg-gradient-to-br from-primaryColor to-secondaryColor shadow-lg scale-110'
                      : 'bg-white/70 dark:bg-gray-800/70 text-gray-700 dark:text-gray-300 hover:scale-110 hover:bg-gradient-to-br hover:from-primaryColor/20 hover:to-secondaryColor/20'
                  )}
                >
                  {pageNumber}
                </button>
              </li>
            );
          })}
          <li>
            <button
              onClick={currentPage < lastPage ? onNext : undefined}
              disabled={currentPage === lastPage}
              className={classNames(
                'flex items-center justify-center rounded-xl transition-all duration-300',
                'w-8 h-8 sm:w-10 sm:h-10',
                'bg-gradient-to-br from-primaryColor/20 to-secondaryColor/20',
                'active:scale-95',
                currentPage === lastPage
                  ? 'opacity-40 cursor-not-allowed'
                  : 'hover:scale-110 hover:shadow-md hover:from-primaryColor hover:to-secondaryColor hover:text-white'
              )}
            >
              <ChevronRight size={16} className="sm:w-[18px] sm:h-[18px]" />
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
};