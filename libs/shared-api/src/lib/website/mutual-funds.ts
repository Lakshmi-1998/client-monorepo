import {  useMutation } from 'react-query';
import { publicApiInstance } from '../common/common';
// const PUBLIC_MUTUAL_FUND_SCHEMA = 'PUBLIC_MUTUAL_FUND_SCHEMA';

export interface IPublicMutualFundSchema {
  amc: string;
  amc_logo_url: string;
  amfi_code: string;
  mfu_scheme_code: string;
  scheme_name: string;
  mfu_fund_code: string;
  category: string;
  p2p_returns: {
    year_1: number | string;
    year_2: number | string;
    year_3: number | string;
    year_5: number | string;
    year_7: number | string;
    month_1: number | string;
    month_3: number | string;
    month_6: number | string;
    year_10: number | string;
    report_date: string;
    since_inception: number;
  };
  fund_size: number;
  mfu_div_option: string;
}

export interface Item {
  plan_name?: string;
  sub_category?: '1' | '2' | '3' | '4';
  category?: '1' | '2' | '3' | '4';
  id?: string;
  amc?: {
    name?: string;
    logo_url?: string;
  };
  return_average?: {
    report_date?: string | null;
    month_1?: string | null;
    month_3?: string | null;
    month_6?: string | null;
    year_1?: string | null;
    year_3?: string | null;
    year_5?: string | null;
    year_10?: string | null;
    inception?: string | null;
  } | null;
}

export async function fetchPublicMutualFundSchema() {
  const {
    data: { data },
  } = await publicApiInstance.post<{ data: IPublicMutualFundSchema[] }>(
    `https://api.corpcare.co.in/mfschemes/products-listing`
  );

  return data;
}

export function useGetPublicMutualSchema() {
  return useMutation(fetchPublicMutualFundSchema);
}
