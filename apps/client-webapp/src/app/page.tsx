'use client';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import Head from 'next/head';
import { useRouter } from 'next/navigation';
import {
  clientApiInstance,
  initAuth,
  refreshAuthToken,
  useSendEmailSignInOtp,
  useSigninClient,
  fetchAccountData,
  fetchUserData,
  useSendForgotOtp,
} from '@corpcare/shared-api';
import {
  SpinnerIcon,
  emailValidator,
  passwordValidator,
  preventFirstSpace,
  sendOtpErrorMsg,
  sendOtpToEmailSuccessMsg,
  signInErrorMsg,
  useCountdown,
  ZTextBox,
  notify,
  AuthLayout,
  authLabels,
  Routes,
  EmailOtpVerification,
  ForgotPasswordOtpVerification,
  ResetPassword,
} from '@corpcare/shared-ui';
import { useDispatch, useSelector } from 'react-redux';
import { AiOutlineMail, AiOutlineLock } from 'react-icons/ai';

interface userData {
  userReducer: {
    is_user_data_loading: boolean;
    is_account_data_loading: boolean;
  };
}

const Signin = () => {
  const router = useRouter();
  const [signInMode, setSignInMode] = useState<
    'email-pass' | 'email-otp' | 'email-forget'
  >('email-pass');
  const dispatch = useDispatch();
  const { is_user_data_loading, is_account_data_loading } = useSelector(
    (store: userData) => store.userReducer
  );
  const { mutate, isLoading: signinLoading } = useSigninClient();
  const [isEmailOtpOpen, setIsEmailOtpOpen] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({
    email: '',
    password: '',
  });
  const {
    mutate: SendOtp,
    isLoading: otpLoading,
    isSuccess: isSuccessSendEmailOtp,
  } = useSendEmailSignInOtp();
  const [emailCountDown, restartEmailCount] = useCountdown(
    isSuccessSendEmailOtp ? 30 : 0
  );

  useEffect(() => {
    const actionCode = localStorage.getItem('action_code') || '';
    if (actionCode === '500') {
      notify(toast, 'Your session has been expired.', 'error');
      localStorage.removeItem('action_code');
    }
  }, []);

  const handleSignin = (data) => {
    data['device_type'] = navigator.appVersion;
    data['email'] = data?.email?.toLocaleLowerCase();
    mutate(data, {
      onSuccess(res) {
        if (!res.success) {
          notify(toast, res.message, 'error');
          return;
        }
        initAuth(clientApiInstance, refreshAuthToken);
        dispatch(fetchAccountData());
        dispatch(fetchUserData());
        if (!is_user_data_loading && !is_account_data_loading) {
          router.push(Routes.dashboardRoute);
        }
      },
    });
  };

  const handleSendOtp = (data) => {
    SendOtp(
      {
        email: data?.email,
      },
      {
        onSuccess(res) {
          if (!res.success) {
            notify(toast, res.message, 'error');
            return;
          }
          setIsEmailOtpOpen(true);

          notify(toast, sendOtpToEmailSuccessMsg, 'success');
        },
      }
    );
  };

  const onChange = (e) => {
    const updatedValue = [authLabels.nEmail].includes(e.target.name)
      ? e.target.value.toLowerCase()
      : e.target.value;
    const errorMessage = [authLabels.nEmail].includes(e.target.name)
      ? emailValidator(e.target.value)
      : passwordValidator(e.target.value);
    setFormData((prevData) => ({
      ...prevData,
      [e.target.name]:
        typeof updatedValue === 'string'
          ? preventFirstSpace(updatedValue)
          : updatedValue,
    }));
    setErrors((prevErrors) => ({
      ...prevErrors,
      [e.target.name]: errorMessage,
    }));
  };

  const handleSubmit = (
    e: React.FormEvent,
    mode: 'email-pass' | 'email-otp' | 'email-forget'
  ) => {
    setSignInMode(mode);
    e.preventDefault();
    let hasError = false;
    const updatedErrors = {
      email: emailValidator(formData.email),
      password:
        mode === 'email-pass' ? passwordValidator(formData.password) : '',
    };
    for (const key in updatedErrors) {
      if (updatedErrors[key as keyof typeof errors]) {
        hasError = true;
      }
    }
    setErrors(updatedErrors);
    if (!hasError) {
      mode === 'email-pass'
        ? handleSignin(formData)
        : mode === 'email-otp'
        ? handleSendOtp(formData)
        : handleForgetSendOtp(formData);
    } else {
      return;
    }
  };

  const [isforgetEmailOtpOpen, setIsForgetEmailOtpOpen] = useState(false);
  const [verification_id, setVerificationId] = useState<any>('');
  const [verify, setVerify] = useState(false);
  const {
    mutate: forgetMutate,
    isLoading,
    isSuccess: isSuccessSendForgetEmailOtp,
  } = useSendForgotOtp();

  function handleForgetSendOtp(data) {
    forgetMutate(data?.email, {
      onSuccess(res) {
        console.log(res, 'ressss');
        if (!res.success) {
          notify(toast, res.message, 'error');
          return;
        }
        setVerificationId(res?.data?.data.verification_id || 0);
        setIsForgetEmailOtpOpen(true);
        notify(toast, sendOtpToEmailSuccessMsg, 'success');
      },
    });
  }

  const [forgetEmailCountDown, restartForgetEmailCount] = useCountdown(
    isSuccessSendForgetEmailOtp ? 30 : 0
  );

  return (
    <AuthLayout>
      <>
        <Head>
          <title>{authLabels.signin}</title>
        </Head>
        <form
          onKeyDown={(e) => {
            if (e.key === authLabels.enter) {
              e.preventDefault();
              handleSubmit(e, signInMode);
            }
          }}
        >
          <div className="space-y-3">
            <ZTextBox
              placeholder={authLabels.email}
              value={formData.email}
              onChange={onChange}
              name={authLabels.nEmail}
              icon={<AiOutlineMail className="text-gray-400" />}
              autoFocus
              error={errors.email}
            />

            <ZTextBox
              placeholder={authLabels.password}
              value={formData.password}
              onChange={onChange}
              name={authLabels.nPassword}
              type={authLabels.nPassword}
              icon={<AiOutlineLock className="text-gray-400" />}
              error={errors.password}
            />
          </div>
          <div className="mt-2 flex justify-end">
            <button
              className="
        text-sm text-brand font-semibold
        transition-all duration-300 ease-out
        hover:-translate-y-[2px]
        hover:text-brand/90 hover:underline
      "
              type="button"
              onClick={(e) => handleSubmit(e, 'email-forget')}
            >
              {isLoading ? (
                <SpinnerIcon className="w-6 h-6 text-white animate-spin fill-brand inline-flex " />
              ) : (
                authLabels.forgotPasswordqn
              )}
            </button>
          </div>
          <button
            disabled={
              signinLoading ||
              emailValidator(formData.email) !== '' ||
              passwordValidator(formData.password) !== '' ||
              is_user_data_loading ||
              is_account_data_loading
            }
            type="button"
            className="
          mt-6 w-full rounded-lg py-2.5 text-sm font-semibold text-white
          bg-brand
          shadow-md shadow-brand/25
          transition-all duration-300
        
          hover:shadow-lg hover:shadow-brand/40 hover:-translate-y-[1px]
          active:translate-y-0 cursor-pointer
        
          disabled:bg-brand/40
          disabled:text-white/70
          disabled:shadow-none
          disabled:cursor-not-allowed
          disabled:hover:translate-y-0
        "
            onClick={(e) => handleSubmit(e, 'email-pass')}
          >
            {signinLoading ||
            is_user_data_loading ||
            is_account_data_loading ? (
              <SpinnerIcon className="w-6 h-6 text-white animate-spin fill-brand inline-flex " />
            ) : (
              authLabels.signin
            )}
          </button>
          <div className="flex items-center my-6">
            <div className="flex-grow h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
            <span className="px-3 text-[10px] tracking-widest text-gray-400">
              {authLabels.or}
            </span>
            <div className="flex-grow h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
          </div>
          <div className="text-center">
            <button
              className="
      text-sm font-semibold text-brand self-center
      transition-all duration-300 ease-out
      hover:-translate-y-[2px]
      hover:text-brand/90 hover:underline   
    "
              type="button"
              onClick={(e) => handleSubmit(e, 'email-otp')}
            >
              {otpLoading ? (
                <SpinnerIcon className="w-4 h-4 text-white animate-spin fill-brand inline-flex " />
              ) : (
                authLabels.signinUsingOTP
              )}
            </button>
          </div>
        </form>

        <EmailOtpVerification
          isEmailOtpOpen={isEmailOtpOpen}
          setIsEmailOtpOpen={setIsEmailOtpOpen}
          email={formData.email}
          emailCountDown={emailCountDown}
          restartEmailCount={restartEmailCount}
        />
        <ForgotPasswordOtpVerification
          setIsEmailOtpOpen={setIsForgetEmailOtpOpen}
          isEmailOtpOpen={isforgetEmailOtpOpen}
          verification_id={verification_id}
          setVerificationId={setVerificationId}
          setVerify={setVerify}
          email={formData.email}
          emailCountDown={forgetEmailCountDown}
          restartEmailCount={restartForgetEmailCount}
        />
        <ResetPassword
          isOpen={verify}
          verification_id={verification_id}
          onClose={() => setVerify(false)}
        />
      </>
    </AuthLayout>
  );
};

export default Signin;
