'use client';

import { Fragment, useEffect } from 'react';
import {
  Dialog,
  DialogPanel,
  DialogTitle,
  Transition,
  TransitionChild,
} from '@headlessui/react';
import { X } from 'lucide-react';
import {
  ZButton,
  ZTextBox,
  passwordChangeErrorMsg,
  passwordChangedSuccessMsg,
  authLabels,notify
} from '@corpcare/shared-ui';
import { AiOutlineLock } from 'react-icons/ai';
import {  useChangeForgotPassword } from '@corpcare/shared-api';
import { toast } from 'react-toastify';
import { yupResolver } from '@hookform/resolvers/yup';
import { Resolver, useForm } from 'react-hook-form';
import * as yup from 'yup';

export const passwordSchema = yup.object().shape({
  new_password: yup
    .string()
    .required('Please Enter Password')
    .min(8, 'Password is too short')
    .test(
      'isValidPass',
      'Password must be 8 character with at least (One UpperCase & One Symbol & One LowerCase & One Number)',
      (value: string) => {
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
  confirmpassword: yup
    .string()
    .required('Confirm Password Required')
    .oneOf([yup.ref('new_password'), null], 'Passwords must match'),
});

interface formData {
  new_password: string;
  confirmpassword: string;
}

export  function ResetPassword({ isOpen, onClose, verification_id }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    reset,
  } = useForm<formData>({
    resolver: yupResolver(passwordSchema) as unknown as Resolver<formData>,
    mode: 'onChange',
  });

  const { mutate, isLoading } = useChangeForgotPassword();

  useEffect(() => {
    if (isOpen) {
      reset({
        new_password: '',
        confirmpassword: '',
      });
    }
  }, [isOpen, reset]);

  function handleChangePassword(data) {
    delete data?.confirmpassword;
    data['verification_id'] = verification_id;
    mutate(data, {
      onSuccess() {
        notify(toast, passwordChangedSuccessMsg, 'success');
        onClose();
      },
      onError(error: unknown) {
        // captureException(authLabels.changePasswordFailed);

        const errorMessage =
          (error as { response?: { data?: { error?: string } } })?.response
            ?.data?.error ||
          (error as { error?: string })?.error ||
          passwordChangeErrorMsg;

        notify(toast, errorMessage, 'error');
      },
    });
  }

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={() => {}}>
        <TransitionChild
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" />
        </TransitionChild>

        <div className="fixed inset-0 flex items-end sm:items-center justify-center p-4 overflow-y-auto">
          <TransitionChild
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0 translate-y-8 sm:scale-95"
            enterTo="opacity-100 translate-y-0 sm:scale-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100 translate-y-0 sm:scale-100"
            leaveTo="opacity-0 translate-y-8 sm:scale-95"
          >
            <DialogPanel className="w-full max-w-md rounded-t-3xl sm:rounded-3xl bg-white border-t-8 border-t-brand shadow-2xl overflow-hidden ring-1 ring-brand/20">
              <div className="flex justify-between items-center px-5 py-4 border-b border-gray-100">
                <DialogTitle className="text-sm font-semibold text-gray-800">
                  {authLabels.resetPassword}
                </DialogTitle>
                <button
                  onClick={onClose}
                  className="text-red-600 hover:text-red-700 transition-transform hover:scale-110"
                >
                  <X size={20} />
                </button>
              </div>
              <form onSubmit={handleSubmit(handleChangePassword)}>
                <div className="px-5 py-6 s space-y-4">
                  <ZTextBox
                    placeholder={authLabels.password}
                    register={register}
                    name={authLabels.nNewPassword}
                    type={authLabels.nPassword}
                    icon={<AiOutlineLock className="text-gray-400" />}
                    error={errors?.new_password?.message?.toString()}
                    autoFocus
                  />
                  <ZTextBox
                    placeholder={authLabels.confirmPassword}
                    register={register}
                    name={authLabels.nconfirmPassword}
                    type={authLabels.nPassword}
                    icon={<AiOutlineLock className="text-gray-400" />}
                    error={errors?.confirmpassword?.message?.toString()}
                  />
                  <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4">
                    <ZButton
                      label={authLabels.updatePassword}
                      disabled={!isValid}
                      loading={isLoading}
                      onClick={handleSubmit}
                    />
                    <ZButton
                      label={authLabels.cancel}
                      bgColor="bg-red-600"
                      onClick={onClose}
                    />
                  </div>
                </div>
              </form>
            </DialogPanel>
          </TransitionChild>
        </div>
      </Dialog>
    </Transition>
  );
}
