'use client';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import classNames from 'classnames';
import Link from 'next/link';
import { toast } from 'react-toastify';
import { Skeleton, Tooltip } from '@mui/material';
import {
  addingFundInWishlistErrorMsg,
  addingFundInWishlistSuccessMsg,
  addingInCompareSuccessMsg,
  BalanceIcon,
  compareFundLimitExceedErrorMsg,
  CustomPagination,
  deleteFromCompareSuccessMsg,
  FilterArrow,
  fixNumberToTwoDecimal,
  GridSquareIcon,
  exploreLabels,
  ListIcon,
  NoContentIcon,
  removeFromWishlistErrorMsg,
  removeFromWishlistSuccessMsg,
  Routes,
  WatchListIcon,
  notify,
} from '@corpcare/shared-ui';
import {
  addEmfiCodes,
  deleteEmfiCode,
  useAddItemToWishlist,
  useDeleteItemFromWishlist,
  useGetAllWishlistItems,
} from '@corpcare/shared-api';

const skeletonData = 14;

export const FundView = ({
  title,
  mfschemes,
  body,
  setBody,
  limit,
  total_results,
  currentPage,
  handlePageChange,
  isDataLoading,
}) => {
  const [listViewType, setListViewType] = useState<string>('list');
  const router = useRouter();
  const { amfi_code } = useSelector(
    (store: { compareReducer: { amfi_code: string } }) => store.compareReducer
  );
  const dispatch = useDispatch();

  const { mutate: addItemToWishList } = useAddItemToWishlist();
  const { data: wishListData, refetch: refetchWishList } =
    useGetAllWishlistItems();
  const { mutate: deleteScheme } = useDeleteItemFromWishlist();

  const redirectToUrl = (url: string) => {
    router.push(url);
  };

  const compareFundAction = (isCompareSelected, amfiCode) => {
    if (isCompareSelected) {
      dispatch(deleteEmfiCode(amfiCode));
      showToastMessage('success', deleteFromCompareSuccessMsg);
    } else {
      if (amfi_code?.length < 3) {
        dispatch(addEmfiCodes(amfiCode));
        showToastMessage('success', addingInCompareSuccessMsg);
      } else {
        showToastMessage('error', compareFundLimitExceedErrorMsg);
      }
    }
  };

  const wishlistFundAction = (isWishlistSelected, amfiCode) => {
    if (isWishlistSelected && isWishlistSelected?.amfi_code) {
      deleteScheme(amfiCode, {
        onSuccess(res) {
          if (!res.success) {
            notify(toast, res.message, 'error');
            return;
          }
          refetchWishList();
          showToastMessage('success', removeFromWishlistSuccessMsg);
        },
      });
    } else {
      addItemToWishList(amfiCode, {
        onSuccess(res) {
          if (!res.success) {
            notify(toast, res.message, 'error');
            return;
          }
          refetchWishList();
          showToastMessage('success', addingFundInWishlistSuccessMsg);
        },
      });
    }
  };

  const showToastMessage = (type, message) => {
    notify(toast, message, type);
  };
  return (
    <div className="w-full bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="hidden lg:flex justify-between items-center px-6 py-4 border-b border-gray-200">
        <div className="flex items-center gap-4">
          <h3 className="text-md font-semibold text-gray-900">{title}</h3>
          <div className="h-4 w-px bg-gray-300" />
          <h5 className="text-xs text-gray-500">
            {'Total Result'}:&nbsp;
            <span className="font-bold text-gray-900 text-sm">
              {total_results}&nbsp;{exploreLabels.mutualFunds}
            </span>
          </h5>
        </div>
        {mfschemes?.length > 0 && (
          <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg">
            <button
              className={classNames(
                'p-2 rounded-md transition-colors',
                listViewType === 'list'
                  ? 'bg-brand text-white shadow-sm'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-200'
              )}
              onClick={() => setListViewType('list')}
              aria-label="List view"
            >
              <ListIcon className="w-5 h-5" />
            </button>
            <button
              className={classNames(
                'p-2 rounded-md transition-colors',
                listViewType === 'grid'
                  ? 'bg-brand text-white shadow-sm'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-200'
              )}
              onClick={() => setListViewType('grid')}
              aria-label="Grid view"
            >
              <GridSquareIcon className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
      <div className="p-4 lg:p-6">
        {isDataLoading ? (
          <div
            className={classNames(
              'grid gap-4',
              listViewType === 'list' ? 'lg:grid-cols-1' : 'lg:grid-cols-2'
            )}
          >
            {listViewType === 'list' && (
              <>
                {[...Array(skeletonData)].map((_, index) => (
                  <div
                    key={`listSkeleton${index}`}
                    className="hidden lg:grid grid-cols-7 border border-gray-200 rounded-lg overflow-hidden shadow-sm"
                  >
                    <div className="col-span-3 p-4 bg-gray-50">
                      <Skeleton
                        width="100%"
                        height={20}
                        className="bg-gray-200"
                      />
                      <div className="flex gap-2 mt-2">
                        <Skeleton
                          width="40%"
                          height={16}
                          className="bg-gray-200"
                        />
                        <Skeleton
                          width="40%"
                          height={16}
                          className="bg-gray-200"
                        />
                      </div>
                    </div>
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="p-4 bg-gray-50">
                        <Skeleton
                          width="80%"
                          height={16}
                          className="bg-gray-200"
                        />
                      </div>
                    ))}
                    <div className="p-4 bg-gray-50 flex gap-2">
                      <Skeleton
                        width={40}
                        height={40}
                        className="bg-gray-200 rounded-md"
                      />
                      <Skeleton
                        width={40}
                        height={40}
                        className="bg-gray-200 rounded-md"
                      />
                    </div>
                  </div>
                ))}
              </>
            )}
            {listViewType === 'grid' && (
              <>
                {[...Array(skeletonData)].map((_, index) => (
                  <div
                    key={`gridSkeleton${index}`}
                    className="hidden lg:flex flex-col p-4 border border-gray-200 rounded-lg shadow-sm bg-gray-50"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex gap-3">
                        <Skeleton
                          width={40}
                          height={40}
                          className="bg-gray-200 rounded-lg"
                        />
                        <div className="flex-1">
                          <Skeleton
                            width={160}
                            height={20}
                            className="bg-gray-200"
                          />
                          <div className="flex gap-2 mt-1">
                            <Skeleton
                              width={60}
                              height={14}
                              className="bg-gray-200"
                            />
                            <Skeleton
                              width={60}
                              height={14}
                              className="bg-gray-200"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Skeleton
                          width={32}
                          height={32}
                          className="bg-gray-200 rounded-md"
                        />
                        <Skeleton
                          width={32}
                          height={32}
                          className="bg-gray-200 rounded-md"
                        />
                      </div>
                    </div>
                    <div className="flex justify-between mt-4">
                      {[...Array(3)].map((_, i) => (
                        <Skeleton
                          key={i}
                          width={50}
                          height={16}
                          className="bg-gray-200"
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </>
            )}
            {[...Array(skeletonData)].map((_, index) => (
              <div
                key={`mobileSkeleton${index}`}
                className="flex lg:hidden flex-col p-4 border border-gray-200 rounded-lg bg-gray-50"
              >
                <div className="flex items-start justify-between">
                  <div className="flex gap-3">
                    <Skeleton
                      width={40}
                      height={40}
                      className="bg-gray-200 rounded-lg"
                    />
                    <div className="flex-1">
                      <Skeleton
                        width={140}
                        height={20}
                        className="bg-gray-200"
                      />
                      <div className="flex gap-2 mt-1">
                        <Skeleton
                          width={50}
                          height={14}
                          className="bg-gray-200"
                        />
                        <Skeleton
                          width={50}
                          height={14}
                          className="bg-gray-200"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Skeleton
                      width={32}
                      height={32}
                      className="bg-gray-200 rounded-md"
                    />
                    <Skeleton
                      width={32}
                      height={32}
                      className="bg-gray-200 rounded-md"
                    />
                  </div>
                </div>
                <div className="flex justify-between mt-4">
                  {[...Array(3)].map((_, i) => (
                    <Skeleton
                      key={i}
                      width={50}
                      height={16}
                      className="bg-gray-200"
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
            {mfschemes?.length > 0 ? (
              <>
                {listViewType === 'list' && (
                  <div className="hidden lg:grid grid-cols-7 bg-gray-50 border border-gray-200 rounded-t-lg text-sm font-medium text-gray-500">
                    <div className="col-span-3 p-4">
                      {exploreLabels.fundName}
                    </div>
                    {[1, 3, 5].map((year) => (
                      <div
                        key={year}
                        className="p-4 text-center cursor-pointer hover:text-gray-900 transition-colors"
                        onClick={() =>
                          setBody((val) => ({
                            ...val,
                            sort_by_year: year,
                            sort_by_order:
                              val.sort_by_order === 'asc' ? 'desc' : 'asc',
                          }))
                        }
                      >
                        <span className="flex items-center justify-center gap-1">
                          {year}yr
                          <FilterArrow
                            className={classNames(
                              'w-3 h-3 transition-transform',
                              body.sort_by_year === year &&
                                body.sort_by_order === 'desc'
                                ? 'rotate-180 text-brand'
                                : 'text-gray-400'
                            )}
                          />
                        </span>
                      </div>
                    ))}
                    <div className="p-4 text-left">{exploreLabels.actions}</div>
                  </div>
                )}
                <div
                  className={classNames(
                    'grid gap-4',
                    listViewType === 'list'
                      ? 'lg:grid-cols-1'
                      : 'lg:grid-cols-2'
                  )}
                >
                  {mfschemes.map((scheme) => {
                    const linkURL = `/explore/mutual-funds/mf-details?amfi_code=${scheme?.amfi_code}`;
                    const isCompareSelected = amfi_code.includes(
                      scheme?.amfi_code
                    );
                    const isWishlistSelected =
                      wishListData?.find(
                        (item) => item?.amfi_code === scheme?.amfi_code
                      ) || null;

                    return (
                      <div key={scheme?.amfi_code}>
                        {listViewType === 'list' && (
                          <div className="hidden lg:grid grid-cols-7 border border-t-0 border-gray-200 hover:bg-gray-50 transition-colors group">
                            <div
                              onClick={() => redirectToUrl(linkURL)}
                              className="cursor-pointer p-4 col-span-3 flex items-center gap-3"
                            >
                              <div className="w-10 h-10 flex-shrink-0 border border-gray-200 rounded-lg overflow-hidden bg-gray-100">
                                <img
                                  src={
                                    scheme?.amc_logo_url || '/fallback-logo.png'
                                  }
                                  alt={scheme?.scheme_name}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="min-w-0">
                                <h3 className="text-sm font-medium text-gray-900">
                                  {scheme?.scheme_name}
                                </h3>
                                <h5 className="text-xs text-gray-500 truncate">
                                  {scheme?.category} | {scheme?.fund_category}
                                </h5>
                              </div>
                            </div>
                            {[1, 3, 5].map((year) => (
                              <div
                                key={year}
                                onClick={() => redirectToUrl(linkURL)}
                                className="p-4 flex items-center justify-center cursor-pointer text-sm text-gray-700 group-hover:text-gray-900"
                              >
                                {fixNumberToTwoDecimal(
                                  scheme?.p2p_returns?.[`year_${year}`] || 0
                                )}
                                %
                              </div>
                            ))}
                            <div className="p-4 flex items-center justify-center gap-2">
                              <FundActionView
                                isWishlistSelected={isWishlistSelected}
                                wishlistFundAction={wishlistFundAction}
                                isCompareSelected={isCompareSelected}
                                compareFundAction={compareFundAction}
                                amfi_code={scheme?.amfi_code}
                              />
                            </div>
                          </div>
                        )}
                        {listViewType === 'grid' && (
                          <div className="hidden lg:flex flex-col p-4 border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow bg-white">
                            <div className="flex justify-between">
                              <div
                                onClick={() => redirectToUrl(linkURL)}
                                className="flex gap-3 cursor-pointer flex-1 min-w-0"
                              >
                                <div className="w-10 h-10 flex-shrink-0 border border-gray-200 rounded-lg overflow-hidden bg-gray-100">
                                  <img
                                    src={
                                      scheme?.amc_logo_url ||
                                      '/fallback-logo.png'
                                    }
                                    alt={scheme?.scheme_name}
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <div className="min-w-0">
                                  <h3 className="text-sm font-medium text-gray-900">
                                    {scheme?.scheme_name}
                                  </h3>
                                  <h5 className="text-xs text-gray-500 truncate">
                                    {scheme?.category} | {scheme?.fund_category}
                                  </h5>
                                </div>
                              </div>
                              <div className="flex gap-2 ml-2">
                                <FundActionView
                                  isWishlistSelected={isWishlistSelected}
                                  wishlistFundAction={wishlistFundAction}
                                  isCompareSelected={isCompareSelected}
                                  compareFundAction={compareFundAction}
                                  amfi_code={scheme?.amfi_code}
                                />
                              </div>
                            </div>
                            <div className="flex justify-between mt-4">
                              {[1, 3, 5].map((year) => (
                                <div
                                  key={year}
                                  onClick={() => redirectToUrl(linkURL)}
                                  className="cursor-pointer text-center"
                                >
                                  <span className="text-sm font-semibold text-gray-900">
                                    {fixNumberToTwoDecimal(
                                      scheme?.p2p_returns?.[`year_${year}`] || 0
                                    )}
                                    %
                                  </span>
                                  <span className="text-xs text-gray-500 ml-1">
                                    ({year}Y)
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                        <div className="flex lg:hidden flex-col p-4 border border-gray-200 rounded-lg bg-white mb-4">
                          <div className="grid grid-cols-5 gap-2">
                            <div
                              onClick={() => redirectToUrl(linkURL)}
                              className="flex items-start justify-center"
                            >
                              <div className="w-10 h-10 border border-gray-200 rounded-lg overflow-hidden bg-gray-100">
                                <img
                                  src={
                                    scheme?.amc_logo_url || '/fallback-logo.png'
                                  }
                                  alt={scheme?.scheme_name}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            </div>
                            <div
                              onClick={() => redirectToUrl(linkURL)}
                              className="col-span-3 cursor-pointer"
                            >
                              <h3 className="text-sm font-medium text-gray-900">
                                {scheme?.scheme_name}
                              </h3>
                              <h5 className="text-xs text-gray-500 mt-1 truncate">
                                {scheme?.category} | {scheme?.fund_category}
                              </h5>
                            </div>
                            <div className="flex justify-end">
                              <FundActionView
                                isWishlistSelected={isWishlistSelected}
                                wishlistFundAction={wishlistFundAction}
                                isCompareSelected={isCompareSelected}
                                compareFundAction={compareFundAction}
                                amfi_code={scheme?.amfi_code}
                              />
                            </div>
                          </div>
                          <div className="flex justify-between mt-4">
                            {[1, 3, 5].map((year) => (
                              <div
                                key={year}
                                onClick={() => redirectToUrl(linkURL)}
                                className="cursor-pointer text-center"
                              >
                                <span className="text-sm font-semibold text-gray-900">
                                  {fixNumberToTwoDecimal(
                                    scheme?.p2p_returns?.[`year_${year}`] || 0
                                  )}
                                  %
                                </span>
                                <span className="text-xs text-gray-500 ml-1">
                                  ({year}Y)
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
                {total_results > limit && (
                  <div className="flex justify-center ">
                    <CustomPagination
                      className="pagination-bar"
                      currentPage={currentPage}
                      totalCount={Math.ceil(total_results)}
                      pageSize={limit}
                      onPageChange={handlePageChange}
                    />
                  </div>
                )}
              </>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
                <NoContentIcon className="w-24 h-24 text-gray-300 mb-4" />
                <h1 className="text-xl lg:text-2xl font-semibold text-gray-900 mb-2">
                  {exploreLabels.weApologiesNoMutualFundsFound}
                </h1>
                <h3 className="text-base text-gray-600">
                  <Link
                    className="text-brand font-medium hover:underline"
                    href={Routes.exploreMutualFundsRoute}
                  >
                    {exploreLabels.clickHere}
                  </Link>{' '}
                  {exploreLabels.toExploreMutualFunds}
                </h3>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

const FundActionView = ({
  isWishlistSelected,
  wishlistFundAction,
  isCompareSelected,
  compareFundAction,
  amfi_code,
}) => {
  return (
    <>
      <button
        className={classNames(
          'w-8 h-8 p-1 border rounded-lg cursor-pointer border-chartFirst justify-center',
          isWishlistSelected && isWishlistSelected?.amfi_code
            ? 'bg-brand'
            : 'bg-white'
        )}
        onClick={() => wishlistFundAction(isWishlistSelected, amfi_code)}
      >
        <WatchListIcon
          className={classNames(
            'w-5 h-5 ',
            isWishlistSelected && isWishlistSelected?.amfi_code
              ? 'text-white'
              : 'text-brand'
          )}
        />
      </button>

      <Tooltip placement={'top'} title={'Compare Fund'} arrow>
        <button
          className={classNames(
            'w-8 h-8 p-1 border rounded-lg cursor-pointer border-chartFirst justify-center',
            isCompareSelected ? 'bg-brand' : 'bg-white'
          )}
          onClick={() => compareFundAction(isCompareSelected, amfi_code)}
        >
          <BalanceIcon
            className={classNames(
              'w-5 h-5 ',
              isCompareSelected ? 'text-white' : 'text-brand'
            )}
          />
        </button>
      </Tooltip>
    </>
  );
};
