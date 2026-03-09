'use client';

import { Fragment } from 'react';
import {
  Dialog,
  DialogPanel,
  DialogTitle,
  Transition,
  TransitionChild,
} from '@headlessui/react';
import { X, Mail, ShieldCheck } from 'lucide-react';
import OtpInput from 'react-otp-input';
import { ZButton } from '../../../components/zbutton/zbutton';
import { authLabels } from '../../utils/labels/auth-labels';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  email: string;
  otp: string;
  setOtp: (val: string) => void;

  isLoading: boolean;
  isVerifying: boolean;
  isVerified: boolean;

  countdown: number;
  onResend: () => void;
  onVerify: () => void;
}

export default function OtpVerification({
  isOpen,
  onClose,
  email,
  otp,
  setOtp,
  isLoading,
  isVerifying,
  isVerified,
  countdown,
  onResend,
  onVerify,
}: Props) {
  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={() => {return;}}>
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
                  {authLabels.emailVerification}
                </DialogTitle>
                <button
                  onClick={onClose}
                  className="text-red-600 hover:text-red-700 transition-transform hover:scale-110"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="px-5 py-6 text-center space-y-4">
                <p className="text-sm text-gray-500 leading-relaxed">
                  {authLabels.emailVerificationDescription}
                  <br />
                  <span className="font-semibold text-gray-800 flex items-center justify-center gap-2 mt-1">
                    <Mail size={20} /> {email}
                  </span>
                </p>
                {isLoading ? (
                  <div className="flex gap-2 justify-center">
                    {[...Array(6)].map((_, i) => (
                      <div
                        key={i}
                        className="w-10 h-10 rounded-xl bg-gray-200 animate-pulse"
                      />
                    ))}
                  </div>
                ) : (
            <div className="flex justify-center pt-4">
  <OtpInput
    value={otp}
    onChange={setOtp}
    numInputs={6}
    shouldAutoFocus
    containerStyle={{
      display: "flex",
      gap: "12px",
      justifyContent: "center",
    }}
    renderInput={(props) => (
      <input
        {...props}
        style={{ width: "2.3rem", height: "2.3rem", textAlign: "center" }}
        className="
          w-12 h-12
          text-center
          text-lg font-semibold
          rounded-xl
          border border-[#C29340]/60
          bg-white
          shadow-sm
          transition-all duration-200
          focus:outline-none
          focus:border-[#C29340]
          focus:ring-2 focus:ring-[#C29340]/40
          hover:border-[#C29340]
        "
      />
    )}
  />
</div>

                )}
                <div className="flex justify-center text-sm text-gray-500">
                  <ShieldCheck size={16} className="text-brand mr-1" />
                  {countdown <= 0 ? (
                    <span
                      onClick={onResend}
                      className="text-brand font-bold cursor-pointer hover:underline"
                    >
                      {authLabels.resendOtp}
                    </span>
                  ) : (
                    <span className="font-bold text-gray-700">
                      {authLabels.resendIn}: {countdown}s
                    </span>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4">
                  <ZButton
                    label={authLabels.verify}
                    disabled={otp.length < 6 || isVerified}
                    loading={isVerifying}
                    onClick={onVerify}
                  />
                  <ZButton
                    label={authLabels.cancel}
                    bgColor="bg-red-600"
                    onClick={onClose}
                  />
                </div>
              </div>
            </DialogPanel>
          </TransitionChild>
        </div>
      </Dialog>
    </Transition>
  );
}
