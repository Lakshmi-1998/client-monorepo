'use client';

import { type ReactElement } from 'react';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { authLabels } from '../utils/labels/auth-labels';

export const AuthLayout = ({
  children,
  heading,
  subHeading,
}: {
  children: ReactElement;
  heading?: string;
  subHeading?: string;
}) => {
  const pathName = usePathname();

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br 
                   from-indigo-50 via-white to-purple-50 px-4">
      <div className="w-full max-w-[980px] h-[560px] bg-white rounded-2xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">
        {/* LEFT PANEL */}
        <div className="hidden lg:flex flex-col justify-between px-8 py-8 bg-gradient-to-br from-black via-black to-[#C29340]">
          <p className="text-[15px] font-semibold leading-relaxed max-w-[320px] text-white tracking-wide">
            {authLabels.title} <br />
            <span className="text-[#EDEBFF]">{authLabels.subtitle}</span>
          </p>

          <div className="flex items-center justify-center">
              <motion.div
                className="relative w-full max-w-[360px]"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
              >
                <div className="relative h-64 bg-white/10 rounded-2xl border border-white/20 shadow-2xl overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />
                  <div className="relative p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-3 h-3 rounded-full bg-brandDark" />
                      <div className="w-3 h-3 rounded-full bg-brand" />
                      <div className="w-3 h-3 rounded-full bg-brandDark" />
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="h-8 bg-white/20 rounded-lg" />
                      <div className="h-8 bg-white/20 rounded-lg" />
                      <div className="h-8 bg-white/20 rounded-lg" />
                    </div>
                    <div className="h-32 mt-4 bg-white/10 rounded-xl" />
                  </div>
                </div>
              </motion.div>          
          </div>
          {/* Footer */}
          <div className="text-[12px] text-white/40">
          {authLabels.rightsReserved}
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="flex flex-col h-full px-6 sm:px-10 py-8 bg-white">
          {/* HEADER */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="flex items-center gap-2">
                {/* <span className="h-4 w-1 rounded-full bg-brand" /> */}
                <p className="text-sm font-semibold tracking-wide text-gray-800">
                  {heading ?? authLabels.welcomeTitle}
                </p>
              </div>
              <p className="mt-1.5 text-[11px] text-gray-500 leading-relaxed max-w-xs">
                {subHeading ?? authLabels.welcomeDescription}
              </p>
            </div>

            <img
            src="/images/corpcare-logo-black.png"
              alt="CorpCare"
              className="h-4 w-auto opacity-90"
            />
          </div>

          {/* FORM */}
          <div className="flex-1 flex flex-col">{children}</div>
        </div>
      </div>
    </div>
  );
};
