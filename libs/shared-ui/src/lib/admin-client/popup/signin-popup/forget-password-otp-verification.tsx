import { Dispatch, SetStateAction, useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { useSendForgotOtp, useVerifyForgotOtp } from '@corpcare/shared-api';
import {
  sendOtpErrorMsg,
  sendOtpToEmailSuccessMsg,
  verifyEmailSuccessMsg,
  notify,
  authLabels,
} from '@corpcare/shared-ui';
import OtpVerification from '../otp-verification-popup/otp-verification';

export const ForgotPasswordOtpVerification = ({
  isEmailOtpOpen,
  setIsEmailOtpOpen,
  email,
  verification_id,
  setVerificationId,
  setVerify,
  emailCountDown,
  restartEmailCount,
}: {
  isEmailOtpOpen: boolean;
  setIsEmailOtpOpen: Dispatch<SetStateAction<boolean>>;
  email: string;
  verification_id: string;
  setVerificationId: Dispatch<SetStateAction<string>>;
  setVerify: Dispatch<SetStateAction<boolean>>;
  emailCountDown: number;
  restartEmailCount: () => void;
}) => {
  const [otp, setOtp] = useState('');
  const { mutate: sendEmailOtp } = useSendForgotOtp();

  const { mutate: verifyEmailOtp, isLoading: isVerifyingEmailOtp } =
    useVerifyForgotOtp();

  useEffect(() => {
    setOtp('');
  }, [isEmailOtpOpen]);

  const handleEmailSendOtp = () => {
    if (!email) {
      throw new Error(authLabels.userNotAuthenticated);
    }
    sendEmailOtp(email, {
      onSuccess(data) {
        if (!data.success) {
          notify(toast, data.message, 'error');
          return;
        }
        restartEmailCount();
        setVerificationId(data?.data?.data.verification_id);
        notify(toast, sendOtpToEmailSuccessMsg, 'success');
      },
    });
  };

  const handleEmailFormSubmit = (data: { email: string; otp: string }) => {
    const NumberOtp = Number(data?.otp);
    const verificationData = {
      verification_id: verification_id,
      email: data?.email,
      otp: NumberOtp,
    };
    verifyEmailOtp(verificationData, {
      async onSuccess(data) {
        if (data?.msg === authLabels.invalidOtpEmail) {
          notify(toast, authLabels.invalidOtpEmailMessage, 'error');
        } else {
          notify(toast, verifyEmailSuccessMsg, 'success');
          setIsEmailOtpOpen(false);
          setVerify(true);
        }
      },
      onError(error: unknown) {
        let errorMessage = sendOtpErrorMsg;

        if (error instanceof Error) {
          errorMessage = error.message;
        } else if (error && typeof error === 'object' && 'response' in error) {
          const responseError = error as {
            response: { data: { error: string } };
          };
          errorMessage = responseError.response.data.error || sendOtpErrorMsg;
        }

        notify(toast, errorMessage, 'error');
      },
    });
  };
  return (
    <>
      <OtpVerification
        isOpen={isEmailOtpOpen}
        onClose={() => setIsEmailOtpOpen(false)}
        email={email}
        otp={otp}
        setOtp={setOtp}
        isLoading={false}
        isVerifying={isVerifyingEmailOtp}
        isVerified={false}
        countdown={emailCountDown}
        onResend={handleEmailSendOtp}
        onVerify={() => handleEmailFormSubmit({ email, otp })}
      />
    </>
  );
};
