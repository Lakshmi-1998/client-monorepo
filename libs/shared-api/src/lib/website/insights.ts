import { QueryFunctionContext, useQuery } from 'react-query';
import { cmsApiInstance, normalizeCmsImage } from './common';
import { CategoriesItem } from './types/block';
import { IInsightCard } from './types/shared';
const INSIGHTS_LISTING = 'INSIGHTS_LISTING';
const INSIGHT_DETAILS = 'INSIGHT_DETAILS';
const CATEGORIES_QUERY_KEY = 'CATEGORIES_QUERY_KEY';
const CATEGORY_DETAILS_QUERY_KEY = 'CATEGORY_QUERY_KEY';

export async function fetchInsightListing({ queryKey }: any) {
  const [, page, category, limit] = queryKey;
  const pageSize = limit;

  const {
    data: { data, meta },
  } = await cmsApiInstance.get<{
    data: {
      attributes: IInsightCard;
    }[];
    meta?: {
      pagination?: {
        page: number;
        pageSize?: number;
        pageCount?: number;
        total?: number;
      };
    };
  }>(`/insights`, {
    params: {
      sort: 'createdAt:desc',
      populate: {
        0:"category",
        1:"image"
      },
      pagination: { page, pageSize },
      filters: {
        category: { title: category },
      },
      // fields: ['title', 'image', 'createdAt', 'category', 'slug'],
    },
  });
  return {
    pagination: meta?.pagination,
    insights: data,
  };
}

export function useGetInsightListing(
  page?: number,
  category?: string,
  limit?: number
) {
  return useQuery(
    [INSIGHTS_LISTING, page, category, limit],
    fetchInsightListing
  );
}

export async function fetchInsightDetails({
  queryKey,
}: QueryFunctionContext<[string, string | undefined]>) {
  const [, slug] = queryKey;
  const {
    data: { data },
  } = await cmsApiInstance.get<{
    data: {
      attributes: IInsightCard;
    }[];
  }>(`/insights?populate=deep,5`, {
    params: {
      filters: {
        slug: slug,
      },
    },
  });
  return data[0]?.attributes;
}

export function useGetInsightDetails(slug?: string) {
  return useQuery([INSIGHT_DETAILS, slug], fetchInsightDetails, {
    enabled: !!slug,
  });
}

async function fetchAllCategories({ signal, queryKey }: QueryFunctionContext) {
  const [, pageSize, page] = queryKey;
  const {
    data: { data },
  } = await cmsApiInstance.get<{
    data: { id: number; attributes: CategoriesItem }[];
  }>('/categories', {
    signal,
    params: {
      fields: ['title'],
      populate: 'image',
      pagination: { page, pageSize },
    },
  });

  return data.map(({ id, attributes }) => ({
    id,
    ...attributes,
    image: normalizeCmsImage(attributes.image),
  }));
}

export function useGetAllGetCategories(pageSize = 16, page = 1) {
  return useQuery([CATEGORIES_QUERY_KEY, pageSize, page], fetchAllCategories);
}

async function fetchCategoryDetails({
  signal,
  queryKey,
}: QueryFunctionContext) {
  const [, categoryId] = queryKey;
  const {
    data: { data },
  } = await cmsApiInstance.get<{
    data?: { id?: number; attributes?: { title?: string } }[];
  }>(`/categories/`, {
    signal,
    params: {
      fields: ['title'],
      filters: {
        title: categoryId,
      },
    },
  });

  return data?.map(({ id, attributes }) => ({
    id,
    ...attributes,
  }))[0];
}

export function useGetCategoryDetails(categoryId: string) {
  return useQuery(
    [CATEGORY_DETAILS_QUERY_KEY, categoryId],
    fetchCategoryDetails
  );
}
