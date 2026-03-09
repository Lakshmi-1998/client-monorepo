/* eslint-disable no-extra-boolean-cast */
import { MouseEventHandler } from 'react';
import { QueryFunctionContext, useQuery, useMutation } from 'react-query';
import { useGetProfile } from '../common/authentication';
import { clientApiInstance } from '../common/common';
const MUTUAL_FUNDS_SCHEMES = 'MUTUAL_FUNDS_SCHEMES';
const MUTUAL_FUNDS_SCHEMES_DETAILS = 'MUTUAL_FUNDS_SCHEMES_DETAILS';
const MUTUAL_FUNDS_AMC_LIST = 'MUTUAL_FUNDS_AMC_LIST';
const CHECK_TRANSACTION_ELIGIBILITY = 'CHECK_TRANSACTION_ELIGIBILITY';
export interface OptionsProps {
  value: string;
  label: string;
}
interface IparamsInterface {
  [key: string]: any;
}
export const CategoryOptions: OptionsProps[] = [
  { value: '1', label: 'Equity' },
  { value: '2', label: 'DEBT' },
  { value: '3', label: 'Cash/Liquid/Money/Market' },
  { value: '4', label: 'Hybrid' },
];

export const PlanDividendOptions: OptionsProps[] = [
  { value: 'GR', label: 'Growth' },
  { value: 'DIV', label: 'Dividend' },
  { value: 'BO', label: 'Bonus' },
  { value: 'DVID', label: 'Daily Dividend' },
  { value: 'WDIV', label: 'Weekly Dividend' },
  { value: 'MDIV', label: 'Monthly Dividend' },
  { value: 'FDIV', label: 'Fortnightly Dividend' },
  { value: 'QDIV', label: 'Quarterly Dividend' },
  { value: 'HDIV', label: 'Half Yearly Dividend' },
  { value: 'ADIV', label: 'Annual Dividend' },
];

export const FundSizeOptions: OptionsProps[] = [
  { value: '0,1000', label: '< 1000 Crores' },
  { value: '1000,5000', label: '1,000 - 5,000 Crores' },
  { value: '5000,10000', label: '5,000 - 10,000 Crores' },
  { value: '10000,15000', label: '10,000 - 15,000 Crores' },
  { value: '15000,20000', label: '15,000 - 20,000 Crores' },
  { value: '20000,0', label: '> 20,000Crores' },
];
export const AvailabletoInvestOptions: OptionsProps[] = [
  { value: 'true', label: 'SIP' },
];

export interface p2pReturnSchema {
  year_1: string;
  year_2: string;
  year_3: string;
  year_5: string;
  year_7: string;
  month_1: string;
  month_3: string;
  month_6: string;
  year_10: null | string;
  report_date: string;
  scheme_code: string;
  since_inception: string;
}

export interface ImfScehmes {
  amc: string;
  amc_logo_url: string;
  amfi_code: string;
  crisil_scheme_code: string;
  scheme_name: string;
  mfu_fund_code: string;
  category: string;
  fund_category: string;
  p2p_returns: p2pReturnSchema;
}

export interface ICollectionResponseSchema {
  fund_categories: string[] | null;
  total_results: number;
  data: ImfScehmes[];
  amc: string[];
}

export interface IMutualFundsIndividualSchema {
  search_results: number;
  results: ImfScehmes[];
  amc: string[];
}

export async function getAllMutualFunds(paramObj: any) {
  const { data } = await clientApiInstance.post<{
    data?: IMutualFundsIndividualSchema;
  }>(`/mfschemes/listing`, paramObj);

  return data?.data;
}

export function UseGetAllMutualFunds() {
  return useMutation(getAllMutualFunds);
}

//*  MF COMPARE

export interface asset_class_composition {
  id: number;
  exposure: string;
  scheme_code: string;
  portfolio_date: string;
  security_class: string;
}

export interface fund_manager_detail {
  id: number;
  scheme_code: string;
  fund_manager_name: string;
  managed_from_date: string;
  managed_till_date: null | string;
}

export interface sector_holdings {
  id: number;
  rank: string;
  exposure: string;
  scheme_code: string;
  industry_name: string;
  portfolio_date: string;
}
export interface company_holdings {
  id: number;
  rank: number;
  exposure: string;
  scheme_code: string;
  company_name: string;
  portfolio_date: string;
}
export interface TopThreeFunds {
  amc_logo_url: string;
  p2p_returns: {
    year_1: string;
    year_2: string;
    year_3: string;
    year_5: string;
    year_7: string;
    month_1: string;
    month_3: string;
    month_6: string;
    year_10: null | string;
    report_date: string;
    scheme_code: string;
    since_inception: string;
  };
  scheme_name: string;
  amfi_code: string;
}

export interface IMFComparisonSchema {
  asset_class_composition: asset_class_composition[];

  mfu_fund_code: string;
  fund_category: string;
  isin_reinvest: string;
  nfo_allowed: string;
  mfu_div_option: string;
  p2p_returns: {
    year_1: string;
    year_2: string;
    year_3: string;
    year_5: string;
    year_7: string;
    month_1: string;
    month_3: string;
    month_6: string;
    year_10: string;
    report_date: string;
    scheme_code: string;
    since_inception: string;
  };
  category_average: {
    id: number;
    year_1: string;
    year_3: string;
    year_5: string;
    month_1: string;
    month_3: string;
    month_6: string;
    year_10: string;
    report_data: string;
    category_name: string;
    since_inception: string;
  };
  scheme_name: string;
  fund_manager: string;
  exit_load: string;
  redeem_allowed: string;
  is_recommended: boolean;
  fund_manager_detail: fund_manager_detail[];

  sector_holdings: sector_holdings[];

  category: string;
  benchmark_index: string;
  sip_frequency: string;
  sip_allowed: string;
  one_year_return: number;
  total_stock_sector: {
    id: number;
    scheme_code: string;
    total_stocks: string;
    total_sectors: string;
    portfolio_date: string;
  };
  company_holdings: company_holdings[];

  plan: string;
  min_investment: string;
  sip_minimum_amount: string;
  switch_out_allowed: string;
  fund_size: number;
  risk_ratios: {
    beta?: string | null;
    downside_capture_ratio?: null | string;
    id: number;
    information_ratio?: null | string;
    report_date?: string | null;
    scheme_code?: string | null;
    sharpe_ratio?: string | null;
    standard_deviation?: string | null;
    treynor_ratio?: string | null;
    upside_capture_ratio?: null | string;
  };
  scheme_nav: {
    id: number;
    nav?: number;
    nav_date?: string;
    scheme_code: string;
  };
  options: string;
  fund_type: string;
  start_date: string;
  switch_in_allowed: string;
  scheme_debtquants: {
    id: number;
    ytm: null | string;
    corpus_crs: string;
    corpus_date: string;
    scheme_code: string;
    scheme_name: string;
    expense_ratio: string;
    avg_tenor_years: null;
    m_duration_years: null;
    management_expense: null;
    portfolio_turnover: string;
  };
  amfi_code: string;
  amc: string;
  inception_date: string;
  end_date: string;
  stp_out_allowed: string;
  market_capitalization: {
    id: number;
    mid_cap: number;
    large_cap: number;
    small_cap: number;
    scheme_code: string;
    portfolio_date: string;
  };
  crisil_scheme_code: string;
  amc_logo_url: string;
  fund_isin: string;
  purchase_allowed: string;
  stp_in_allowed: string;
  mfu_scheme_code: string;
  isin_payout: string;
  swp_allowed: string;
  benchmark_returns: {
    year_1: string;
    year_2: string;
    year_3: string;
    year_5: string;
    year_7: string;
    month_1: string;
    month_3: string;
    month_6: string;
    year_10: string;
    report_date: string;
    scheme_code: string;
    since_inception: string;
  };
  top_3_funds: TopThreeFunds[];
  investment: null;
}

async function getCompareMf(payload: any) {
  const data = await clientApiInstance.post('/mfschemes/compare', payload);
  return data.data;
}

export function useGetMFCompareData() {
  return useMutation(getCompareMf);
}

//* ---------------------------------------------------------------------

//* MF COLLECTIONS

async function getMFcollectionData(paramObj: any) {
  const {
    data: { data },
  } = await clientApiInstance.post<{ data?: ICollectionResponseSchema }>(
    `/mfschemes/collection`,
    paramObj
  );
  return data;
}

export function useGetMFCollections() {
  return useMutation(getMFcollectionData);
}

async function getAMCList() {
  const {
    data: { data },
  } = await clientApiInstance.get<{ data: string[] }>('/mfschemes/amc/all');
  return data;
}

export function useGetAMCList() {
  return useQuery('GET_AMC_LIST', getAMCList);
}

async function getMutualFundSchemeDetails2({ mfId }: { mfId: string }) {
   try {
  const response = await clientApiInstance.get(`/mfschemes/${mfId}`);
  return { success: true, data:response?.data };
   } catch (error) {
    const message =
      error?.response?.data?.error ||
      error?.response?.data?.message 

    return { success: false, message };
  }

}

export function useGetMutualFundSchemeDetails2() {
  return useMutation(getMutualFundSchemeDetails2);
}

async function submitDirectPurchase(payload: any) {
  const response = await clientApiInstance.post('/order/purchase', payload);
  return response?.data;
}

export function useSubmitDirectPurchase() {
  return useMutation(submitDirectPurchase);
}

async function searchCommonFundsList(payload: {
  text: string;
  fundType: string;
}) {
   try {
  const response = await clientApiInstance.post(
    'mfschemes/search?scheme_name=' +
      payload.text +
      '&fundType=' +
      payload.fundType
  );
  return { success: true, data:response?.data }; } catch (error) {
    const message =
      error?.response?.data?.error ||
      error?.response?.data?.message 

    return { success: false, message };
  }
}

export function useSearchCommonFundsList() {
  return useMutation(searchCommonFundsList);
}

async function checkPurchaseOrder(payload: {
  amfi_code: string;
  transaction_type: string;
  volume_type: string;
  volume: number;
  div_option: string;
}) {
  const response = await clientApiInstance.post(
    '/mfschemes/check-threshold',
    payload
  );
  return response?.data;
}

export function useCheckPurchaseOrder() {
  return useMutation(checkPurchaseOrder);
}

export async function getAllRecommededMutualFunds(paramObj: any) {
  const { data } = await clientApiInstance.post<{
    data?: IMutualFundsIndividualSchema;
  }>(`/mfschemes/collection/recommended`, paramObj);

  return data?.data;
}

export function UseGetAllRecommededMutualFunds() {
  return useMutation(getAllRecommededMutualFunds);
}

//* SCHEME LIST FOR COMPARE FUND

interface IMFReponseSchema {
  amfi_code: string;
  amc: string;
  amc_logo_url: string;
  scheme_name: string;
  scheme_fund_size: string;
  fund_category: string;
  '1y_return': string;
  '3y_return': string;
  '5y_return': string;
  mfu_scheme_code: string;
  mfu_fund_code: string;
  category: string;
  plan: string;
}

async function getSchemeList(text: string) {
  const {
    data: { data },
  } = await clientApiInstance.post<{ data: IMFReponseSchema[] }>(
    `/mfschemes/search?scheme_name=${text}`
  );
  return data;
}

export function useGetSchemeList() {
  return useMutation(getSchemeList);
}

async function checkTransactionEligibility() {
  const {
    data: { data },
  } = await clientApiInstance.get<{ data: any }>('/order/check-eligibility');
  return data;
}

export function useCheckTransactionEligibility() {
  return useQuery(CHECK_TRANSACTION_ELIGIBILITY, checkTransactionEligibility);
}
