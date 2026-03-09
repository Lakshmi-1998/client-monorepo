'use client';
import { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import Link from 'next/link';
import {
  DustbinBrandIcon,
  FilledWishListIcon,
  FilterArrow,
  fixNumberToTwoDecimal,
  exploreLabels,
  NoContentIcon,
  NoResultFoundIcon,
  Routes,
  SearchIcon,
  notify,
} from '@corpcare/shared-ui';
import {
  useGetAllWishlistItems,
  IwishlistType,
  useDeleteItemFromWishlist,
} from '@corpcare/shared-api';
import { Dialog, Transition } from '@headlessui/react';
import React, { Fragment } from 'react';
import { toast } from 'react-toastify';
import { BsArrowLeft } from 'react-icons/bs';
import { useRouter } from 'next/navigation';

interface userData {
  userReducer: {
    account_data: { account_type: string; business_pan: string };
    user_data: { user_journey: { status: string }[]; pan: string };
  };
}

const Wishlist = () => {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [emfi_code, setEmfiCode] = useState('');
  const [schemeName, setSchemeName] = useState('');
  const [searchText, setSearchText] = useState('');
  const [data, setData] = useState<IwishlistType[] | undefined>([]);
  const [showSuggestionBox, setShowSuggestionBox] = useState(false);
  const { data: wishlistData, refetch } = useGetAllWishlistItems();
  const { account_data } = useSelector((store: userData) => store?.userReducer);
  const [searchedData, setSearchedData] = useState<IwishlistType[]>([]);
  const [planData, setPlanData] = useState({
    type: 'none',
    id: '',
    name: '',
    fileURL: '',
    min_tnx: 0,
    transaction_allowed: '',
  });
  const actionViewRef = useRef<HTMLDivElement>(null);

  function handleSearchTextChange(text: string) {
    const filteredWishlist =
      wishlistData && wishlistData.length > 0
        ? wishlistData?.filter((item) => {
            const savageMatch =
              JSON.stringify(item).toLowerCase().indexOf(text.toLowerCase()) !==
              -1;

            if (savageMatch) return true;
          })
        : [];
    setSearchedData(filteredWishlist);
  }

  useEffect(() => {
    handleSearchTextChange(searchText);
    wishlistData && wishlistData.length > 0
      ? setData(wishlistData)
      : setData([]);
  }, [searchText, wishlistData]);

  useEffect(() => {
    if (planData.id) {
      actionViewRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'end',
        inline: 'nearest',
      });
    }
  }, [planData]);
  return (
    <>
      <div className="grid grid-cols-3 gap-6 relative">
        <div className="col-span-3 lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-lg shadow-gray-100/50 overflow-hidden">
          <div className="px-6 lg:px-8 py-5 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <button
                onClick={() => router.back()}
                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                aria-label="Go back"
              >
                <BsArrowLeft className="w-5 h-5" />
              </button>

              <div className="p-2 bg-gradient-to-br from-brand/10 to-brand/5 rounded-xl">
                <HeartIcon className="w-4 h-4 text-brand" />
              </div>

              <div>
                <h2 className="text-sm font-bold bg-gradient-to-r from-primaryColor to-primaryColor/80 bg-clip-text text-transparent">
                  {exploreLabels.wishlist}
                </h2>
                <p className="text-xs text-gray-500 mt-1">
                  Your curated investment collection
                </p>
              </div>
            </div>
          </div>

          <div className="px-6 lg:px-8 py-6">
            <div className="relative mb-4 group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-brand/20 to-blue-400/20 rounded-xl blur-sm opacity-0 group-hover:opacity-100 transition duration-300"></div>
              <div className="relative">
                <input
                  className="w-full pl-10 pr-10 py-2.5 bg-white/80 backdrop-blur-sm border  rounded-lg text-sm placeholder-gray-400  transition-all duration-200 border-gray-300 focus:ring-1 focus:ring-brand/100 focus:border-brand/100"
                  type="text"
                  value={searchText}
                  placeholder="Search Mutual Funds from your wishlist..."
                  autoFocus={true}
                  onChange={(event) => {
                    if (event.target.value === '') {
                      setShowSuggestionBox(false);
                    } else {
                      setShowSuggestionBox(true);
                    }
                    setSearchText(event.target.value);
                    handleSearchTextChange(event?.target?.value);
                  }}
                />
                <SearchIcon className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                {searchText && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchText('');
                      setShowSuggestionBox(false);
                      handleSearchTextChange('');
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <XIcon className="w-4 h-4" />
                  </button>
                )}
              </div>
              {showSuggestionBox && (
                <div className="relative">
                  <div className="absolute top-2 left-0 right-0 z-30">
                    <div className="relative">
                      <div className="absolute -inset-1 bg-gradient-to-br from-white to-gray-50 rounded-xl blur"></div>

                      <div
                        onMouseEnter={() => setShowSuggestionBox(true)}
                        className="relative w-full h-64 overflow-auto border border-gray-100 bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl shadow-gray-200/50"
                      >
                        {!searchedData || searchedData?.length === 0 ? (
                          <div className="px-4 py-8 flex flex-col text-center h-full gap-4 items-center justify-center">
                            <div className="p-4 bg-gradient-to-br from-gray-100 to-gray-50 rounded-xl">
                              <NoResultFoundIcon className="w-14 h-14 text-gray-300" />
                            </div>
                            <h1 className="text-sm font-semibold text-gray-700">
                              {exploreLabels.noResultsFoundFor} <br />
                              <span className="text-brand font-bold">
                                "{searchText}"
                              </span>
                            </h1>
                          </div>
                        ) : (
                          <div className="divide-y divide-gray-100">
                            {searchedData?.map((mf) => (
                              <div
                                key={mf?.amfi_code}
                                className="px-4 py-3 hover:bg-gradient-to-r hover:from-brand/5 hover:to-transparent transition-all duration-200 cursor-pointer group/item"
                              >
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-3">
                                    <div className="p-2 bg-gradient-to-br from-white to-gray-50 border border-gray-100 rounded-lg shadow-sm group-hover/item:shadow-md transition-shadow">
                                      <img
                                        className="w-7 h-7 object-contain"
                                        src={mf?.amc_logo_url}
                                        alt="AMC"
                                        onError={(e) => {
                                          (e.target as HTMLImageElement).src =
                                            '/default-amc.png';
                                        }}
                                      />
                                    </div>

                                    <Link
                                      href={`/explore/mutual-funds/mf-details?amfi_code=${mf?.amfi_code}`}
                                      className="group/link"
                                    >
                                      <div className="w-56 sm:w-72 lg:w-96">
                                        <h3 className="font-semibold text-gray-800 group-hover/link:text-brand transition-colors text-sm">
                                          {mf?.scheme_name}
                                        </h3>
                                        <div className="flex items-center gap-2 mt-1">
                                          <span className="px-2 py-0.5 bg-blue-50 text-blue-600 text-xs rounded-full">
                                            {mf?.category}
                                          </span>
                                          <span className="text-gray-400">
                                            •
                                          </span>
                                          <span className="text-xs text-gray-500">
                                            {mf?.fund_category}
                                          </span>
                                        </div>
                                      </div>
                                    </Link>
                                  </div>

                                  <button
                                    type="button"
                                    onClick={() => {
                                      setSchemeName(mf?.scheme_name);
                                      setEmfiCode(mf?.amfi_code);
                                      setIsOpen(true);
                                    }}
                                    className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                                  >
                                    <FilledWishListIcon className="w-5 h-5 text-brand hover:text-red-500 transition-colors" />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="hidden lg:grid items-center bg-gradient-to-r from-gray-50 to-white border-2 border-gray-100 rounded-2xl px-5 py-3 mb-4">
              <div className="grid grid-cols-7 gap-4">
                <div className="col-span-3">
                  <span className="text-sm font-semibold text-gray-600  tracking-wide">
                    {exploreLabels.fundName}
                  </span>
                </div>
                <div className="flex items-center justify-center">
                  <span className="text-sm font-semibold text-gray-600">
                    {exploreLabels.yr1}
                  </span>
                </div>
                <div className="flex items-center justify-center">
                  <span className="text-sm font-semibold text-gray-600">
                    {exploreLabels.yr3}
                  </span>
                </div>
                <div className="flex items-center justify-center">
                  <span className="text-sm font-semibold text-gray-600">
                    {exploreLabels.yr5}
                  </span>
                </div>
                <div className="flex items-center justify-center">
                  <span className="text-sm font-semibold text-gray-600">
                    Action
                  </span>
                </div>
              </div>
            </div>

            {data && data.length > 0 ? (
              <div className="space-y-4">
                {data?.map((val) => {
                  const return1Y = val?.p2p_returns?.year_1 || 0;
                  const return3Y = val?.p2p_returns?.year_3 || 0;
                  const return5Y = val?.p2p_returns?.year_5 || 0;

                  return (
                    <div
                      key={`${val?.amfi_code}`}
                      className="group relative overflow-hidden rounded-2xl border-2 border-gray-100 bg-white hover:border-brand/20 hover:shadow-xl hover:shadow-brand/5 transition-all duration-300"
                    >
                      <div
                        onClick={() => {
                          setPlanData({
                            ...val,
                            type: 'purchase',
                            id: val?.amfi_code,
                            min_tnx: 1,
                            transaction_allowed: val?.purchase_allowed
                              ? val?.purchase_allowed
                              : 'N',
                            name: '',
                            fileURL: '',
                          });
                        }}
                        className="lg:hidden p-6 cursor-pointer"
                      >
                        <div className="flex items-start gap-4">
                          <div className="p-3 bg-gradient-to-br from-gray-50 to-white border border-gray-100 rounded-xl shadow-sm">
                            <img
                              className="w-12 h-12 object-contain"
                              src={val?.amc_logo_url}
                              alt={val?.scheme_name || 'AMC'}
                              onError={(e) => {
                                (e.target as HTMLImageElement).src =
                                  '/default-amc.png';
                              }}
                            />
                          </div>
                          <div className="flex-1">
                            <div className="flex justify-between items-start">
                              <Link
                                href={`/explore/mutual-funds/mf-details?amfi_code=${val?.amfi_code}`}
                                className="group/link"
                              >
                                <h3 className="font-semibold text-gray-800 group-hover/link:text-brand transition-colors  text-sm">
                                  {val?.scheme_name}
                                </h3>
                                <div className="flex items-center gap-2 mt-2">
                                  <span className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded-full">
                                    {val?.category}
                                  </span>
                                  <span className="px-2 py-1 bg-green-50 text-green-600 text-xs rounded-full">
                                    {val?.fund_category}
                                  </span>
                                </div>
                              </Link>
                              <button
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  setSchemeName(val?.scheme_name);
                                  setEmfiCode(val?.amfi_code);
                                  setIsOpen(true);
                                }}
                                className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                              >
                                <DustbinBrandIcon className="w-6 h-6 text-brand hover:text-red-500 transition-colors" />
                              </button>
                            </div>
                            <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-100">
                              {[
                                {
                                  label: '1Y',
                                  value: return1Y,
                                },
                                {
                                  label: '3Y',
                                  value: return3Y,
                                },
                                {
                                  label: '5Y',
                                  value: return5Y,
                                },
                              ].map((item, index) => (
                                <div
                                  key={index}
                                  className="text-center text-gray-500"
                                >
                                  <div className={`text-sm font-bold text`}>
                                    {fixNumberToTwoDecimal(item.value)}%
                                  </div>
                                  <div className="text-xs text-gray-500 mt-1">
                                    {item.label}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="hidden lg:block">
                        <div className="grid grid-cols-7 gap-4 px-3 py-2 items-center">
                          <div
                            onClick={() => {
                              setPlanData({
                                ...val,
                                type: 'purchase',
                                id: val?.amfi_code,
                                min_tnx: 1,
                                transaction_allowed: val?.purchase_allowed
                                  ? val?.purchase_allowed
                                  : 'N',
                                name: '',
                                fileURL: '',
                              });
                            }}
                            className="col-span-3 cursor-pointer group/item"
                          >
                            <div className="flex items-center gap-4">
                              <div className="p-3 bg-gradient-to-br from-gray-50 to-white border border-gray-100 rounded-xl shadow-sm group-hover/item:shadow-md transition-shadow">
                                <img
                                  className="w-10 h-10 object-contain"
                                  src={val?.amc_logo_url}
                                  alt={val?.scheme_name || 'AMC'}
                                  onError={(e) => {
                                    (e.target as HTMLImageElement).src =
                                      '/default-amc.png';
                                  }}
                                />
                              </div>
                              <Link
                                href={`/explore/mutual-funds/mf-details?amfi_code=${val?.amfi_code}`}
                                className="group/link"
                              >
                                <h3 className="font-semibold text-gray-800 group-hover/link:text-brand transition-colors break-words text-sm">
                                  {val?.scheme_name}
                                </h3>
                                <div className="flex items-center gap-2 mt-2">
                                  <span className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded-full">
                                    {val?.category}
                                  </span>
                                  <span className="text-gray-400">•</span>
                                  <span className="text-xs text-gray-500">
                                    {val?.fund_category}
                                  </span>
                                </div>
                              </Link>
                            </div>
                          </div>
                          {[return1Y, return3Y, return5Y].map(
                            (returnValue, index) => {
                              return (
                                <div
                                  key={index}
                                  onClick={() => {
                                    setPlanData({
                                      ...val,
                                      type: 'purchase',
                                      id: val?.amfi_code,
                                      min_tnx: 1,
                                      transaction_allowed: val?.purchase_allowed
                                        ? val?.purchase_allowed
                                        : 'N',
                                      name: '',
                                      fileURL: '',
                                    });
                                  }}
                                  className={`cursor-pointer p-4 rounded-xl transition-all duration-200 text-gray-500`}
                                >
                                  <div className="text-center">
                                    <div className="text-sm font-bold">
                                      {fixNumberToTwoDecimal(returnValue)}%
                                    </div>
                                  </div>
                                </div>
                              );
                            }
                          )}
                          <div className="flex items-center justify-center">
                            <button
                              onClick={(e) => {
                                e.preventDefault();
                                setSchemeName(val?.scheme_name);
                                setEmfiCode(val?.amfi_code);
                                setIsOpen(true);
                              }}
                              className="p-3 hover:bg-red-50 rounded-xl transition-all duration-200 group/btn"
                            >
                              <DustbinBrandIcon className="w-4 h-4 text-gray-400 group-hover/btn:text-red-500 transition-colors" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="bg-gradient-to-br from-gray-50 to-white border-2 border-gray-100 rounded-2xl p-12 text-center">
                <div className="max-w-md mx-auto">
                  <div className="w-48 h-48 mx-auto mb-8 relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-brand/5 to-blue-400/5 rounded-full blur-xl"></div>
                    <NoContentIcon className="w-full h-full text-gray-300" />
                  </div>
                  <h1 className="text-2xl font-bold text-gray-800 mb-4">
                    {exploreLabels.yourWishlistEmpty}
                  </h1>
                  <p className="text-gray-600 mb-8">
                    Start building your investment wishlist by exploring mutual
                    funds
                  </p>
                  <Link
                    href={Routes.exploreMutualFundsRoute}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-brand to-blue-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-brand/25 transition-all duration-300"
                  >
                    <PlusIcon className="w-5 h-5" />
                    {exploreLabels.exploreMutualFunds || 'Explore Mutual Funds'}
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>

        {account_data?.account_type === 'individual' && (
          <button className="lg:hidden fixed bottom-24 right-6 z-50 group">
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-brand to-blue-500 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-300"></div>
              <div className="relative w-14 h-14 flex items-center justify-center bg-white border-2 border-white rounded-full shadow-2xl shadow-brand/25">
                <FilterArrow className="text-brand w-7 h-7 rotate-180 transform group-hover:rotate-90 transition-transform duration-300" />
              </div>
            </div>
          </button>
        )}
      </div>

      <DeleteItemModal
        schemeName={schemeName}
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        emfi_code={emfi_code}
        refetch={refetch}
      />
    </>
  );
};

export default Wishlist;

const HeartIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
  </svg>
);

const XIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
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
);

const PlusIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 4v16m8-8H4"
    />
  </svg>
);

import { X, Trash2 } from 'lucide-react';

export const DeleteItemModal = ({
  schemeName,
  isOpen,
  setIsOpen,
  emfi_code,
  refetch,
}: {
  schemeName: string;
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
  emfi_code: string;
  refetch: () => void;
}) => {
  const { mutate } = useDeleteItemFromWishlist();

  function handleDeleteItem() {
    mutate(emfi_code, {
      onSuccess() {
        refetch();
        setIsOpen(false);
      },
      onError(error: {
        response?: { data?: { error?: string } };
        error?: string;
      }) {
        notify(
          toast,
          error?.response?.data?.error ||
            error?.error ||
            'Failed to remove from wishlist',
          'error'
        );
      },
    });
  }

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog
        as="div"
        className="relative z-50"
        onClose={() => setIsOpen(false)}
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
          <div className="fixed inset-0 backdrop-blur-sm bg-black/40" />
        </Transition.Child>
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0 scale-90"
            enterTo="opacity-100 scale-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100 scale-100"
            leaveTo="opacity-0 scale-90"
          >
            <Dialog.Panel
              className="
                w-full max-w-md 
                rounded-2xl 
                shadow-2xl 
                bg-white/90 
                backdrop-blur-xl 
                border border-white/40
                transition-all
              "
            >
              <div className="flex justify-between items-center px-6 py-4 border-b border-gray-200/70 bg-gradient-to-r from-[#F8FAFC] to-white rounded-t-2xl">
                <Dialog.Title className="text-md font-semibold text-gray-700">
                  {exploreLabels.removeMutualFundFromWishlist}
                </Dialog.Title>

                <button
                  onClick={() => setIsOpen(false)}
                  aria-label="Close modal"
                  className="text-gray-500 hover:text-gray-700 transition"
                >
                  <X size={22} aria-hidden="true" />
                </button>
              </div>
              <div className="px-6 py-7 text-center space-y-4">
                <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-50 text-red-600 shadow">
                  <Trash2 size={25} aria-hidden="true" />
                </div>
                <p className="text-md font-semibold text-gray-700">
                  {exploreLabels.areYouSureYouWantToRemove}
                </p>
                <p className="text-gray-500 -mt-2 text-[13px]">
                  <span className="font-medium text-gray-700">
                    {schemeName}
                  </span>{' '}
                  {exploreLabels.fromYourWishlist}
                </p>
                <div className="flex justify-center gap-4 pt-4">
                  <button
                    onClick={handleDeleteItem}
                    className="
                      px-6 py-2.5 rounded-xl 
                      bg-red-700 text-white font-medium 
                      shadow hover:bg-red-800 text-sm
                      transition-all
                    "
                  >
                    {exploreLabels.removeFromWishlist}
                  </button>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="
                      px-6 py-2.5 rounded-xl 
                      bg-brandLight text-gray-700 font-medium 
                      shadow hover:bg-brand hover:text-white
                      transition-all text-sm
                    "
                  >
                    {exploreLabels.cancel}
                  </button>
                </div>
              </div>
            </Dialog.Panel>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition>
  );
};
