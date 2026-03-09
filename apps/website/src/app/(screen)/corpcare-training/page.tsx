'use client';
import { Layout } from '../../../components/blocks/Layout';
import ReactPaginate from 'react-paginate';
import classNames from 'classnames';
import InsightCard from '../../../components/shared/InsightCard';
import {
  useGetInsightListing,
  useGlobal,
} from '@corpcare/shared-api';
import { useEffect, useRef, useState } from 'react';
import { toast } from 'react-toastify';
import { Skeleton } from '@mui/material';
import { notify } from '@corpcare/shared-ui';
const loadingArr = [1, 2, 3, 4, 5, 6];
const Articles = () => {
  const global = useGlobal();
  const [trainingPageNumber, setTrainingPageNumber] = useState<number>(1);
  const insightRef = useRef<HTMLHeadingElement>(null!);

  const {
    data: trainingData,
    isLoading: istrainingLoading,
    isError,
  } = useGetInsightListing(trainingPageNumber, 'CorpCare Training', 6);
  useEffect(() => {

    if (isError) {
      notify(toast, 'Something went wrong! Please try again.', 'error');
    }
  }, [isError]);

  return (
    <Layout global={global}>
      <div className="container mx-auto lg:px-10 px-5 py-16 lg:py-[80px]">
        <div ref={insightRef}>
          <h3 className="px-4 lg:px-0 py-3 text-3xl mb-3 font-medium lg:font-semibold border-b lg:border-b-0 border-[#EDD5AB] bg-[#FFFDFA] lg:bg-transparent flex items-center justify-between">
            CorpCare Training
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5  place-items-center">
            {istrainingLoading ? (
              <>
                {loadingArr.map((no) => (
                  <div
                    key={no}
                    className="hover:shadow-md  cursor-pointer w-full lg:min-w-[350px] border-brandLight border rounded-md overflow-hidden"
                  >
                    <Skeleton
                      variant="rectangular"
                      width="100%"
                      height="235px"
                    />
                    <div className="flex h items-center gap-x-3 lg:gap-x-5 my-[0.875rem] px-2 lg:px-5 ">
                      <Skeleton
                        width="100%"
                        variant="text"
                        sx={{ fontSize: '0.9rem' }}
                      />
                      <Skeleton
                        width="100%"
                        variant="text"
                        sx={{ fontSize: '0.9rem' }}
                      />
                    </div>
                    <p
                      id="text"
                      className="text-[1.35rem] h-[82px]   lg:text-2xl mb-3 lg:mb-4 px-2 lg:px-5 border-t border-brandLight pt-3 lg:pt-4"
                    >
                      <Skeleton
                        width="100%"
                        variant="text"
                        sx={{
                          fontSize: '0.9rem',
                        }}
                      />
                      <Skeleton
                        width="100%"
                        variant="text"
                        sx={{
                          fontSize: '0.9rem',
                        }}
                      />
                    </p>
                    <div className="text-brand text-[0.875rem] lg:text-base px-2 lg:px-5 py-2">
                      <Skeleton
                        width="100%"
                        variant="text"
                        sx={{
                          fontSize: '0.9rem',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </>
            ) : (
              trainingData?.insights?.map(({ attributes }, index) => (
                <InsightCard data={attributes} key={index} />
              ))
            )}
            <ReactPaginate
              onPageChange={({ selected }) => {
                setTrainingPageNumber(selected + 1);
                insightRef.current.scrollIntoView(true);
              }}
              pageCount={trainingData?.pagination?.pageCount as number}
              containerClassName="flex items-center my-4 gap-4 text-base lg:text-lg capitalize col-span-1 md:col-span-2 lg:col-span-3 lg:justify-end justify-between px-4 pt-2"
              previousClassName={classNames(
                'bg-white rounded-md text-black',
                trainingData?.pagination?.total && trainingPageNumber <= 1
                  ? 'bg-brandLight cursor-not-allowed'
                  : 'hover:bg-brand bg-brand cursor-pointer hover:text-white'
              )}
              nextClassName={classNames(
                'bg-white rounded-md text-black',
                trainingData?.pagination?.pageCount &&
                  trainingPageNumber >= trainingData?.pagination?.pageCount
                  ? 'bg-brandLight cursor-not-allowed'
                  : 'hover:bg-brand bg-brand cursor-pointer hover:text-white'
              )}
              previousLabel={<button className="px-4 py-2">Previous</button>}
              nextLabel={<button className="px-4 py-2">Next</button>}
              previousLinkClassName={classNames(
                trainingData?.pagination?.total && trainingPageNumber <= 1
                  ? 'hover:text-black cursor-not-allowed'
                  : 'hover:text-white cursor-pointer'
              )}
              nextLinkClassName={classNames(
                trainingData?.pagination?.pageCount &&
                  trainingPageNumber >= trainingData?.pagination?.pageCount
                  ? 'hover:text-black cursor-not-allowed'
                  : 'hover:text-white cursor-pointer'
              )}
              pageClassName="lg:block hidden"
              breakLinkClassName="lg:block hidden"
              pageLinkClassName="bg-white rounded-md py-2 px-4 hover:bg-brand text-black hover:text-white lg:block hidden"
              activeLinkClassName="!bg-brand  hover:!text-white !text-white hover:!text-black"
            />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Articles;
