'use client';
import { useEffect, useState } from 'react';
import dayjs from 'dayjs';
import Link from 'next/link';
import { useGetOrderList } from '@corpcare/shared-api';
import {
  amountToCurrecyFormatter,
  ChevronIcon,
  FilterIcon,
  NoContentIcon,
  fixNumberToTwoDecimal,
  exploreLabels,
  orderLabels,
  Routes,
  MobileFilterPopup,
  GridSquareIcon,
  ListIcon,
} from '@corpcare/shared-ui';
import classNames from 'classnames';
import { useRouter } from 'next/navigation';
import { Search, X, ShoppingCart, CheckCircle, Filter } from 'lucide-react';
import { BsArrowLeft } from 'react-icons/bs';
import { Skeleton } from '@mui/material';

const colorsLink = {
  processing: '#C5A265',
  completed: '#209E52',
  failed: '#E24444',
};

const orderType = [
  { type: 'purchase', lable: 'Purchase' },
  { type: 'redeem', lable: 'Redeem' },
  { type: 'switch', lable: 'Switch' },
  // { type: 'nfo', lable: 'NFO' },
];

const txnType = [
  { type: 'completed', lable: 'Completed' },
  { type: 'processing', lable: 'Processing' },
  { type: 'failed', lable: 'Failed' },
];

const perPage = 10;

const FilterView = ({
  filterData,
  setFilterData,
  handleTransactionype,
  handleTransactionStatus,
  clearFilter,
}) => {
  const clearSearch = () => {
    setFilterData((val) => ({
      ...val,
      offset: perPage,
      search_text: '',
    }));
  };

  return (
    <>
      <div className="h-full flex flex-col bg-white/90 dark:bg-gray-900/90 backdrop-blur-lg shadow-xl sm:rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700 transition-all duration-300">
        <div className="sticky top-0 z-10 bg-gradient-to-r from-primaryColor/10 to-transparent border-b border-gray-200 dark:border-gray-700 px-4 py-3">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-primaryColor" />
            <h4 className="text-sm font-semibold text-primaryColor tracking-wide">
              {exploreLabels.filters}
            </h4>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-5 custom-scroll">
          <div className="relative group">
            <input
              type="text"
              placeholder="Search Mutual Funds"
              value={filterData.search_text}
              onChange={(e) =>
                setFilterData((val) => ({
                  ...val,
                  offset: perPage,
                  search_text: e.target.value,
                }))
              }
              className="w-full h-10 pl-9 pr-9 rounded-xl bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-primaryColor outline-none transition-all duration-200 text-sm"
            />
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400 group-focus-within:text-primaryColor transition-colors" />
            {filterData.search_text && (
              <button
                onClick={clearSearch}
                className="absolute right-3 top-2.5 text-gray-400 hover:text-primaryColor transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <section className="space-y-3">
            <div className="flex items-center gap-2 border-b border-gray-200 dark:border-gray-700 pb-1">
              <ShoppingCart className="w-4 h-4 text-primaryColor" />
              <h3 className="text-sm font-semibold text-primaryColor tracking-wide">
                Transaction Type
              </h3>
            </div>
            <div className="space-y-2">
              {orderType?.map((val) => (
                <label
                  key={val.type}
                  className="flex cursor-pointer items-center gap-2 p-1.5 rounded-lg hover:bg-primaryColor/5 transition-all group"
                >
                  <input
                    type="checkbox"
                    className="hidden"
                    onChange={() => handleTransactionype(val.type)}
                    checked={filterData.transaction_type.includes(val.type)}
                  />
                  <span
                    className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-all ${
                      filterData.transaction_type.includes(val.type)
                        ? 'bg-primaryColor border-primaryColor'
                        : 'border-gray-300 dark:border-gray-600'
                    }`}
                  >
                    {filterData.transaction_type.includes(val.type) && (
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    )}
                  </span>
                  <span className="text-sm text-gray-700 dark:text-gray-300 font-medium">
                    {val.lable}
                  </span>
                </label>
              ))}
            </div>
          </section>
          <section className="space-y-3">
            <div className="flex items-center gap-2 border-b border-gray-200 dark:border-gray-700 pb-1">
              <CheckCircle className="w-4 h-4 text-primaryColor" />
              <h3 className="text-sm font-semibold text-primaryColor tracking-wide">
                Transaction Status
              </h3>
            </div>
            <div className="space-y-2">
              {txnType?.map((val) => (
                <label
                  key={val.type}
                  className="flex cursor-pointer items-center gap-2 p-1.5 rounded-lg hover:bg-primaryColor/5 transition-all group"
                >
                  <input
                    type="checkbox"
                    className="hidden"
                    onChange={() => handleTransactionStatus(val.type)}
                    checked={filterData.transaction_status.includes(val.type)}
                  />
                  <span
                    className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-all ${
                      filterData.transaction_status.includes(val.type)
                        ? 'bg-primaryColor border-primaryColor'
                        : 'border-gray-300 dark:border-gray-600'
                    }`}
                  >
                    {filterData.transaction_status.includes(val.type) && (
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    )}
                  </span>
                  <span className="text-sm text-gray-700 dark:text-gray-300 font-medium">
                    {val.lable}
                  </span>
                </label>
              ))}
            </div>
          </section>
        </div>
        <div className="sticky bottom-0 bg-white/90 dark:bg-gray-900/90 border-t border-gray-200 dark:border-gray-700 p-4">
          <button
            onClick={clearFilter}
            className="w-full h-10 text-sm rounded-xl bg-gradient-to-r from-primaryColor to-secondaryColor text-white font-semibold shadow-md hover:scale-[1.02] active:scale-95 transition-all duration-200"
          >
            {exploreLabels.clearAllFilters}
          </button>
        </div>
      </div>
    </>
  );
};

interface Order {
  id: string;
  rta_scheme_name: string;
  created_at: string;
  transaction_type_code: string;
  transaction_status: string;
  amount?: number;
  units?: number;
}

interface FilterData {
  search_text: string;
  transaction_type: string[];
  transaction_status: string[];
  offset: number;
  sort_by: 'H' | 'L';
}

const Orders = () => {
  const router = useRouter();
  const [orderLoad, setOrderLoad] = useState(true);
  const [orderData, setOrderData] = useState<Order[]>([]);
  const [filteredOrderData, setFilteredOrderData] = useState<Order[]>([]);
  const [filteredOrderDataAll, setFilteredOrderDataAll] = useState<Order[]>([]);
  const [showFilters, setShowFilters] = useState<boolean>(false);

  const [filterData, setFilterData] = useState<FilterData>({
    search_text: '',
    transaction_type: [],
    transaction_status: [],
    offset: perPage,
    sort_by: 'H',
  });

  // useEffect(() => {
  //   if (account_data?.account_type === 'non_individual') {
  //     router.push(Routes.dashboardRoute);
  //   }
  // }, [account_data, router]);

  const { mutate: getOrderList } = useGetOrderList();

  const clearFilter = () => {
    setFilterData({
      search_text: '',
      transaction_type: [],
      transaction_status: [],
      offset: perPage,
      sort_by: 'H',
    });
    closeFilter();
  };

  const handleTransactionype = (type: string) => {
    if (filterData.transaction_type.includes(type)) {
      setFilterData((val) => ({
        ...val,
        offset: perPage,
        transaction_type: [
          ...val.transaction_type.filter((val2) => val2 !== type),
        ],
      }));
    } else {
      setFilterData((val) => ({
        ...val,
        offset: perPage,
        transaction_type: [...val.transaction_type, type],
      }));
    }
  };

  const handleTransactionStatus = (type: string) => {
    if (filterData.transaction_status.includes(type)) {
      setFilterData((val) => ({
        ...val,
        offset: perPage,
        transaction_status: [
          ...val.transaction_status.filter((val2) => val2 !== type),
        ],
      }));
    } else {
      setFilterData((val) => ({
        ...val,
        offset: perPage,
        transaction_status: [...val.transaction_status, type],
      }));
    }
  };

  const viewMoreData = () => {
    setFilterData((val) => ({
      ...val,
      offset: val.offset + perPage,
    }));
  };

  const defaultOrders: Order[] = [
    {
      id: '1',
      rta_scheme_name: 'Axis Bluechip Fund Direct Growth',
      created_at: '2026-03-01T10:30:00Z',
      transaction_type_code: 'purchase',
      transaction_status: 'completed',
      amount: 25000,
    },
    {
      id: '2',
      rta_scheme_name: 'SBI Small Cap Fund Direct Plan',
      created_at: '2026-02-25T14:15:00Z',
      transaction_type_code: 'redeem',
      transaction_status: 'processing',
      units: 120.4567,
    },
    {
      id: '3',
      rta_scheme_name: 'HDFC Flexi Cap Fund Growth',
      created_at: '2026-02-20T09:45:00Z',
      transaction_type_code: 'switch',
      transaction_status: 'failed',
      amount: 10000,
    },
    {
      id: '4',
      rta_scheme_name: 'ICICI Prudential Technology Fund',
      created_at: '2026-02-18T12:10:00Z',
      transaction_type_code: 'purchase',
      transaction_status: 'completed',
      amount: 50000,
    },
  ];
  useEffect(() => {
    const getOrderData = () => {
      getOrderList(
        {
          transaction_type: filterData.transaction_type.length
            ? filterData.transaction_type
            : [],
          offset: filterData.offset,
        },
        {
          onSuccess(response) {
            if (response?.data && response.data.length > 0) {
              setOrderData([...response.data]);
            } else {
              setOrderData(defaultOrders);
            }
          },
        }
      );
    };
    getOrderData();
  }, [filterData, getOrderList]);

  useEffect(() => {
    setOrderLoad(true);
    if (filterData.offset === 0) {
      setFilteredOrderData([]);
    }
    const orderListClr = setTimeout(() => {
      let newData = [...orderData];
      if (filterData.search_text) {
        newData = newData.filter((val: Order) =>
          val.rta_scheme_name
            .toLowerCase()
            .includes(filterData.search_text.toLowerCase())
        );
      }
      if (filterData.transaction_type.length > 0) {
        newData = newData.filter((val: Order) =>
          filterData.transaction_type.includes(val.transaction_type_code)
        );
      }
      if (filterData.transaction_status.length > 0) {
        newData = newData.filter((val: Order) =>
          filterData.transaction_status.includes(val.transaction_status)
        );
      }
      if (newData.length > 0) {
        newData = newData.sort((a: Order, b: Order) => {
          const aDate = new Date(a.created_at);
          const bDate = new Date(b.created_at);
          if (filterData.sort_by === 'H') {
            return bDate.getTime() - aDate.getTime();
          } else {
            return aDate.getTime() - bDate.getTime();
          }
        });
      }
      if (newData.length > 0) {
        setFilteredOrderDataAll([...newData.map((val) => val)]);
        newData = newData.splice(0, filterData.offset);
        setFilteredOrderData([...newData]);
      } else {
        setFilteredOrderDataAll([]);
        setFilteredOrderData([]);
      }
      setOrderLoad(false);
    }, 1000);
    return () => clearTimeout(orderListClr);
  }, [filterData, orderData]);

  const showFilter = () => {
    setShowFilters(true);
  };

  const closeFilter = () => {
    setShowFilters(false);
  };

  const showUnitOrAmount = (data) => {
    if (data?.amount) {
      return '₹' + amountToCurrecyFormatter(data?.amount || 0);
    } else if (data?.units) {
      return fixNumberToTwoDecimal(data?.units || 0);
    } else {
      return '-';
    }
  };
  const [listViewType, setListViewType] = useState<'list' | 'grid'>('list');
  return (
    <>
      <div className="flex items-center gap-2 p-2">
        <button
          onClick={() => router.back()}
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          aria-label="Go back"
        >
          <BsArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-lg font-bold text-gray-800 dark:text-white">
            {orderLabels.ordersList}
          </h1>
        </div>
      </div>
      <div
        className="lg:hidden w-24 mb-4 flex cursor-pointer items-center"
        onClick={showFilter}
      >
        <FilterIcon className="mr-2 text-brand" />
        <span className="text-base font-medium">{exploreLabels.filters}</span>
      </div>

      <MobileFilterPopup showFilters={showFilters} closeFilter={closeFilter}>
        <FilterView
          filterData={filterData}
          setFilterData={setFilterData}
          handleTransactionype={handleTransactionype}
          handleTransactionStatus={handleTransactionStatus}
          clearFilter={clearFilter}
        />
      </MobileFilterPopup>

      <div className="grid grid-cols-4 gap-6 items-start mb-12">
        <div className="hidden lg:flex flex-col col-span-1 bg-white rounded-2xl shadow-sm border border-gray-100">
          <FilterView
            filterData={filterData}
            setFilterData={setFilterData}
            handleTransactionype={handleTransactionype}
            handleTransactionStatus={handleTransactionStatus}
            clearFilter={clearFilter}
          />
        </div>
        <div className="col-span-4 lg:col-span-3 ">
          <div className="w-full bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="hidden lg:flex justify-between items-center px-6 py-4 border-b border-gray-200">
              <div className="flex items-center gap-4">
                <h3 className="text-md font-semibold text-gray-900">
                  Your Orders
                </h3>
                <div className="h-4 w-px bg-gray-300" />
                <h5 className="text-xs text-gray-500">
                  {'Total Result'}:&nbsp;
                  <span className="font-bold text-gray-900 text-sm">
                    {filteredOrderData.length || orderData.length} Orders
                  </span>
                </h5>
              </div>
              {filteredOrderData.length > 0 && (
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
              {orderLoad && (
                <div
                  className={classNames(
                    'grid gap-4',
                    listViewType === 'list'
                      ? 'lg:grid-cols-1'
                      : 'lg:grid-cols-2'
                  )}
                >
                  {listViewType === 'list' && (
                    <>
                      {[...Array(5)].map((_, idx) => (
                        <div
                          key={`listSkeleton-${idx}`}
                          className="hidden lg:grid grid-cols-6 border border-gray-200 rounded-lg overflow-hidden shadow-sm"
                        >
                          <div className="p-4 bg-gray-50">
                            <Skeleton
                              width="80%"
                              height={20}
                              className="bg-gray-200"
                            />
                            <Skeleton
                              width="60%"
                              height={16}
                              className="mt-2 bg-gray-200"
                            />
                          </div>
                          <div className="col-span-2 p-4 bg-gray-50">
                            <Skeleton
                              width="90%"
                              height={20}
                              className="bg-gray-200"
                            />
                          </div>
                          {[...Array(3)].map((_, i) => (
                            <div key={i} className="p-4 bg-gray-50">
                              <Skeleton
                                width="70%"
                                height={20}
                                className="bg-gray-200"
                              />
                            </div>
                          ))}
                        </div>
                      ))}
                    </>
                  )}
                  {listViewType === 'grid' && (
                    <>
                      {[...Array(6)].map((_, idx) => (
                        <div
                          key={`gridSkeleton-${idx}`}
                          className="hidden lg:flex flex-col p-4 border border-gray-200 rounded-lg shadow-sm bg-gray-50"
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <Skeleton
                                width="80%"
                                height={20}
                                className="bg-gray-200"
                              />
                              <Skeleton
                                width="60%"
                                height={16}
                                className="mt-2 bg-gray-200"
                              />
                            </div>
                            <Skeleton
                              width={60}
                              height={20}
                              className="bg-gray-200 rounded-md"
                            />
                          </div>
                          <div className="flex justify-between mt-4">
                            <Skeleton
                              width={50}
                              height={16}
                              className="bg-gray-200"
                            />
                            <Skeleton
                              width={50}
                              height={16}
                              className="bg-gray-200"
                            />
                          </div>
                        </div>
                      ))}
                    </>
                  )}
                  {[...Array(5)].map((_, idx) => (
                    <div
                      key={`mobileSkeleton-${idx}`}
                      className="flex lg:hidden flex-col p-4 border border-gray-200 rounded-lg bg-gray-50"
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <Skeleton
                            width="80%"
                            height={20}
                            className="bg-gray-200"
                          />
                          <Skeleton
                            width="60%"
                            height={16}
                            className="mt-2 bg-gray-200"
                          />
                        </div>
                        <Skeleton
                          width={60}
                          height={20}
                          className="bg-gray-200 rounded-md"
                        />
                      </div>
                      <div className="flex justify-between mt-4">
                        <Skeleton
                          width={50}
                          height={16}
                          className="bg-gray-200"
                        />
                        <Skeleton
                          width={50}
                          height={16}
                          className="bg-gray-200"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {!orderLoad && (
                <>
                  {filteredOrderData.length > 0 ? (
                    <>
                      {listViewType === 'list' && (
                        <div className="hidden lg:grid grid-cols-6 bg-gray-50 border border-gray-200 rounded-t-lg text-sm font-medium text-gray-500">
                          <div
                            className="flex items-center justify-center p-4 cursor-pointer hover:text-gray-900"
                            onClick={() =>
                              setFilterData((val) => ({
                                ...val,
                                sort_by: val.sort_by === 'H' ? 'L' : 'H',
                              }))
                            }
                          >
                            {orderLabels.dateTime}
                            <ChevronIcon
                              className={classNames(
                                'ml-2 w-3 h-3 transition-transform',
                                filterData.sort_by === 'H' ? 'rotate-180' : ''
                              )}
                            />
                          </div>
                          <div className="col-span-2 p-4 text-center">
                            {orderLabels.mutualFund}
                          </div>
                          <div className="p-4 text-center">
                            {orderLabels.amountUnits}
                          </div>
                          <div className="p-4 text-center">
                            {orderLabels.transactionType}
                          </div>
                          <div className="p-4 text-center">
                            {orderLabels.hStatus}
                          </div>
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
                        {filteredOrderData.map((val: Order, index) => {
                          const linkURL = `/orders/details?orderId=${val.id}`;
                          const colorCode =
                            colorsLink[val.transaction_status] || '#222222';

                          return (
                            <Link href={linkURL} key={`order${index}`}>
                              {/* Desktop list view row */}
                              {listViewType === 'list' && (
                                <div className="hidden lg:grid grid-cols-6 border border-t-0 border-gray-200 hover:bg-gray-50 transition-colors items-center text-sm group">
                                  <div className="p-4 text-center">
                                    <div className="font-medium text-gray-900">
                                      {dayjs(val.created_at).format(
                                        orderLabels.dateFormat
                                      )}
                                    </div>
                                    <div className="text-gray-400 text-xs">
                                      {dayjs(val.created_at).format(
                                        orderLabels.timeFormat
                                      )}
                                    </div>
                                  </div>
                                  <div className="col-span-2 p-4 font-medium text-gray-800">
                                    {val.rta_scheme_name}
                                  </div>
                                  <div className="p-4 text-center font-semibold text-gray-900">
                                    {showUnitOrAmount(val)}
                                  </div>
                                  <div className="p-4 text-center capitalize text-gray-600">
                                    {val.transaction_type_code}
                                  </div>
                                  <div
                                    className="p-4 text-center font-medium capitalize"
                                    style={{ color: colorCode }}
                                  >
                                    {val.transaction_status}
                                  </div>
                                </div>
                              )}

                              {listViewType === 'grid' && (
                                <div className="hidden lg:flex flex-col p-4 border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow bg-white h-full">
                                  <div className="flex justify-between items-start">
                                    <div className="flex-1 min-w-0">
                                      <h3 className="text-sm font-semibold text-gray-900">
                                        {val.rta_scheme_name}
                                      </h3>
                                      <p className="text-xs text-gray-500 mt-1">
                                        {dayjs(val.created_at).format(
                                          orderLabels.dateTimeFormat
                                        )}
                                      </p>
                                    </div>
                                    <span
                                      className="text-xs font-medium capitalize px-2 py-1 rounded-full"
                                      style={{
                                        backgroundColor: colorCode + '20',
                                        color: colorCode,
                                      }}
                                    >
                                      {val.transaction_status}
                                    </span>
                                  </div>
                                  <div className="flex justify-between items-end mt-4">
                                    <div>
                                      <span className="text-xs text-gray-500">
                                        {orderLabels.amountUnits}
                                      </span>
                                      <p className="text-base font-bold text-gray-900">
                                        {showUnitOrAmount(val)}
                                      </p>
                                    </div>
                                    <div className="text-right">
                                      <span className="text-xs text-gray-500">
                                        Type
                                      </span>
                                      <p className="text-sm font-medium capitalize">
                                        {val.transaction_type_code}
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              )}

                              <div className="lg:hidden bg-white rounded-xl border border-gray-200 p-5 space-y-2 hover:border-brand transition-all duration-300 hover:shadow-md">
                                <h2 className="text-base font-semibold text-gray-900">
                                  {val.rta_scheme_name}
                                </h2>
                                <div className="flex justify-between text-sm text-gray-500">
                                  <span>
                                    {dayjs(val.created_at).format(
                                      orderLabels.dateTimeFormat
                                    )}
                                  </span>
                                  <span className="capitalize">
                                    {val.transaction_type_code}
                                  </span>
                                </div>
                                <div className="flex justify-between items-center pt-2">
                                  <h6 className="text-sm font-semibold">
                                    {showUnitOrAmount(val)}
                                  </h6>
                                  <span
                                    className="text-sm font-medium capitalize"
                                    style={{ color: colorCode }}
                                  >
                                    {val.transaction_status}
                                  </span>
                                </div>
                              </div>
                            </Link>
                          );
                        })}
                      </div>

                      {orderData.length > 0 &&
                        filteredOrderData.length < orderData.length &&
                        filteredOrderDataAll.length > filterData.offset && (
                          <div className="flex justify-center pt-6">
                            {orderLoad ? (
                              <h4 className="text-gray-500">
                                {orderLabels.loading}
                              </h4>
                            ) : (
                              <button
                                onClick={viewMoreData}
                                className="px-6 py-2 rounded-full border border-brand text-brand hover:bg-brand hover:text-white transition-all duration-300"
                              >
                                {exploreLabels.viewMore}
                              </button>
                            )}
                          </div>
                        )}
                    </>
                  ) : (
                    /* No orders state */
                    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
                      <NoContentIcon className="w-24 h-24 text-gray-300 mb-4" />
                      <h1 className="text-xl lg:text-2xl font-semibold text-gray-900 mb-2">
                        {orderLabels.noOrderFound}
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
        </div>
      </div>
    </>
  );
};

export default Orders;
