'use client';
import { useGetFetchSlugPagesDetails } from '@corpcare/shared-api';
import Head from 'next/head';
import ErrorPage from 'next/error';
import { Layout } from '../components/blocks/Layout';
import BlockManager from '../components/shared/BlockManager';
import { useGlobal } from '@corpcare/shared-api';

export function Index() {
  const global = useGlobal();
  const { data, isLoading } = useGetFetchSlugPagesDetails('home-page');
  if (isLoading) {
    return (
      <div className="flex justify-center  items-center h-screen">
        <div role="status" className="relative">
          <svg
            aria-hidden="true"
            className="mr-2 w-8 h-8 text-white animate-spin  fill-brand"
            viewBox="0 0 100 101"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
              fill="currentColor"
            />
            <path
              d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
              fill="currentFill"
            />
          </svg>
          <span className="sr-only">Loading...</span>
        </div>
      </div>
    );
  }
  if (data === null) {
    return <ErrorPage statusCode={404} />;
  }
  return (
    <>
      <Head>
        <title>CorpCare – Financial Wellness</title>
        <meta
          name="description"
          content="Explore financial services with CorpCare – empowering your financial journey."
        />

        {/* Open Graph tags */}
        <meta property="og:title" content="CorpCare – Financial Wellness" />
        <meta
          property="og:description"
          content="Explore financial services with CorpCare – empowering your financial journey."
        />
        <meta
          property="og:image"
          content="https://corpcare-cms-assets-dev.s3.ap-south-1.amazonaws.com/disclosure_1_db17285444.jpg?updated_at=2025-03-13T06:37:36.116Z"
        />
        <meta property="og:url" content="https://www.corpcare.co.in/" />
        <meta property="og:type" content="website" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="CorpCare – Financial Wellness" />
        <meta
          name="twitter:description"
          content="Explore financial services with CorpCare – empowering your financial journey."
        />
        <meta
          name="twitter:image"
          content="https://corpcare-cms-assets-dev.s3.ap-south-1.amazonaws.com/disclosure_1_db17285444.jpg?updated_at=2025-03-13T06:37:36.116Z"
        />
      </Head>
      <Layout global={global} seo={data?.seo}>
        {data?.Blocks?.length !== 0 && <BlockManager blocks={data?.Blocks} />}
      </Layout>
    </>
  );
}

export default Index;
