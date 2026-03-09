import { useQuery } from 'react-query';
import { clientApiInstance } from './common';

const GET_ACCOUNT_DETAILS = 'GET_ACCOUNT_DETAILS';
const GET_CURRENT_USER_DETAILS = 'GET_CURRENT_USER_DETAILS';

//* ACCOUNT DETAILS API
export interface IAccountDetailsSchema {
  business_pan: null | string;
  kyc_verified: boolean;
  updated_at: null | string;
  cin: null | string;
  kyc_verified_at: null | string;
  gst: null | string;
  kyc_verified_by_id: null | string;
  business_entity_type: null | string;
  primary_rm_id: null | string;
  place_of_registration: null | string;
  secondary_rm_id: null | string;
  name: null | string;
  year_of_incorporation: null | string;
  created_by_id: null | string;
  id: string;
  kyc_status: string | null;
  updated_by_id: null;
  account_type: 'individual' | 'non_individual';
  created_at: null | string;
}

async function getAccountDetails() {
  const {
    data: { data },
  } = await clientApiInstance.get<{ data: IAccountDetailsSchema }>('/account');
  return data;
}

export function useGetAccountDetails() {
  return useQuery(GET_ACCOUNT_DETAILS, getAccountDetails);
}

//* USER DETAILS API

export interface IUserJourneySchema {
  level: string;
  status: 'completed' | 'pending';
}

export interface IUserDetailsSchema {
  id: string;
  marital_status: boolean | string | null;
  date_joined: string | null;
  is_active: boolean;
  account_id: string;
  avatar_url: string;
  last_active_at: null | string;
  user_journey: IUserJourneySchema[];
  account_type: 'individual' | 'non_individual';
  email: string | null;
  last_login: string;
  first_name: string | null;
  email_verified: boolean;
  newsletter_opt_in: boolean;
  created_at: string;
  last_name: string | null;
  mobile: number | string;
  entity_type: 'advisory' | 'distributory';
  designation: string | null;
  mobile_verified: boolean;
  is_admin: boolean;
  updated_at: string;
  birth_date: string | null;
  pan: string | null;
  is_rm: boolean;
  gender: string | null;
}

async function getCurrentUserDetails() {
  const {
    data: { data },
  } = await clientApiInstance.get<{ data: IUserDetailsSchema }>('/auth/user');
  return data;
}

export function useGetCurrentUserDetails() {
  return useQuery(GET_CURRENT_USER_DETAILS, getCurrentUserDetails);
}
