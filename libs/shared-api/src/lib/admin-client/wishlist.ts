import { clientApiInstance } from '../common/common';
import { useQuery, useMutation } from 'react-query';
import { addingFundInWishlistErrorMsg } from '../common/messages';
const GET_ALL_WISHLIST_ITEMS = 'GET_ALL_WISHLIST_ITEMS';
export interface IwishlistType {
  amc: string;
  amc_logo_url: string;
  amfi_code: string;
  mfu_scheme_code: string;
  scheme_name: string;
  mfu_div_option: string;
  mfu_fund_code: string;
  category: string;
  fund_category?: string | null;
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
  purchase_allowed: string;
}

async function getAllWishlistItems() {
  const {
    data: { data },
  } = await clientApiInstance.get<{ data: IwishlistType[] }>('/wishlist');
  return data;
}

export function useGetAllWishlistItems() {
  return useQuery(GET_ALL_WISHLIST_ITEMS, getAllWishlistItems);
}

async function deleteItemFromWishlist(amfi_code: any) {
  try {
    const { data } = await clientApiInstance.delete(`/wishlist/${amfi_code}`);

    return { success: true, data };
  } catch (error) {
    const message =
      error?.response?.data?.error ||
      error?.response?.data?.message ||
      'Failed to remove fund from wishlist.';

    return { success: false, message };
  }
}

export function useDeleteItemFromWishlist() {
  return useMutation(deleteItemFromWishlist);
}

async function addItemToWishlist(amfi_code: string) {
  try {
    const { data } = await clientApiInstance.post(`/wishlist/${amfi_code}`);
    return { success: true, data };
  } catch (error) {
    const message =
      error?.response?.data?.error ||
      error?.response?.data?.message ||
     addingFundInWishlistErrorMsg;

    return { success: false, message };
  }
}

export function useAddItemToWishlist() {
  return useMutation(addItemToWishlist);
}
