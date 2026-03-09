'use client';
import {
  Dispatch,
  Fragment,
  SetStateAction,
  useState,
  useRef,
  useEffect,
} from 'react';
import { Dialog, Transition } from '@headlessui/react';
import Link from 'next/link';
import debounce from 'lodash/debounce';
import { useDispatch, useSelector } from 'react-redux';
import { useGetSchemeList, addEmfiCodes } from '@corpcare/shared-api';
import {
  EmptyTabLogo,
  exploreLabels,
  NoResultFoundIcon,
  Routes,
  SearchIcon,
} from '@corpcare/shared-ui';
import { Skeleton } from '@mui/material';
import { X } from 'lucide-react';

const loadingARR = [1, 2, 3, 4];

export const CompareModal = ({
  isOpen,
  setIsOpen,
  user_data,
}: {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  user_data: { entity_type: string } | null;
}) => {
  const [showSuggestionBox, setShowSuggestionBox] = useState(false);
  const [inputValue, setInputValue] = useState<string>('');
  const dispatch = useDispatch();
  const inputRef = useRef<HTMLInputElement>(null);
  const { amfi_code } = useSelector(
    (store: { compareReducer: { amfi_code: string[] } }) => store.compareReducer
  );
  const {
    mutate: getSchemeList,
    data: searchedData,
    isLoading,
  } = useGetSchemeList();

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const handleDebounceSearchTextChange = debounce((text: string) => {
    if (text.trim()) {
      getSchemeList(text);
      setShowSuggestionBox(true);
    } else {
      setShowSuggestionBox(false);
    }
  }, 400);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
    handleDebounceSearchTextChange(value);
  };

  const clearInput = () => {
    setInputValue('');
    setShowSuggestionBox(false);
    handleDebounceSearchTextChange('');
    inputRef.current?.focus();
  };

  const handleSelectFund = (amfiCode: string) => {
    dispatch(addEmfiCodes(amfiCode));
    setIsOpen(false);
    setInputValue('');
    setShowSuggestionBox(false);
    handleDebounceSearchTextChange('');
  };

  const filteredResults: any = searchedData?.filter((val) => {
    if (val.plan === 'Regular' && user_data?.entity_type === 'distributory') {
      return !amfi_code?.includes(val?.amfi_code);
    } else if (
      val.plan === 'Direct Plan' &&
      user_data?.entity_type === 'advisory'
    ) {
      return !amfi_code?.includes(val?.amfi_code);
    }
    return false;
  });

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog
        as="div"
        className="relative z-50"
        onClose={() => setIsOpen(false)}
        initialFocus={inputRef}
      >
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/10 backdrop-blur-sm" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-xl transform overflow-hidden rounded-2xl bg-white text-left align-middle shadow-xl border border-gray-100 transition-all">
                <Dialog.Title
                  as="div"
                  className="flex items-center justify-between px-6 py-4 border-b border-gray-100"
                >
                  <span className="text-md font-semibold text-brand">
                    {exploreLabels.searchMutualFunds}
                  </span>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="rounded-full p-1.5  transition-all hover:scale-110 active:scale-95"
                    aria-label="Close modal"
                  >
                    <X className="h-4 w-4 text-gray-500" />
                  </button>
                </Dialog.Title>
                <div className="p-6">
                  <div className="mx-auto">
                    <div className="relative mb-6">
                      <input
                        ref={inputRef}
                        className="w-full pl-11 pr-11 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-brand focus:ring-4 focus:ring-brand/20 transition-all"
                        type="text"
                        value={inputValue}
                        onChange={handleInputChange}
                        placeholder="Search by scheme name or AMFI code..."
                      />
                      <SearchIcon className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-brand" />
                      {inputValue && (
                        <button
                          onClick={clearInput}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                          aria-label="Clear search"
                        >
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M6 18L18 6M6 6l12 12"
                            />
                          </svg>
                        </button>
                      )}
                    </div>
                    <div className="h-72 overflow-y-auto overflow-x-hidden rounded-xl bg-gray-50/50 border border-gray-100 shadow-inner">
                      {showSuggestionBox ? (
                        isLoading ? (
                          <div className="divide-y divide-gray-100 animate-pulse">
                            {loadingARR.map((i) => (
                              <div
                                key={i}
                                className="flex items-center gap-3 p-4"
                              >
                                <Skeleton
                                  variant="circular"
                                  width={40}
                                  height={40}
                                  sx={{ bgcolor: 'rgba(0,0,0,0.04)' }}
                                />
                                <div className="flex-1 space-y-2">
                                  <Skeleton
                                    variant="text"
                                    width="60%"
                                    height={18}
                                    sx={{ bgcolor: 'rgba(0,0,0,0.04)' }}
                                  />
                                  <Skeleton
                                    variant="text"
                                    width="40%"
                                    height={14}
                                    sx={{ bgcolor: 'rgba(0,0,0,0.04)' }}
                                  />
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : filteredResults && filteredResults.length > 0 ? (
                          <div className="divide-y divide-gray-100">
                            {filteredResults.map((mf, index) => (
                              <button
                                key={mf.amfi_code}
                                onClick={() => handleSelectFund(mf.amfi_code)}
                                className="w-full text-left p-4 hover:bg-brand/5 transition-all hover:scale-[1.01] focus:outline-none focus:bg-brand/5 group animate-fadeInUp"
                                style={{ animationDelay: `${index * 40}ms` }}
                              >
                                <div className="flex items-start gap-3">
                                  <div className="flex-shrink-0 w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center border border-gray-200 group-hover:border-brand/30 shadow-sm mt-0.5">
                                    {mf.amc_logo_url ? (
                                      <img
                                        className="w-6 h-6 object-contain"
                                        src={mf.amc_logo_url}
                                        alt={mf.amc_short_name || 'AMC'}
                                      />
                                    ) : (
                                      <span className="text-xs font-semibold text-brand">
                                        {mf.amc_short_name?.slice(0, 2) || 'MF'}
                                      </span>
                                    )}
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <h3 className="font-medium text-gray-900 text-sm group-hover:text-brand break-words">
                                      {mf.scheme_name}
                                    </h3>
                                    <p className="text-xs text-gray-500 break-words">
                                      {mf.category} • {mf.fund_category}
                                    </p>
                                  </div>
                                  <span className="text-xs text-white font-medium px-2.5 py-1 bg-brand rounded-full shadow-sm whitespace-nowrap">
                                    Add
                                  </span>
                                </div>
                              </button>
                            ))}
                          </div>
                        ) : (
                          <div className="flex flex-col items-center justify-center h-full px-4 animate-fadeIn">
                            <NoResultFoundIcon className="w-20 h-20 text-gray-300 mb-3 animate-float" />
                            <p className="text-gray-600 text-center text-sm">
                              {exploreLabels.noResultsFoundFor}{' '}
                              <span className="font-semibold text-brand">
                                “{inputValue}”
                              </span>
                            </p>
                            <p className="text-xs text-gray-400 mt-1">
                              Try a different keyword or browse all funds.
                            </p>
                          </div>
                        )
                      ) : (
                        <div className="flex flex-col items-center justify-center h-full px-4 animate-fadeIn">
                          <EmptyTabLogo className="w-24 h-24 text-gray-200 mb-3 animate-float" />
                          <h2 className="text-base font-semibold text-gray-700 mb-1">
                            {exploreLabels.searchMutualFundsViewResults}
                          </h2>
                          <p className="text-xs text-gray-400 text-center max-w-xs">
                            Start typing to search for mutual funds by name or
                            AMFI code.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="px-6 py-3 bg-gray-50/50 border-t border-gray-100 flex items-center justify-center">
                  <p className="text-xs text-gray-600">
                    {exploreLabels.searchMutualFundsViewResults}{' '}
                    <Link
                      href={Routes.exploreMutualFundsAllRoute}
                      className="text-brand font-medium hover:underline hover:underline-offset-2"
                      onClick={() => setIsOpen(false)}
                    >
                      {exploreLabels.exploreAllMutualFunds}
                    </Link>
                  </p>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};
