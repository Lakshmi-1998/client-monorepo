import { QueryFunctionContext, useQuery } from 'react-query';
import { cmsApiInstance } from './common';

const GET_PRESS_RELEASE_DATA = 'GET_PRESS_RELEASE_DATA';
export interface IPressReleaseSchema {
  title: string;
  url: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  image_url?: string;
}

async function fetchPressReleaseData({
  queryKey,
}: QueryFunctionContext<[string, number | undefined]>) {
  const [, pageNumber] = queryKey;
  const {
    data: { data, meta },
  } = await cmsApiInstance.get<{
    data: {
      attributes: IPressReleaseSchema;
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
    `/press-release-datas?populate=deep,5&pagination[page]=${pageNumber}&pagination[pageSize]=${10}&pagination[withCount]=true`,
    {
      params: {
        sort: 'createdAt:desc',
      },
    }
  );
  return {
    pagination: meta?.pagination,
    pressRelease: data,
  };
}

export const useGetPressReleaseData = (pageNumber?: number) => {
  return useQuery([GET_PRESS_RELEASE_DATA, pageNumber], fetchPressReleaseData);
};
