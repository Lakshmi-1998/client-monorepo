
import { useMutation } from 'react-query';
import { clientApiInstance } from './common';

// Email Verification
async function sendEmailOtp(payload: { email: string,account_type:string }) {
  const data = await clientApiInstance.post(
    '/auth/email-verification/send-otp',
    payload
  );

  return data;
}
export function useSendEmailOtp() {
  return useMutation(sendEmailOtp);
}

async function sendSigninEmailOtp(payload: { email: string }) {
  const {
    data: { data },
  } = await clientApiInstance.post(`/auth/email-signin/send-otp`, payload);
  return data;
}

export function useSendSigninEmailOtp() {
  return useMutation(sendSigninEmailOtp);
}

async function verifyEmailOtp(payload: { email: string; otp: string,account_type?:string }) {
  const response = await clientApiInstance.post(
    '/auth/email-verification/verify-otp',
    payload
  );

  return response.data;
}
export function useVerifyEmailOtp() {
  return useMutation(verifyEmailOtp);
}

// Mobile Verification
async function sendMobileOtp(payload: { cc: string; mobile: number,account_type:string }) {
  const response = await clientApiInstance.post(
    `/auth/mobile-verification/send-otp`,
    payload
  );

  return response;
}
export function useSendMobileOtp() {
  return useMutation(sendMobileOtp);
}

async function verifyMobileOtp(payload: {
  cc: string;
  mobile: number | undefined;
  otp: number;
  account_type:string
}) {
  if (!payload.otp) {
    throw new Error('OTP entered is invalid! Please try again.');
  }

  // const respo = await axios.post(' http://localhost:7200/otp', payload);
  // const data = await axios.post("/auth/mobile-verification/verify-ot",payload)
  const response = await clientApiInstance.post(
    '/auth/mobile-verification/verify-otp',
    payload
  );
  return response?.data;
}
export function useVerifyMobileOtp() {
  return useMutation(verifyMobileOtp);
}
