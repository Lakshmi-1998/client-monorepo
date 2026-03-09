import { useEffect } from 'react';
import {
  ClientEmailVerificationFields,
  useSendEmailSignInOtp,
  useVerifySigninEmailOtp,
  fetchAccountData,
  fetchUserData,
} from '@corpcare/shared-api';
import { useRouter } from 'next/navigation';
import { Dispatch, SetStateAction, useState } from 'react';
import { toast } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import {
  sendOtpErrorMsg,
  sendOtpToEmailSuccessMsg,
  verifyOtpErrorMsg,
  notify,Routes
} from '@corpcare/shared-ui';
import OtpVerification from '../otp-verification-popup/otp-verification';
export const EmailOtpVerification = ({
  isEmailOtpOpen,
  setIsEmailOtpOpen,
  email,
  emailCountDown,
  restartEmailCount,
}: {
  isEmailOtpOpen: boolean;
  setIsEmailOtpOpen: Dispatch<SetStateAction<boolean>>;
  email: string;
  emailCountDown: number;
  restartEmailCount: () => void;
}) => {
  const { is_user_data_loading, is_account_data_loading } = useSelector(
    (store: {
      userReducer: {
        is_user_data_loading: boolean;
        is_account_data_loading: boolean;
      };
    }) => store.userReducer
  );
  const dispatch = useDispatch();
  const [otp, setOtp] = useState('');
  const router = useRouter();

  useEffect(() => {
    setOtp('');
  }, [isEmailOtpOpen]);

  const {
    mutate: verifyEmailAndOtp,
    isLoading: isVerificationIsInProgress,
    isSuccess: isVerificationSuccess,
  } = useVerifySigninEmailOtp();

  const { mutate: ResendOtp } = useSendEmailSignInOtp();

  const handleSendOtpAgain = () => {
    ResendOtp(
      {
        email: email,
      },
      {
        onSuccess() {
          setIsEmailOtpOpen(true);
          restartEmailCount();

          notify(toast, sendOtpToEmailSuccessMsg, 'success');
        },
        onError(error: unknown) {
          let errorMessage = sendOtpErrorMsg;

          if (error instanceof Error) {
            errorMessage = error.message;
          } else if (
            error &&
            typeof error === 'object' &&
            'response' in error
          ) {
            const responseError = error as {
              response: { data: { error: string } };
            };
            errorMessage = responseError.response.data.error || sendOtpErrorMsg;
          }

          notify(toast, errorMessage, 'error');
        },
      }
    );
  };

  const handleOtpVerification = (data: ClientEmailVerificationFields) => {
    const otp = Number(data?.otp);
    verifyEmailAndOtp(
      { email: data?.email, otp: otp },
      {
        onSuccess(data, variable, context) {
          dispatch(fetchAccountData());
          dispatch(fetchUserData());
          if (!is_user_data_loading && !is_account_data_loading) {
            router.push(Routes.dashboardRoute);
          }
          setIsEmailOtpOpen(false);
        },
        onError(error: unknown) {
          let errorMessage = verifyOtpErrorMsg;

          if (error instanceof Error) {
            errorMessage = error.message;
          } else if (
            error &&
            typeof error === 'object' &&
            'response' in error
          ) {
            const responseError = error as {
              response?: { data?: { error?: string } };
            };
            errorMessage =
              responseError.response?.data?.error || verifyOtpErrorMsg;
          }

          notify(toast, errorMessage, 'error');
        },
      }
    );
  };

  return (
    <OtpVerification
      isOpen={isEmailOtpOpen}
      onClose={() => setIsEmailOtpOpen(false)}
      email={email}
      otp={otp}
      setOtp={setOtp}
      isLoading={is_user_data_loading || is_account_data_loading}
      isVerifying={isVerificationIsInProgress}
      isVerified={isVerificationSuccess}
      countdown={emailCountDown}
      onResend={handleSendOtpAgain}
      onVerify={() => handleOtpVerification({ email, otp })}
    />
  );
};
