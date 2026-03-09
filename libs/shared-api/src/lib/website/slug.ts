import { QueryFunctionContext, useQuery } from 'react-query';
import { cmsApiInstance } from './common';
import { IHero, IWebinarCard, IStayTuned } from './types/block';
const SLUG_PAGES_DETAILS = 'SLUG_PAGES_DETAILS';
const WEBINAR_PAGE_DETAILS = 'WEBINAR_PAGE_DETAILS';
const BLOG_PAGE_DETAILS = 'BLOG_PAGE_DETAILS';
const INSIGHT_PAGE_DETAILS = 'INSIGHT_PAGE_DETAILS';
const PRESS_RELEASE_PAGE_DETAILS = 'PRESS_RELEASE_PAGE_DETAILS';
export async function fetchPageDetails({
  queryKey,
}: QueryFunctionContext<[string, string | undefined]>) {
  try {
    const [, slug] = queryKey;
    const {
      data: {
        data: { attributes },
      },
    } = await cmsApiInstance.get<{
      data: {
        attributes: {
          createdAt?: Date;
          updatedAt?: Date;
          seo?: any;
          Blocks?: any;
        };
      };
    }>(`${slug}?populate=deep,5`);
    return attributes;
  } catch {
    return null;
  }
}

export function useGetFetchSlugPagesDetails(slug?: string) {
  return useQuery([SLUG_PAGES_DETAILS, slug], fetchPageDetails, {
    enabled: !!slug,
  });
}

export async function fetchWebinarPageDetails({
  queryKey,
}: QueryFunctionContext<[string, string | undefined]>) {
  const [, slug] = queryKey;

  const {
    data: {
      data: { attributes },
    },
  } = await cmsApiInstance.get<{
    data: {
      attributes: {
        createdAt?: Date;
        updatedAt?: Date;
        publishedAt?: Date;
        Hero?: IHero;
        upcomingWebinars?: IWebinarCard;
        previousWebinars?: IWebinarCard;
        stayTuned?: IStayTuned;
        seo?: null;
      };
    };
  }>(`/${slug}?populate=deep,5`);
  return attributes;
}

export function useGetFetchWebinarPageDetails(slug?: string) {
  return useQuery([WEBINAR_PAGE_DETAILS, slug], fetchWebinarPageDetails);
}

export async function fetchBlogsPageDetails({
  queryKey,
}: QueryFunctionContext<[string, string | undefined]>) {
  const [, slug] = queryKey;

  const {
    data: {
      data: { attributes },
    },
  } = await cmsApiInstance.get<{
    data: {
      attributes: {
        createdAt?: Date;
        updatedAt?: Date;
        publishedAt?: Date;
        Blocks?: any;
        seo?: null;
      };
    };
  }>(`/${slug}?populate=deep,5`);
  return attributes;
}

export function useGetFetchBlogsPageDetails(slug?: string) {
  return useQuery([BLOG_PAGE_DETAILS, slug], fetchBlogsPageDetails);
}

export async function fetchInsightsPageDetails({
  queryKey,
}: QueryFunctionContext<[string, string | undefined]>) {
  const [, slug] = queryKey;

  const {
    data: {
      data: { attributes },
    },
  } = await cmsApiInstance.get<{
    data: {
      attributes: {
        createdAt?: Date;
        updatedAt?: Date;
        publishedAt?: Date;
        Blocks?: any;
        seo?: null;
      };
    };
  }>(`/${slug}?populate=deep,5`);
  return attributes;
}

export function useGetFetchInsightPageDetails(slug?: string) {
  return useQuery([INSIGHT_PAGE_DETAILS, slug], fetchInsightsPageDetails);
}

const fetchPressReleasePageData = async ({
  queryKey,
}: QueryFunctionContext<[string, string | undefined]>) => {
  const [, slug] = queryKey;
  const {
    data: {
      data: { attributes },
    },
  } = await cmsApiInstance.get<{
    data: {
      attributes: {
        createdAt?: Date;
        updatedAt?: Date;
        publishedAt?: Date;
        Blocks?: any;
        seo?: null;
      };
    };
  }>(`/${slug}?populate=deep,5`);
  return attributes;
};

export function useGetFetchPressReleasePageDetails(slug?: string) {
  return useQuery(
    [PRESS_RELEASE_PAGE_DETAILS, slug],
    fetchPressReleasePageData
  );
}
