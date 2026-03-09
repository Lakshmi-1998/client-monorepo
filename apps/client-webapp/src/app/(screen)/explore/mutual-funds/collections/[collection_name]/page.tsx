'use client';
import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  FilterIcon,
  exploreLabels,
  SearchIcon,
  MobileFilterPopup,
  FundView,
} from '@corpcare/shared-ui';
import { useGetMFCollections, useGetAMCList } from '@corpcare/shared-api';
import { BsArrowLeft } from 'react-icons/bs';
import { Filter } from 'lucide-react';

const nameObj = {
  large_mid_cap: 'Large & Mid Cap Funds',
  flexi_small_cap: 'Flexi & Small Cap Funds',
  elss: 'ELSS Funds',
  sectoral_thematic: 'Sectoral/Thematic Funds',
  equity_others: 'Others',
  liquid_fund: 'Liquid Funds',
  short_duration: 'Short Duration Funds',
  medium_long_duration: 'Medium & Long Duration Funds',
  gilt_fund: 'Gilt Funds',
  floater: 'Floater Funds',
  debt_others: 'Others',
  conservative_hybrid: 'Conservative Hybrid',
  balanced_advantage: 'Balanced Advantage',
  balanced_hybrid: 'Balanced Hybrid',
  aggresive_hybrid: 'Aggresive Hybrid',
  dynamic_asset_allocation: 'Dynamic Asset Allocation',
  multi_asset_allocation: 'Multi Asset Allocation',
  arbitrage_fund: 'Arbitrage Fund',
  equity_savings: 'Equity Savings',
  retirement_fund: 'Retirement Fund',
  recommended: 'Recommended Funds',
  index_fund: 'Index Fund',
  fund_of_funds: 'Fund of Funds',
  childrens_fund: "Children's Fund",
};

interface bodySchema {
  collection: string;
  limit: number;
  offset: number;
  sort_by_year: number | null;
  sort_by_order: string | null;
  fund_category: string[] | null;
  amc: string[] | null;
  fund_size: null | { start: number; end: number }[];
}

const fundSizeData = [
  {
    key: '1000',
    title: '&lt; 1,000 Crores',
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
  clearAllFilters,
  fundCategory,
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
    <div className="h-full flex flex-col bg-white/70 dark:bg-gray-900/60 shadow-2xl sm:rounded-3xl overflow-hidden border border-gray-200">
      <div className="sticky top-0 z-10 bg-gradient-to-r from-primaryColor/10 to-transparent border-b border-gray-200 dark:border-gray-700 px-4 py-3">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-primaryColor" />
          <h4 className="text-sm font-semibold text-primaryColor tracking-wide">
            {exploreLabels.filters}
          </h4>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8 custom-scroll">
        {fundCategory?.length > 0 && (
          <FilterSection
            title={exploreLabels.fundCategory}
            onClear={clearCategoryFilter}
          >
            <div className="space-y-3">
              {fundCategory.map((category, index) => (
                <CheckboxItem
                  key={`fundCategory-${index}`}
                  checked={body.fund_category?.includes(category)}
                  label={category}
                  onChange={() => handleCategoryFilter(category)}
                />
              ))}
            </div>
          </FilterSection>
        )}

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
          <div className="space-y-3 max-h-72 overflow-y-auto pr-1 mt-4">
            {newAmcList
              ?.sort((a, b) => a.localeCompare(b))
              ?.slice(0, amcListOffset)
              ?.map((amc) => (
                <CheckboxItem
                  key={amc}
                  checked={body.amc?.includes(amc)}
                  label={amc}
                  onChange={() => handleAmcFilter(amc)}
                />
              ))}
          </div>
          {newAmcList?.length > amcListOffset && (
            <button
              onClick={() => setAmcListOffset((prev) => prev + 7)}
              className="text-sm text-primaryColor hover:underline mt-2"
            >
              {exploreLabels.viewMore}
            </button>
          )}
        </FilterSection>
        <FilterSection
          title={exploreLabels.fundSize}
          onClear={clearFundSizeFilter}
        >
          <div className="space-y-3">
            {fundSizeData?.map((fundData, index) => {
              const isChecked = body.fund_size?.some(
                (val) =>
                  val.start === fundData.filterData.start &&
                  val.end === fundData.filterData.end
              );
              return (
                <CheckboxItem
                  key={`fundSize-${index}`}
                  checked={isChecked}
                  label={
                    <span
                      dangerouslySetInnerHTML={{ __html: fundData.title }}
                    />
                  }
                  onChange={(e) => handleFundSizeFilter(fundData.filterData, e)}
                />
              );
            })}
          </div>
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

const limit = 14;

const Collections = () => {
  const params = useParams();
  const collection_name = params?.collection_name as string;
  const [fundCategory, setFundCategory] = useState<string[] | null | undefined>(
    []
  );
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [showFilters, setShowFilters] = useState<boolean>(false);
  const [amcListOffset, setAmcListOffset] = useState(7);
  const [amcText, setAmcText] = useState<string>('');
  const { refetch } = useGetAMCList();
  const router = useRouter();

  useEffect(() => {
    refetch();
  }, [refetch]);

  const [body, setBody] = useState<bodySchema>({
    collection: '',
    limit: limit,
    offset: 0,
    sort_by_year: 1,
    sort_by_order: 'desc',
    amc: [],
    fund_size: [],
    fund_category: [],
  });

  const { mutate: getCollectionData, data, isLoading } = useGetMFCollections();

  useEffect(() => {
    if (collection_name) {
      getCollectionData(
        { ...body, collection: collection_name },
        {
          onSuccess(success) {
            setFundCategory(success?.fund_categories);
          },
        }
      );
    }
  }, [body, currentPage, collection_name, getCollectionData]);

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
      body.fund_category && body.fund_category.find((val) => val === category);
    if (isChecked) {
      setBody((val: bodySchema) => ({
        ...val,
        fund_category: [
          ...(val.fund_category as string[]).filter(
            (val2) => val2 !== category
          ),
        ],
        offset: 0,
      }));
    } else {
      setBody((val: bodySchema) => ({
        ...val,
        fund_category: [...(val.fund_category as string[]), category],
        offset: 0,
      }));
    }
    setCurrentPage(1);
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

  const handleChange = (value: number) => {
    setCurrentPage(value);
    setBody({ ...body, offset: (value - 1) * limit });
  };

  function clearAmcFilter() {
    setBody({ ...body, amc: [], offset: 0 });
    setCurrentPage(1);
  }

  function clearCategoryFilter() {
    setBody({ ...body, fund_category: [], offset: 0 });
    setCurrentPage(1);
  }

  function clearFundSizeFilter() {
    setBody({ ...body, fund_size: [], offset: 0 });
    setCurrentPage(1);
  }

  function clearAllFilters() {
    setBody({
      ...body,
      offset: 0,
      sort_by_year: 1,
      sort_by_order: 'desc',
      amc: [],
      fund_size: [],
      fund_category: [],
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
        className="lg:hidden w-24 mb-4 flex cursor-pointer items-center"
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
          amcList={data?.amc}
          amcListOffset={amcListOffset}
          handleAmcFilter={handleAmcFilter}
          clearAmcFilter={clearAmcFilter}
          setAmcListOffset={setAmcListOffset}
          clearCategoryFilter={clearCategoryFilter}
          handleCategoryFilter={handleCategoryFilter}
          clearFundSizeFilter={clearFundSizeFilter}
          handleFundSizeFilter={handleFundSizeFilter}
          clearAllFilters={clearAllFilters}
          fundCategory={fundCategory}
        />
      </MobileFilterPopup>
      
      <div className="grid grid-cols-4 gap-4 items-start mb-12">
        <div className="hidden lg:flex flex-col col-span-1 bg-white rounded-lg ">
          <FilterView
            amcText={amcText}
            setAmcText={setAmcText}
            body={body}
            clearAmcFilter={clearAmcFilter}
            amcList={data?.amc}
            amcListOffset={amcListOffset}
            handleAmcFilter={handleAmcFilter}
            setAmcListOffset={setAmcListOffset}
            clearCategoryFilter={clearCategoryFilter}
            handleCategoryFilter={handleCategoryFilter}
            clearFundSizeFilter={clearFundSizeFilter}
            handleFundSizeFilter={handleFundSizeFilter}
            clearAllFilters={clearAllFilters}
            fundCategory={fundCategory}
          />
        </div>
        <div className="col-span-4 lg:col-span-3">
          <FundView
            body={body}
            title={nameObj[collection_name]}
            setBody={setBody}
            mfschemes={data?.data || []}
            limit={limit}
            total_results={data?.total_results || 0}
            currentPage={currentPage}
            handlePageChange={handleChange}
            isDataLoading={isLoading}
          />
        </div>
      </div>
    </>
  );
};

export default Collections;
