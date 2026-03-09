import { useMutation, useQuery, useQueryClient } from 'react-query';
import * as yup from 'yup';
import {
  AuthTokenDetails,
  clearAuthTokens,
  getAuthTokens,
  setAuthTokens,
} from './auth';
import { clientApiInstance, publicApiInstance } from './common';

export const nameField = yup
  .string()
  .matches(/^[aA-zZ\s]+$/, 'Please Enter only alphabets'); //regex for both small and capital letters with space for users like - V S Singh

export const mobileField = yup
  .string()
  .min(10, 'Please Enter valid Phone no.')
  .max(10, 'Please Enter valid Phone no.');

export const otpField = yup
  .string()
  .matches(/^[0-9]{6}$/, 'Must be exactly 6 digits');

// TYPES

// Signin Page

export const clientSigninFormSchema = yup.object({
  email: yup
    .string()
    .email('Please enter a valid email address')
    .required('Please enter your email address')
    .label('Email'),
  password: yup
    .string()
    .required('Please Enter Password')
    .min(8, 'Password is too short')
    .test(
      'isValidPass',
      'Password must be 8 character with at least (One UpperCase & One Symbol & One LowerCase & One Number)',
      (value: any, context: any) => {
        const hasUpperCase = /[A-Z]/.test(value);
        const hasNumber = /[0-9]/.test(value);
        const hasLowerCase = /[a-z]/.test(value);
        const hasSymbole = /["!"#$%&'()*+,-./:;<=>?@[\]^_`{|}~"]/.test(value);
        let validConditions = 0;
        const numberOfMustBeValidConditions = 4;
        const conditions = [hasUpperCase, hasLowerCase, hasNumber, hasSymbole];
        conditions.forEach((condition) =>
          condition ? validConditions++ : null
        );
        if (validConditions >= numberOfMustBeValidConditions) {
          return true;
        }
        return false;
      }
    ),
});

export type ClientSigninFields = yup.InferType<typeof clientSigninFormSchema>;

export const signInWithOtpSchema = yup.object().shape({
  email: yup
    .string()
    .email('Please enter a valid email address')
    .required('Please enter your email address')
    .label('Email'),
});

// profile

export interface User {
  id: string;
  first_name: string;
  last_name: string;
  is_admin: boolean;
  email: string;
  mobile: string;
  email_verified: boolean;
  mobile_verified: boolean;
  gender: string;
  birth_date: string | null;
  marital_status: string;
  newsletter_opt_in: boolean;
  designation: string | null;
  accounts: { id: string; status: 'active' }[];
  avatar_url?: string;
}

export const clientProfileSchema = yup.object({
  first_name: nameField
    .required()
    .label('Full name')
    .matches(
      /^[A-Za-z\s]{1,}[\.]{0,1}[A-Za-z\s]{0,}$/,
      'Name allow only spaces and letters'
    ),
  last_name: nameField
    .required()
    .label('Last name')
    .matches(
      /^[A-Za-z\s]{1,}[\.]{0,1}[A-Za-z\s]{0,}$/,
      'Last name allow only spaces and letters'
    ),
  email: yup.string().email().label('Email').required(),
  mobile: mobileField.label('Phone').required(),
  birth_date: yup.string().label('Date of birth').nullable(),
  gender: yup.string().label('Gender'),
  marital_status: yup.string().label('Marital Status'),
  designation: yup.string().label('Designation'),
});
export type ClientProfileFields = yup.InferType<typeof clientProfileSchema>;

export const clientSigninWithEmailOtpFormSchema = yup.object({
  email: yup.string().email().label('Email').required('Please enter email id'),
  otp: otpField.label('OTP').required('Please enter OTP'),
});
export type ClientSigninWithEmailOtpFields = yup.InferType<
  typeof clientSigninWithEmailOtpFormSchema
>;

// Verification
export const clientEmailVerificationFormSchema = yup.object({
  email: yup
    .string()
    .email('Please enter valid email id')
    .label('Email')
    .required('Please enter your email id'),
  otp: otpField.label('OTP').required('Please enter otp'),
});

export type ClientEmailVerificationFields = yup.InferType<
  typeof clientEmailVerificationFormSchema
>;

export const clientMobileVerificationFormSchema = yup.object({
  mobile: yup.string().label('Phone').required('Please enter mobile number'),
  otp: otpField.label('OTP').required('Please enter otp'),
});

export type ClientMobileVerificationFields = yup.InferType<
  typeof clientMobileVerificationFormSchema
>;

// Signup
const clientSignupFormSchema = yup.object({
  email: yup
    .string()
    .email('Please enter a valid email id')
    .required('Please enter your email id')
    .label('Email'),
  mobile_num: yup.string().label('Mobile Number'),
  entity_type: yup
    .string()
    .label('Entity type')
    .oneOf(
      ['advisory', 'distributor'],
      'Entity type can be advisory or distributary'
    )
    .required('Please select your entity type'),
});

export const individualSignupSchema = clientSignupFormSchema.shape({});
export type IndividualSignupFields = yup.InferType<
  typeof individualSignupSchema
>;

export const nonIndividualSignupSchema = clientSignupFormSchema.shape({
  company_name: yup.string().label('Company').required(),
  designation: yup.string().label('Designation').required(),
});
export type NonIndividualSignupFields = yup.InferType<
  typeof nonIndividualSignupSchema
>;

// QUERY KEYS
export const PROFILE_QUERY_KEY = 'PROFILE_QUERY_KEY';
export const ACCOUNT_INFO_KEY = 'ACCOUNT_INFO_KEY';

// API METHODS

// Refresh tokens
export async function refreshAuthToken() {
  const tokens = getAuthTokens();
  if (!tokens) {
    clearAuthTokens(clientApiInstance);
    throw new Error('You are not authenticated! Please login.');
  }
  const { access_token, refresh_token } = tokens;
  try {
    const res = await publicApiInstance.post<{ data: AuthTokenDetails }>(
      '/auth/refresh',
      {
        access_token,
        refresh_token,
      }
    );
    setAuthTokens(res.data.data, clientApiInstance);
    return res.data.data;
  } catch (error: any) {
    clearAuthTokens(clientApiInstance);
    throw new Error(error?.message || 'Something went wrong');
  }
}

async function signinClient(payload: any) {
  try {
    const {
      data: { data },
    } = await publicApiInstance.post<{ data: AuthTokenDetails }>(
      '/auth/signin',
      payload
    );
    setAuthTokens(data, clientApiInstance);

    clientApiInstance.defaults.headers.common['Authorization'] =
      'Bearer ' + data.access_token;

    return { success: true, data };
  } catch (error) {
    const message =
      error?.response?.data?.error ||
      error?.response?.data?.message ||
      'Sign in failed! Please try again';

    return { success: false, message };
  }
}
export function useSigninClient() {
  const queryClient = useQueryClient();

  return useMutation(async (payload: ClientSigninFields) => {
    await queryClient.resetQueries();
    return signinClient(payload);
  });
}

async function signinWithEmailOtpClient(
  payload: ClientSigninWithEmailOtpFields
) {
  const {
    data: { data },
  } = await publicApiInstance.post<{ data: AuthTokenDetails }>(
    '/auth/email-signin/verify-otp/',
    payload
  );

  setAuthTokens(data, clientApiInstance);

  clientApiInstance.defaults.headers.common['Authorization'] =
    'Bearer ' + data.access_token;

  return data;
}
export function useSigninWithEmailOtpClient() {
  const queryClient = useQueryClient();

  return useMutation(async (payload: ClientSigninWithEmailOtpFields) => {
    await queryClient.resetQueries();
    return signinWithEmailOtpClient(payload);
  });
}

//* SEND OTP WHEN USER SIGNIN FROM NEW DEVICE
async function sendEmailSignInOtp(payload: { email: string }) {
  try {
    const {
      data: { data },
    } = await publicApiInstance.post('/auth/email-signin/send-otp', payload);
    return { success: true, data };
  } catch (error) {
    const message =
      error?.response?.data?.error ||
      error?.response?.data?.message ||
      'Failed to Send OTP! Please try again.';

    return { success: false, message };
  }
}
export function useSendEmailSignInOtp() {
  return useMutation(sendEmailSignInOtp);
}

//* VERIFY OTP WHEN USER SIGNIN FROM NEW DEVICE

async function verifySigninEmailOtp(payload: { email: string; otp: number }) {
  const {
    data: { data },
  } = await publicApiInstance.post<{ data: AuthTokenDetails }>(
    '/auth/email-signin/verify-otp',
    payload
  );

  setAuthTokens(data, clientApiInstance);

  clientApiInstance.defaults.headers.common['Authorization'] =
    'Bearer ' + data.access_token;
  return data;
}

export function useVerifySigninEmailOtp() {
  return useMutation(verifySigninEmailOtp);
}

async function signupIndividual(payload: {
  email: string;
  mobile: number;
  cc_mobile: string;
  entity_type: string;
  password: string;
  email_verified: boolean;
  mobile_verified: boolean;
  account_type: string;
}) {
  const data: { data: any } = await publicApiInstance.post(
    '/auth/signup',
    payload
  );
  return data;
}
export function useSignupIndividual() {
  return useMutation(signupIndividual);
}

async function signupNonIndividual(payload: NonIndividualSignupFields) {}
export function useSignupNonIndividual() {
  return useMutation(signupNonIndividual);
}

// Profile

async function fetchProfile() {
  const isAuthenticated =
    !!clientApiInstance.defaults.headers.common['Authorization'];

  if (!isAuthenticated) {
    throw new Error('User is not authenticated!');
  }

  try {
    const {
      data: { data },
    } = await clientApiInstance.get<{ data: User }>('/auth/user');

    return data;
  } catch (error: any) {
    // console.error(error);
    throw new Error(error?.message || 'Something went wrong');
  }
}
export function useGetProfile() {
  return useQuery(PROFILE_QUERY_KEY, fetchProfile);
}

async function updateProfile(payload: ClientProfileFields) {
  const {
    data: { data },
  } = await clientApiInstance.put<{ data: User }>('/auth/user/', payload);
  return data;
}
export function useUpdateProfile(redirecting?: boolean) {
  const queryClient = useQueryClient();
  return useMutation(updateProfile, {
    onSuccess: () => {
      redirecting && queryClient.resetQueries(PROFILE_QUERY_KEY);
    },
  });
}

// Logout

export function useLogoutClient() {
  // const queryClient = useQueryClient();

  return () => {
    clearAuthTokens(clientApiInstance);
    // queryClient.resetQueries();
  };
}
//account info
export interface IAccountInfo {
  id: string;
  name: string;
  company_name: string | null;
  is_is_disclaimer_accepted: boolean;
  status: 'active' | string;
  entity_type: 'advisory' | 'distributor';
  account_type: 'individual' | 'non_individual';
  is_kyc_verified: boolean;
  kyc_verified_at: string | null;
  kyc_verified_by: string | null;
  pan_number: string | null;
  account_number: 'ACS22119615';
  kyc_status: 'verified' | 'pending' | 'submitted' | 'rejected';
}

async function getAccountInfoData() {
  const {
    data: { data },
  } = await clientApiInstance.get(`/account`);
  return data;
}

export function useGetAccountInfoData() {
  return useQuery('ACCOUNT_DETAILS', getAccountInfoData);
}

async function signinAdmin(payload: ClientSigninFields) {
  const {
    data: { data },
  } = await publicApiInstance.post<{ data: AuthTokenDetails }>(
    'admin/login',
    payload
  );
  setAuthTokens(data, clientApiInstance);
  // localStorage.setItem('role', 'admin');
  clientApiInstance.defaults.headers.common['Authorization'] =
    'Bearer ' + data.access_token;

  return data;
}

export function useSigninAdmin() {
  const queryClient = useQueryClient();

  return useMutation(async (payload: ClientSigninFields) => {
    await queryClient.resetQueries();
    return signinAdmin(payload);
  });
}

async function signinRelationshipManager(payload: ClientSigninFields) {
  const {
    data: { data },
  } = await publicApiInstance.post<{ data: AuthTokenDetails }>(
    '/auth/rel_manager/signin/',
    payload
  );

  setAuthTokens(data, clientApiInstance);

  clientApiInstance.defaults.headers.common['Authorization'] =
    'Bearer ' + data.access_token;

  return data;
}

export function useSigninRelationshipManager() {
  const queryClient = useQueryClient();

  return useMutation(async (payload: ClientSigninFields) => {
    await queryClient.resetQueries();
    return signinRelationshipManager(payload);
  });
}

//* INDIVIDUAL SIGN UP SCHEMAS

//? ENTITY TYPE SCHEMA

export const IndividualEntityTypeSchema = yup.object().shape({
  entity_type: yup
    .string()
    .label('Entity type')
    .oneOf(['advisory', 'distributory'])
    .required('Please Select Entity Type'),
});

export type TIndividualEntityTypeSchema = yup.InferType<
  typeof IndividualEntityTypeSchema
>;

//? EMAIL AND MOBILE SCHEMA

//* AUTH CHANGE PASSWORD

async function changePassword(payload: {
  old_password: string;
  new_password: string;
}) {
  const { data } = await clientApiInstance.post(
    '/auth/change-password',
    payload
  );
  return data;
}

export function useChangePassword() {
  return useMutation(changePassword);
}

//* FORGOT PASSWORD

async function forgotPasswordChange(payload: {
  verification_id: string;
  new_password: string;
}) {
  const { data } = await clientApiInstance.post(
    '/auth/forget-password/change-password',
    payload
  );
  return data;
}

export function useChangeForgotPassword() {
  return useMutation(forgotPasswordChange);
}

async function logOutUserThroughAPI(payload: any) {
  try {
    const { data } = await clientApiInstance.post(
      `/auth/logout?jwt=${payload.jwt}&refresh_token=${payload.refresh_token}`
    );
    return { success: true, data };
  } catch (error) {
    const message =
      error?.response?.data?.error ||
      error?.response?.data?.message ||
      'Failed to log out! Please try again.';

    return { success: false, message };
  }
}

export function useLogOutUserThroughAPI() {
  return useMutation(logOutUserThroughAPI);
}
