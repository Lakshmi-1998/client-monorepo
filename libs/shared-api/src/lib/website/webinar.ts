import { QueryFunctionContext, useQuery } from 'react-query';
import { cmsApiInstance } from './common';
import { IWebinarCard } from './types/block';
const WEBINAR_LISTING = 'WEBINAR_LISTING';
const WEBINAR_DETAILS = 'WEBINAR_DETAILS';

export async function fetchWebinarDetails({
  queryKey,
}: QueryFunctionContext<[string, string | undefined]>) {
  const [, slug] = queryKey;

  const {
    data: { data },
  } = await cmsApiInstance.get<{
    data: {
      attributes: IWebinarCard;
    }[];
  }>(`/webinars-data?filters[slug]=${slug}&populate=deep,5`);
  return data[0]?.attributes;
}

export function useGetWebinarDetails(slug?: string) {
  return useQuery([WEBINAR_DETAILS, slug], fetchWebinarDetails, {
    enabled: !!slug,
  });
}

export async function fetchWebinarsListing({
  queryKey,
}: QueryFunctionContext<[string, number | undefined, boolean | undefined]>) {
  const [, page, upcoming] = queryKey;
  const perPage = 12;

  const {
    data: { data, meta },
  } = await cmsApiInstance.get<{
    data: {
      attributes: IWebinarCard;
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
    `/webinars-data?pagination[page]=${page}&populate=deep,5&pagination[pageSize]=${perPage}&pagination[withCount]=true&filters[$and][0][Upcoming][$eq]=${upcoming}`
  );
  return { data, meta };
}

export function useGetWebinarsLisiting(page?: number, upcoming?: boolean) {
  return useQuery([WEBINAR_LISTING, page, upcoming], fetchWebinarsListing);
}
