'use client';
import { useEffect, useState } from 'react';
import {
  SearchIcon,
  FilterIcon,
  exploreLabels,
  FundView,
  MobileFilterPopup,
} from '@corpcare/shared-ui';
import {
  getAllMutualFunds,
  IMutualFundsIndividualSchema,
  useGetAMCList,
} from '@corpcare/shared-api';
import { useRouter } from 'next/navigation';
import { BsArrowLeft } from 'react-icons/bs';
import { Filter } from 'lucide-react';

interface bodySchema {
  offset: number;
  limit: number;
  amc: null | string[];
  category: null | string[];
  fund_size: null | { start: number; end: number }[];
  options: null | string[];
  sort_by_year: null | string | number;
  sort_by_order: null | string;
}

const mfFilterCategories = [
  'Debt',
  'Equity',
  'Hybrid',
  'Solution Oriented',
  'Others',
];

const mfOptionsFilters = [
  'Growth',
  'Dividend Payout',
  'Dividend Re-investment',
];

const fundSizeData = [
  {
    key: '1000',
    title: '&lt; 1,000Crores',
    filterData: {
      start: 0,
      end: 1000,
    },
  },
  {
    key: '1000-5000Crores',
    title: '1,000-5,000 Crores',
    filterData: {
      start: 1000,
      end: 5000,
    },
  },
  {
    key: '5000-10000Crores',
    title: '5,000 - 10,000 Crores',
    filterData: {
      start: 5000,
      end: 10000,
    },
  },
  {
    key: '10000-15000Crores',
    title: '10,000 - 15,000 Crores',
    filterData: {
      start: 10000,
      end: 15000,
    },
  },
  {
    key: '15000-20000Crores',
    title: '15,000 - 20,000 Crores',
    filterData: {
      start: 15000,
      end: 20000,
    },
  },
  {
    key: '1000000Crores',
    title: '&gt; 20,000Crores',
    filterData: {
      start: 20000,
      end: 1000000,
    },
  },
];

const FilterView = ({
  amcText,
  setAmcText,
  body,
  clearAmcFilter,
  amcList,
  amcListOffset,
  handleAmcFilter,
  setAmcListOffset,
  clearCategoryFilter,
  handleCategoryFilter,
  clearFundSizeFilter,
  handleFundSizeFilter,
  clearOptionsFilter,
  mfOptionsFilters,
  handleOptionFilter,
  clearAllFilters,
}) => {
  const [newAmcList, setNewAmcList] = useState<string[]>([]);

  useEffect(() => {
    if (amcList?.length > 0) {
      let newData = [...amcList];
      if (amcText) {
        newData = newData.filter((val: string) =>
          val.toLowerCase().includes(amcText.toLowerCase())
        );
      }
      setNewAmcList([...newData]);
      setAmcListOffset(7);
    }
  }, [amcText, amcList, setAmcListOffset]);

  return (
    <div className="h-full flex flex-col bg-white/70 dark:bg-gray-900/60    shadow-2xl sm:rounded-3xl overflow-hidden border border-gray-200">
       <div className="sticky top-0 z-10 bg-gradient-to-r from-primaryColor/10 to-transparent border-b border-gray-200 dark:border-gray-700 px-4 py-3">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-primaryColor" />
          <h4 className="text-sm font-semibold text-primaryColor tracking-wide">
            {exploreLabels.filters}
          </h4>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8 custom-scroll">
        <FilterSection
          title={exploreLabels.options}
          onClear={clearOptionsFilter}
        >
          {mfOptionsFilters?.map((option, index) => (
            <CheckboxItem
              key={index}
              checked={body.options?.includes(option)}
              label={option}
              onChange={() => handleOptionFilter(option)}
            />
          ))}
        </FilterSection>
        <FilterSection
          title={exploreLabels.amc}
          onClear={() => {
            clearAmcFilter();
            setAmcText('');
          }}
        >
          <div className="relative">
            <input
              type="text"
              placeholder="Search AMCs..."
              value={amcText}
              onChange={(e) => setAmcText(e.target.value)}
              className="w-full h-11 pl-4 pr-10 rounded-xl bg-white/60 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-primaryColor outline-none transition-all"
            />
            <SearchIcon className="absolute right-3 top-3 w-4 h-4 text-gray-400" />
          </div>
          <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
            {newAmcList
              ?.sort((a, b) => (a < b ? -1 : 1))
              ?.slice(0, amcListOffset)
              ?.map((amc, index) => (
                <CheckboxItem
                  key={index}
                  checked={body.amc?.includes(amc)}
                  label={amc}
                  onChange={() => handleAmcFilter(amc)}
                />
              ))}
          </div>
          {newAmcList?.length > amcListOffset && (
            <button
              onClick={() => setAmcListOffset((pre) => pre + 7)}
              className="text-sm text-primaryColor hover:underline mt-2"
            >
              {exploreLabels.viewMore}
            </button>
          )}
        </FilterSection>
        <FilterSection
          title={exploreLabels.assetClass}
          onClear={clearCategoryFilter}
        >
          {mfFilterCategories?.map((category, index) => (
            <CheckboxItem
              key={index}
              checked={body.category?.includes(category)}
              label={category}
              onChange={() => handleCategoryFilter(category)}
            />
          ))}
        </FilterSection>
        <FilterSection
          title={exploreLabels.fundSize}
          onClear={clearFundSizeFilter}
        >
          {fundSizeData?.map((fundData, index) => {
            const isChecked = body.fund_size?.find(
              (val) =>
                val.start === fundData.filterData.start &&
                val.end === fundData.filterData.end
            );
            return (
              <CheckboxItem
                key={index}
                checked={!!isChecked}
                label={
                  <span dangerouslySetInnerHTML={{ __html: fundData.title }} />
                }
                onChange={(event) =>
                  handleFundSizeFilter(fundData.filterData, event)
                }
              />
            );
          })}
        </FilterSection>
      </div>
      <div className="sticky bottom-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-t border-white/20 p-5">
        <button
          onClick={clearAllFilters}
          className="w-full h-12 text-sm rounded-2xl bg-gradient-to-r from-primaryColor to-secondaryColor text-white font-semibold shadow-lg hover:scale-[1.02] active:scale-95 transition-all"
        >
          {exploreLabels.clearAllFilters}
        </button>
      </div>
    </div>
  );
};



const FilterSection = ({ title, onClear, children }) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-primaryColor tracking-wide">
          {title}
        </h3>
        <button
          onClick={onClear}
          className="text-xs text-gray-500 hover:text-primaryColor transition-colors"
        >
          Clear
        </button>
      </div>

      <div className="space-y-3">{children}</div>
    </div>
  );
};

const CheckboxItem = ({ checked, label, onChange }) => {
  return (
    <label className="flex items-center gap-3 cursor-pointer group">
      <div className="relative">
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="sr-only"
        />
        <div
          className={`w-5 h-5 rounded-md border transition-all duration-200
            ${
              checked
                ? 'bg-gradient-to-r from-primaryColor to-secondaryColor border-transparent'
                : 'border-gray-300 dark:border-gray-600'
            }
          `}
        />
        {checked && (
          <svg
            className="absolute top-0 left-0 w-5 h-5 text-white"
            viewBox="0 0 20 20"
            fill="none"
          >
            <path
              d="M5 10l3 3 7-7"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>
      <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-primaryColor transition-colors">
        {label}
      </span>
    </label>
  );
};

const limit = 14;

const AllMFList = () => {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [showFilters, setShowFilters] = useState<boolean>(false);
  const [amcListOffset, setAmcListOffset] = useState(7);
  const [amcText, setAmcText] = useState<string>('');
  const [mfschemes, setMfScheme] = useState<IMutualFundsIndividualSchema>();
  const [isLoading, setIsLoading] = useState(false);
  const [body, setBody] = useState<bodySchema>({
    offset: 0,
    limit: limit,
    amc: [],
    category: ['Debt', 'Equity'],
    fund_size: [],
    options: ['Growth'],
    sort_by_year: 1,
    sort_by_order: 'desc',
  });

  const { refetch } = useGetAMCList();

  useEffect(() => {
    refetch();
    setIsLoading(true);
    getAllMutualFunds(body).then((res) => {
      setMfScheme(res);
    });
    setIsLoading(false);
  }, [refetch, currentPage, body]);

  function handleAmcFilter(amc: string) {
    const isChecked = body.amc && body.amc.find((val) => val === amc);
    if (isChecked) {
      setBody((val: bodySchema) => ({
        ...val,
        amc: [...(val.amc as string[]).filter((val2) => val2 !== amc)],
        offset: 0,
      }));
    } else {
      setBody((val: bodySchema) => ({
        ...val,
        amc: [...(val.amc as string[]), amc],
        offset: 0,
      }));
    }
    setCurrentPage(1);
  }

  function handleCategoryFilter(category: string) {
    const isChecked =
      body.category && body.category.find((val) => val === category);
    if (isChecked) {
      setBody((val: bodySchema) => ({
        ...val,
        category: [
          ...(val.category as string[]).filter((val2) => val2 !== category),
        ],
        offset: 0,
      }));
    } else {
      setBody((val: bodySchema) => ({
        ...val,
        category: [...(val.category as string[]), category],
        offset: 0,
      }));
    }
  }

  function handleFundSizeFilter(fundSize: { start: number; end: number }) {
    const isChecked =
      body.fund_size &&
      body.fund_size.find(
        (val) => val.start === fundSize.start && val.end === fundSize.end
      );

    if (isChecked) {
      setBody((val: bodySchema) => ({
        ...val,
        fund_size: [
          ...(val.fund_size as { start: number; end: number }[]).filter(
            (val2) => val2.start !== fundSize.start && val2.end !== fundSize.end
          ),
        ],
        offset: 0,
      }));
    } else {
      setBody({ ...body, fund_size: [fundSize] });
    }
    setCurrentPage(1);
  }
  function handleOptionFilter(options: string) {
    const isChecked =
      body.options && body.options.find((val) => val === options);
    if (isChecked) {
      setBody((val: bodySchema) => ({
        ...val,
        options: [
          ...(val.options as string[]).filter((val2) => val2 !== options),
        ],
        offset: 0,
      }));
    } else {
      setBody((val: bodySchema) => ({
        ...val,
        options: [...(val.options as string[]), options],
        offset: 0,
      }));
    }
    setCurrentPage(1);
  }

  const handleChange = (page) => {
    setCurrentPage(page);
    setBody({ ...body, offset: (page - 1) * limit });
  };

  function clearAmcFilter() {
    setBody({ ...body, amc: [], offset: 0 });
    setCurrentPage(1);
  }

  function clearCategoryFilter() {
    setBody({ ...body, category: [], offset: 0 });
    setCurrentPage(1);
  }

  function clearFundSizeFilter() {
    setBody({ ...body, fund_size: [], offset: 0 });
    setCurrentPage(1);
  }

  function clearOptionsFilter() {
    setBody({ ...body, options: [], offset: 0 });
    setCurrentPage(1);
  }

  function clearAllFilters() {
    setBody({
      ...body,
      offset: 0,
      amc: [],
      category: [],
      fund_size: [],
      options: [],
      sort_by_year: 1,
      sort_by_order: 'desc',
    });
    setCurrentPage(1);
  }

  const showFilter = () => {
    setShowFilters(true);
  };
  const closeFilter = () => {
    setShowFilters(false);
  };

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
            {exploreLabels.mutualFunds}
          </h1>
        </div>
      </div>
      <div
        className="lg:hidden w-24 mb-4 flex cursor-pointer items-center "
        onClick={showFilter}
      >
        <FilterIcon className="mr-2 text-brand" />
        <span className="text-base font-medium">{exploreLabels.filters}</span>
      </div>
      <MobileFilterPopup showFilters={showFilters} closeFilter={closeFilter}>
        <FilterView
          amcText={amcText}
          setAmcText={setAmcText}
          body={body}
          clearAmcFilter={clearAmcFilter}
          amcList={mfschemes?.amc}
          amcListOffset={amcListOffset}
          handleAmcFilter={handleAmcFilter}
          setAmcListOffset={setAmcListOffset}
          clearCategoryFilter={clearCategoryFilter}
          handleCategoryFilter={handleCategoryFilter}
          clearFundSizeFilter={clearFundSizeFilter}
          handleFundSizeFilter={handleFundSizeFilter}
          clearOptionsFilter={clearOptionsFilter}
          mfOptionsFilters={mfOptionsFilters}
          handleOptionFilter={handleOptionFilter}
          clearAllFilters={clearAllFilters}
        />
      </MobileFilterPopup>
      <div className="grid grid-cols-4 gap-4 items-start mb-12">
        <div className="hidden lg:flex flex-col col-span-1 bg-white rounded-lg  ">
          <FilterView
            amcText={amcText}
            setAmcText={setAmcText}
            body={body}
            clearAmcFilter={clearAmcFilter}
            amcList={mfschemes?.amc}
            amcListOffset={amcListOffset}
            handleAmcFilter={handleAmcFilter}
            setAmcListOffset={setAmcListOffset}
            clearCategoryFilter={clearCategoryFilter}
            handleCategoryFilter={handleCategoryFilter}
            clearFundSizeFilter={clearFundSizeFilter}
            handleFundSizeFilter={handleFundSizeFilter}
            clearOptionsFilter={clearOptionsFilter}
            mfOptionsFilters={mfOptionsFilters}
            handleOptionFilter={handleOptionFilter}
            clearAllFilters={clearAllFilters}
          />
        </div>
        <div className="col-span-4 lg:col-span-3">
          <FundView
            body={body}
            title={'All Mutual Funds'}
            setBody={setBody}
            mfschemes={mfschemes?.results || []}
            limit={limit}
            total_results={mfschemes?.search_results || 0}
            currentPage={currentPage}
            handlePageChange={handleChange}
            isDataLoading={isLoading}
          />
        </div>
      </div>
    </>
  );
};

export default AllMFList;
