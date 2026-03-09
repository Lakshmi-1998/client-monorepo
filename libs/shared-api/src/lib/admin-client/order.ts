import { QueryFunctionContext, useQuery, useMutation } from 'react-query';
import { Url } from 'url';
import { useGetProfile } from '../common/authentication';
import { clientApiInstance } from '../common/common';
import { OptionsProps } from './mutual-funds';
const LIST_ACCOUNTS_ORDER = 'LIST_ACCOUNTS_ORDER';
const GET_INVESTMENT_DATA = 'GET_INVESTMENT_DATA';
export type txn_type = 'PURCHASE' | 'REDEMPTION' | 'SIP' | 'STP' | 'SWP' | '';
export type type = 'NORMAL' | 'SYSTEMATIC' | 'SCHEDULED' | 'APPROVAL';
export type status =
  | 'DRAFT'
  | 'RM_REJECTED'
  | 'PENDING'
  | 'COMPLETED'
  | 'PAYMENT_PENDING'
  | 'PAYMENT_FAILED';

export const OrderTxnTypeOptions: OptionsProps[] = [
  { value: 'PURCHASE', label: 'PURCHASE' },
  { value: 'REDEMPTION', label: 'REDEMPTION' },
  { value: 'STP', label: 'SIP' },
  { value: 'SWP', label: 'SWP' },
  { value: 'SWITCH', label: 'SWITCH' },
];

export const OrderStatusOptions: OptionsProps[] = [
  { value: 'DRAFT', label: 'DRAFT' },
  { value: 'RM_REJECTED', label: 'RM REJECTED' },
  { value: 'PENDING', label: 'PENDING' },
  { value: 'COMPLETED', label: 'COMPLETED' },
  { value: 'PAYMENT_PENDING', label: 'PAYMENT PENDING' },
  { value: 'PAYMENT_FAILED', label: 'PAYMENT FAILED' },
];
export type IOrderItems = {
  id?: string;
  order_number?: string;
  status?: string;
  type?: string;
  txn_type?: string;
  product_type?: string;
  order_mode?: string;
  cart_id?: string;
  can_number?: string;
  can_holder_name?: string;
  created_at?: Date;
  completed_at?: Date | null;
  total_amount?: number | null;
};

export interface MFInterfaceWithoutGroup {
  amc_logo_url: string;
  units: number;
  xirr: number;
  scheme_name: string;
  avg_nav: number;
  created_at: string;
  fund_category: string;
  current_nav: number;
  updated_at: string;
  amfi_code: string;
  category: string;
  folio: string | null;
  id: string;
  invested_amount: number;
  folio_check_digit: string | null;
  investment_id: string;
  current_amount: number;
  outflow_date: string;
  exposure: number;
  account_id: string;
  returns_amount: number;
  internal: boolean;
  amc_name: string;
  returns: number;
  external: boolean;
  outflow_units: number;
  outflow_amount: number;
  p2p_returns: {
    year_1: number;
    year_2: number;
    year_3: number;
    year_5: number;
    year_7: number;
    month_1: number;
    month_3: number;
    month_6: number;
    year_10: number;
    report_date: string;
    since_inception: number;
  };
  purchase_allowed: string;
  redeem_allowed: string;
  switch_out_allowed: string;
}

export interface IInvestmentListDataSchema {
  amc_name: string;
  amc_level_invested_amt: number;
  amc_level_current_amt: number;
  amc_level_return_amt: number;
  exposure: number;
  data: MFInterfaceWithoutGroup[];
}

async function getListAllAccountsOrder({
  queryKey,
  signal,
}: QueryFunctionContext<
  [
    string,
    string,
    type | undefined,
    string | undefined,
    txn_type[] | undefined,
    status[] | undefined
  ]
>) {
  const [, accountId, type, can_number, txn_type, status] = queryKey;
  const {
    data: { data },
  } = await clientApiInstance.get<{
    data: {
      count?: number;
      next?: null;
      previous?: null;
      items?: IOrderItems[];
    };
  }>(
    `/accounts/${accountId}/orders/?type=${type}&can_number=${can_number}${
      txn_type?.length !== 0 && !!txn_type ? `&txn_type=${txn_type}` : ''
    }${status?.length !== 0 && !!status ? `&status=${status}` : ''}`,
    {
      signal,
    }
  );

  return data;
}

export function useGetListAllAccountsOrder(
  type?: type,
  can_number?: string,
  status?: status[],
  txn_type?: txn_type[]
) {
  const { data: profile } = useGetProfile();
  const accountId = profile?.accounts?.[0]?.id || '';
  return useQuery(
    [LIST_ACCOUNTS_ORDER, accountId, type, can_number, txn_type, status],
    getListAllAccountsOrder,
    {
      enabled: !!accountId && !!can_number && !!type,
    }
  );
}
export interface OrderItem {
  id?: string;
  created_at?: Date;
  updated_at?: Date;
  mf_scheme_id?: string;
  mf_scheme_name?: string;
  mf_scheme_logo_url?: null;
  amount?: string;
  mfu_order_sequence_no?: number;
  order?: string;
}
export interface IOrderDetails {
  id?: string;
  order_items?: OrderItem[];
  created_at?: Date;
  updated_at?: Date;
  created_by?: string;
  updated_by?: string;
  order_number?: string;
  product_type?: string;
  cart_id?: string;
  status?: string;
  primary_can_holder_name?: string;
  total_amount?: string;
  executed_at?: null;
  type?: string;
  txn_type?: string;
  can_number?: string;
  can_holder_name?: string;
  mfu_group_order_no?: string;
  mfu_net_banking_url?: Url;
  mfu_app_link_pri?: string;
  mfu_app_link_h1?: string;
  mfu_app_link_h2?: string;
  completed_at?: null;
  account?: string;
  can?: string;
}
async function getMutualFundOrderDetails({
  queryKey,
  signal,
}: QueryFunctionContext<[string, string, string | undefined]>) {
  const [, accountId, order_id] = queryKey;
  const {
    data: { data },
  } = await clientApiInstance.get<{
    data: IOrderDetails;
  }>(`/accounts/${accountId}/orders/${order_id}/`, {
    signal,
  });

  return data;
}

export function useGetMutualFundOrderDetails(order_id?: string) {
  const { data: profile } = useGetProfile();
  const accountId = profile?.accounts?.[0]?.id || '';
  return useQuery(
    [LIST_ACCOUNTS_ORDER, accountId, order_id],
    getMutualFundOrderDetails,
    {
      enabled: !!accountId && !!order_id,
    }
  );
}

async function getOrderList(payload: {
  transaction_type: string[];
  offset: number;
}) {
  const response = await clientApiInstance.post('/order', payload);
  return response?.data;
}

export function useGetOrderList() {
  return useMutation(getOrderList);
}

async function getOrderDetail(payload: { id: string }) {
  const response = await clientApiInstance.get('/order/' + payload.id);
  return response?.data;
}

export function useGetOrderDetail() {
  return useMutation(getOrderDetail);
}

async function redeemOrder(payload: {
  amfi_code: string;
  folio: string;
  folio_check_digit: string;
  volume_type: string;
  volume: number;
}) {
  const response = await clientApiInstance.post('/order/redeem', payload);
  return response?.data;
}

export function useRedeemOrder() {
  return useMutation(redeemOrder);
}

async function switchMFList(payload: { amfi_code: string }) {
  const response = await clientApiInstance.get(
    '/mfschemes/amfi/' + payload?.amfi_code
  );
  return response?.data;
}

export function useSwitchMFList() {
  return useMutation(switchMFList);
}

async function switchOrder(payload: {
  src_amfi_code: string;
  target_amfi_code: string;
  target_div_option: string;
  volume_type: string;
  volume: number;
  folio_no: string | number;
  folio_check_digit: string | number;
}) {
  const response = await clientApiInstance.post('/order/switch', payload);
  return response?.data;
}

export function useSwitchOrder() {
  return useMutation(switchOrder);
}

async function investmentData({
  queryKey,
}: QueryFunctionContext<[string, string]>) {
  const [, portfolioType] = queryKey;
  const {
    data: { data },
  } = await clientApiInstance.get<{
    data: {
      investment_analytics: any;
      investment_details: IInvestmentListDataSchema[];
    };
  }>(`/investment?portfolio=${portfolioType}`);

  return data;
}

export function useInvestmentData(portfolioType: string) {
  return useQuery([GET_INVESTMENT_DATA, portfolioType], investmentData);
}

async function investmentDetails(payload: { id: string; portfolio: string }) {
  const response = await clientApiInstance.get(
    '/investment/tranasaction/' + payload.id + '?portfolio=' + payload.portfolio
  );
  return response?.data;
}

export function useInvestmentDetails() {
  return useMutation(investmentDetails);
}
