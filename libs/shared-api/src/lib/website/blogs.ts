import { QueryFunctionContext, useQuery } from 'react-query';
import { cmsApiInstance } from './common';
import { IArticlesCard } from './types/shared';
const BLOGS_LISTING = 'BLOGS_LISTING';
const BLOGS_DETAILS = 'BLOGS_DETAILS';

export async function fetchBlogsListing({
  queryKey,
}: QueryFunctionContext<[string, number | undefined]>) {
  const [, page] = queryKey;
  const perPage = 12;
  const {
    data: { data, meta },
  } = await cmsApiInstance.get<{
    data: {
      attributes: IArticlesCard;
    }[];
    meta?: {
      pagination?: {
        page: number;
        pageSize?: number;
        pageCount?: number;
        total?: number;
      };
    };
  }>(
    `/articles?populate=deep,5&pagination[page]=${page}&pagination[pageSize]=${perPage}&pagination[withCount]=true`
  );
  return {
    pagination: meta?.pagination,
    blogs: data,
  };
}

export function useGetBlogsListing(page?: number) {
  return useQuery([BLOGS_LISTING, page], fetchBlogsListing);
}

export async function fetchBlogDetails({
  queryKey,
}: QueryFunctionContext<[string, string | undefined]>) {
  try {
    const [, slug] = queryKey;
    const {
      data: { data },
    } = await cmsApiInstance.get<{
      data: {
        attributes: IArticlesCard & { Blocks: any };
      }[];
    }>(`/articles?filters[slug]=${slug}&populate=deep,5`);
    return data[0]?.attributes;
  } catch (error: any) {
    return null;
  }
}

export function useGetFetchBlogDetails(slug?: string) {
  return useQuery([BLOGS_DETAILS, slug], fetchBlogDetails, {
    enabled: !!slug,
  });
}
