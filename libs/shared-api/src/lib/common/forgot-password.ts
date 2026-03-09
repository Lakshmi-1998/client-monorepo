import { clientApiInstance } from './common';
import { useMutation } from 'react-query';

import * as yup from 'yup';

export const changePasswordFormSchema = yup.object({
  current_password: yup.string().label('Current Password').required(),
  new_password: yup.string().label('New Password').required(),
  confirm_new_password: yup
    .string()
    .required()
    .label('Confirm New Password')
    .oneOf([yup.ref('new_password')], 'Passwords must match'),
});
export type ChangePasswordFields = yup.InferType<
  typeof changePasswordFormSchema
>;

export interface IsendOtpResponse {
  verification_id: string;
  msg: string;
}
async function sendForgotOpt(email: string) {
  try {
    const { data } = await clientApiInstance.post<{ data: IsendOtpResponse }>(
      `/auth/forget-password/send-otp?email=${email}`
    );
    return { success: true, data };
  } catch (error) {
    const message =
      error?.response?.data?.error ||
      error?.response?.data?.message ||
      'Failed to Send OTP! Please try again.';
    return { success: false, message };
  }
}

export function useSendForgotOtp() {
  return useMutation(sendForgotOpt);
}

async function verifyForgotOtp(payload: {
  email: string;
  otp: number;
  verification_id: string;
}) {
  const { data } = await clientApiInstance.post(
    '/auth/forget-password/verify-otp',
    payload
  );
  return data;
}

export function useVerifyForgotOtp() {
  return useMutation(verifyForgotOtp);
}

// forgot password
async function forgotPassword(payload: { email: string }) {
  const {
    data: { data },
  } = await clientApiInstance.post('/auth/forgot-password', payload);
  return data;
}

export function useForgotPassword() {
  return useMutation(forgotPassword);
}

// reset password
async function resetPassword(payload: {
  email: string;
  ticket: string;
  password: string;
}) {
  const {
    data: { data },
  } = await clientApiInstance.post<{ data: { message: string } }>(
    '/auth/reset-password',
    payload
  );
  return data;
}

export function useResetPassword() {
  return useMutation(resetPassword);
}

async function adminChangePassword(payload: ChangePasswordFields) {
  const {
    data: { data },
  } = await clientApiInstance.post<{ data: { message: string } }>(
    '/auth/user/change-password',
    payload
  );
  return data;
}

export function useAdminChangePassword() {
  return useMutation(adminChangePassword);
}
