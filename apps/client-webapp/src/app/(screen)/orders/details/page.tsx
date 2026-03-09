'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useGetOrderDetail } from '@corpcare/shared-api';
import {
  amountToCurrecyFormatter,
  fixNumberToTwoDecimal,
  customNumberFormatter,
  orderLabels,
} from '@corpcare/shared-ui';
import React from 'react';
import {
  Clock,
  CheckCircle,
  XCircle,
  Loader2,
  Landmark,
  CreditCard,
  Wallet,
  FileText,
  Calendar,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { BsArrowLeft } from 'react-icons/bs';
import { useSearchParams } from 'next/navigation';

const statusColor = {
  pending: '#8E8E8E',
  failed: '#EA4646',
  completed: '#2BA375',
};

const defaultOrderDetails = {
  transaction_status: orderLabels.completed,
  order_status_journey: [
    {
      stage_name: 'Order Initiated',
      stage_status: 'completed',
      stage_message: 'Your order has been successfully initiated.',
      stage_completion_time: '2026-03-04 10:00:00',
    },
    {
      stage_name: 'Payment Confirmed',
      stage_status: 'completed',
      stage_message: 'Payment has been received successfully.',
      stage_completion_time: '2026-03-04 10:05:00',
    },
    {
      stage_name: 'Allotted',
      stage_status: 'completed',
      stage_message: 'Units have been allotted to your account.',
      stage_completion_time: '2026-03-04 15:30:00',
    },
  ],
  rta_scheme_name: 'HDFC Flexi Cap Fund - Direct Plan - Growth',
  amc_logo_url:
    'https://upload.wikimedia.org/wikipedia/commons/8/8e/HDFC_Asset_Management_Company_Logo.png',
  amount: 100000,
  units: 2456.78,
  bank_name: 'HDFC Bank',
  bank_account_no: 1234567890,
  transaction_type_code: orderLabels.purchase,
  payment_mode: 'Net Banking',
  entity_order_id: 987654321,
  trg_rta_scheme_name: '',
  amc_name: 'HDFC AMC',
  value_date: '04-Mar-2026',
  price: 40.72,
};

const OrderDetails = () => {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');
  console.log('orderId', orderId);
  const router = useRouter();
  const [viewStatus, setViewStatus] = useState<string>('');
  const [orderDetails, setOrderDetails] = useState<{
    transaction_status: string;
    order_status_journey: {
      stage_message: string;
      stage_status: string;
      stage_name: string;
      stage_completion_time: string;
    }[];
    rta_scheme_name: string;
    amc_logo_url: string;
    amount: number;
    units: number;
    bank_name: string;
    bank_account_no: number;
    transaction_type_code: string;
    payment_mode: string;
    entity_order_id: number;
    trg_rta_scheme_name: string;
    amc_name: string;
    value_date: string;
    price: number;
  } | null>(null);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const { mutate: getOrderDetail } = useGetOrderDetail();
  // useEffect(() => {
  //   if (account_data?.account_type === 'non_individual') {
  //     router.push(Routes.dashboardRoute);
  //   }
  // }, [account_data, router]);

  useEffect(() => {
    const getOrderData = (orderId: string) => {
      // getOrderDetail(
      //   { id: orderId },
      //   {
      //     onSuccess(response) {
      //       if (response.data) {
      //         setOrderDetails(response.data);
      //       }
      //     },
      //   }
      // );
      setOrderDetails(defaultOrderDetails);
    };
    orderId && getOrderData(orderId as string);
  }, [getOrderDetail, orderId]);

  useEffect(() => {
    if (orderDetails && orderDetails?.transaction_status) {
      if (
        orderDetails?.transaction_status === orderLabels.processing &&
        orderDetails?.order_status_journey &&
        orderDetails?.order_status_journey.length > 0
      ) {
        setViewStatus(orderLabels.completed);
      } else {
        setViewStatus(orderDetails?.transaction_status);
      }
    }
  }, [orderDetails]);

  const [isHelpHovered, setIsHelpHovered] = useState(false);

  return (
    <>
      <div className="flex items-center gap-2 p-2">
        <button
          onClick={() => router.back()}
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          aria-label="Go back"
        >
          <BsArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-lg font-bold text-gray-800 dark:text-white">
            {orderLabels.orderDetails}
          </h1>
        </div>
      </div>
      <div>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {orderDetails ? (
              <>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="lg:col-span-2"
                >
                  <div className="bg-white backdrop-blur-sm rounded-3xl shadow-xl border border-gray-200/50 overflow-hidden hover:shadow-2xl transition-shadow">
                    <div className="relative p-4 border-b border-gray-200/50">
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div className="flex items-start gap-4 w-full sm:w-auto">
                          <div className="p-3 bg-white rounded-2xl shadow-md border border-gray-100 shrink-0">
                            <img
                              className="w-7 h-7 object-contain"
                              src={orderDetails?.amc_logo_url}
                              alt={orderDetails?.rta_scheme_name || 'AMC'}
                            />
                          </div>

                          <div className="min-w-0 flex-1">
                            <h3 className="text-sm font-bold text-gray-900 break-words">
                              {orderDetails?.rta_scheme_name}
                            </h3>

                            <span className="inline-flex items-center px-3 py-1 mt-1 rounded-full text-xs font-medium bg-brand/10 text-brand break-words">
                              {orderDetails?.transaction_type_code}
                            </span>
                          </div>
                        </div>
                        <div className="flex flex-col sm:items-end w-full sm:w-auto">
                          {orderDetails?.amount && (
                            <div className="flex justify-between sm:block w-full">
                              <p className="text-xs text-gray-500">
                                {orderLabels.amount}
                              </p>
                              <p className="text-sm font-bold text-gray-900 break-words">
                                ₹{amountToCurrecyFormatter(orderDetails.amount)}
                              </p>
                            </div>
                          )}
                          {orderDetails?.units && (
                            <div className="flex justify-between sm:block w-full mt-1">
                              <p className="text-xs text-gray-500">
                                {orderLabels.units}
                              </p>
                              <p className="text-sm font-semibold text-gray-900 break-words">
                                {fixNumberToTwoDecimal(orderDetails.units)}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="p-6">
                      <h2 className="text-sm font-semibold text-gray-900 mb-4 flex items-center gap-2">
                        <span className="w-1 h-5 bg-brand rounded-full"></span>
                        {orderLabels.details}
                      </h2>
                      <div className="hidden lg:grid grid-cols-3 gap-4">
                        <DetailCard
                          icon={<Landmark className="w-5 h-5 text-brand" />}
                          label={orderLabels.bankName}
                          value={orderDetails?.bank_name || '-'}
                        />
                        <DetailCard
                          icon={<CreditCard className="w-5 h-5 text-brand" />}
                          label={orderLabels.account}
                          value={orderDetails?.bank_account_no || '-'}
                        />
                        {orderDetails?.transaction_type_code ===
                          orderLabels.purchase && (
                          <DetailCard
                            icon={<Wallet className="w-5 h-5 text-brand" />}
                            label={orderLabels.paymentMethod}
                            value={orderDetails?.payment_mode || '-'}
                          />
                        )}
                        <DetailCard
                          icon={<FileText className="w-5 h-5 text-brand" />}
                          label={orderLabels.orderID}
                          value={orderDetails?.entity_order_id || '-'}
                        />
                        {orderDetails?.transaction_status ===
                          orderLabels.completed && (
                          <>
                            <DetailCard
                              icon={<Calendar className="w-5 h-5 text-brand" />}
                              label={orderLabels.allotmentDate}
                              value={orderDetails?.value_date}
                            />
                            <DetailCard
                              icon={<Calendar className="w-5 h-5 text-brand" />}
                              label={orderLabels.allotmentDateNAV}
                              value={customNumberFormatter(
                                orderDetails?.price || 0
                              )}
                            />
                          </>
                        )}
                        {orderDetails?.transaction_type_code ===
                          orderLabels.switch && (
                          <div className="col-span-2">
                            <DetailCard
                              icon={
                                <span className="text-brand text-lg">→</span>
                              }
                              label={orderLabels.targetFund}
                              value={orderDetails?.trg_rta_scheme_name}
                            />
                          </div>
                        )}
                      </div>
                      <div className="lg:hidden space-y-3">
                        <MobileDetail
                          label={orderLabels.bankName}
                          value={orderDetails?.bank_name}
                        />
                        <MobileDetail
                          label={orderLabels.account}
                          value={orderDetails?.bank_account_no}
                        />
                        {orderDetails?.transaction_type_code ===
                          orderLabels.purchase && (
                          <MobileDetail
                            label={orderLabels.paymentMethod}
                            value={orderDetails?.payment_mode}
                          />
                        )}
                        <MobileDetail
                          label={orderLabels.txnType}
                          value={orderDetails?.transaction_type_code}
                          capitalize
                        />
                        <MobileDetail
                          label={orderLabels.orderID}
                          value={orderDetails?.entity_order_id}
                        />
                        {orderDetails?.transaction_status ===
                          orderLabels.completed && (
                          <>
                            <MobileDetail
                              label={orderLabels.allotmentDate}
                              value={orderDetails?.value_date}
                            />
                            <MobileDetail
                              label={orderLabels.allotmentDateNAV}
                              value={customNumberFormatter(
                                orderDetails?.price || 0
                              )}
                            />
                          </>
                        )}
                      </div>
                      <div className="lg:hidden mt-4 pt-4 border-t border-gray-100 flex justify-between">
                        {orderDetails?.amount && (
                          <div>
                            <p className="text-xs text-gray-500">
                              {orderLabels.amount}
                            </p>
                            <p className="text-base font-bold text-gray-900">
                              ₹{amountToCurrecyFormatter(orderDetails.amount)}
                            </p>
                          </div>
                        )}
                        {orderDetails?.units && (
                          <div className="text-right">
                            <p className="text-xs text-gray-500">
                              {orderLabels.units}
                            </p>
                            <p className="text-base font-semibold text-gray-900">
                              {fixNumberToTwoDecimal(orderDetails.units)}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                    <motion.div
                      onHoverStart={() => setIsHelpHovered(true)}
                      onHoverEnd={() => setIsHelpHovered(false)}
                      className="bg-gradient-to-r from-gray-50 to-white p-6 border-t border-gray-200/50 flex items-center justify-between"
                    >
                      <span className="text-sm text-gray-600 flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-brand/10 flex items-center justify-center">
                          <span className="text-brand text-xs">?</span>
                        </span>
                        {orderLabels.haveQuestionAboutOrder}
                      </span>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setIsOpen(true)}
                        className="px-5 py-2 bg-brand text-white text-sm font-medium rounded-xl shadow-md hover:shadow-lg transition-all flex items-center gap-2"
                      >
                        {orderLabels.getHelp}
                        <motion.span
                          animate={{ x: isHelpHovered ? 3 : 0 }}
                          transition={{ type: 'spring', stiffness: 300 }}
                        >
                          <ArrowRight size={16} />
                        </motion.span>
                      </motion.button>
                    </motion.div>
                  </div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="lg:col-span-1"
                >
                  <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-200/50 p-6 hover:shadow-2xl transition-shadow">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-md font-bold text-gray-900">
                        {orderLabels.orderStatus}
                      </h2>
                      <StatusBadge
                        status={orderDetails?.transaction_status}
                        labels={orderLabels}
                      />
                    </div>
                    <div className="mt-2">
                      <AnimatePresence mode="wait">
                        {viewStatus === orderLabels.processing && (
                          <ProcessingView
                            key="processing"
                            orderDetails={orderDetails}
                            orderLabels={orderLabels}
                            setViewStatus={setViewStatus}
                          />
                        )}
                        {viewStatus === orderLabels.failed && (
                          <FailedView
                            key="failed"
                            orderDetails={orderDetails}
                            orderLabels={orderLabels}
                          />
                        )}
                        {viewStatus === orderLabels.completed && (
                          <CompletedView
                            key="completed"
                            orderDetails={orderDetails}
                            orderLabels={orderLabels}
                            statusColor={statusColor}
                          />
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </motion.div>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-3 p-12 flex items-center justify-center"
              >
                <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-12 flex flex-col items-center">
                  <Loader2 className="w-16 h-16 text-brand animate-spin" />
                  <p className="mt-4 text-gray-500">Loading order details...</p>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
      <HelpModal isOpen={isOpen} setIsOpen={setIsOpen} />
    </>
  );
};

export default OrderDetails;

const DetailCard = ({ icon, label, value }) => (
  <div className="bg-gray-50/80 rounded-xl p-4 border border-gray-100 hover:border-brand/30 transition-colors">
    <div className="flex items-start gap-3">
      <div className="mt-0.5">{icon}</div>
      <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className="text-sm font-medium text-gray-900 mt-1 break-all">
          {value}
        </p>
      </div>
    </div>
  </div>
);

interface MobileDetailProps {
  label: string;
  value?: string | number | null;
  capitalize?: boolean;
}

const MobileDetail = ({ label, value, capitalize }: MobileDetailProps) => (
  <div className="flex justify-between py-2 border-b border-gray-100 last:border-0">
    <span className="text-sm text-gray-500">{label}</span>
    <span
      className={`text-sm font-medium text-gray-900 ${
        capitalize ? 'capitalize' : ''
      }`}
    >
      {value || '-'}
    </span>
  </div>
);

const StatusBadge = ({ status, labels }) => {
  if (status === labels.processing) {
    return (
      <div className="flex items-center gap-1.5 px-3 py-1.5 bg-brand/10 rounded-full">
        <Clock className="w-4 h-4 text-brand" />
        <span className="text-xs font-medium text-brand">Open</span>
      </div>
    );
  }
  if (status === labels.completed) {
    return (
      <div className="flex items-center gap-1.5 px-3 py-1.5 bg-green-100 rounded-full">
        <CheckCircle className="w-4 h-4 text-green-600" />
        <span className="text-xs font-medium text-green-600">
          {labels.successful}
        </span>
      </div>
    );
  }
  if (status === labels.failed) {
    return (
      <div className="flex items-center gap-1.5 px-3 py-1.5 bg-red-100 rounded-full">
        <XCircle className="w-4 h-4 text-red-600" />
        <span className="text-xs font-medium text-red-600">
          {labels.unsuccessful}
        </span>
      </div>
    );
  }
  return null;
};

const ProcessingView = ({ orderDetails, orderLabels, setViewStatus }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className="text-center"
  >
    <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-brand/10 mb-4">
      <Clock className="w-12 h-12 text-brand" />
    </div>
    <p className="text-lg font-semibold text-gray-900">
      {orderDetails?.transaction_type_code === orderLabels.purchase &&
        orderLabels.paymentInitiated}
      {orderDetails?.transaction_type_code === orderLabels.redeem &&
        orderLabels.orderInitiated}
      {orderDetails?.transaction_type_code === orderLabels.switch &&
        orderLabels.orderInitiated}
    </p>
    <p className="text-sm text-gray-600 mt-2">
      {orderDetails?.transaction_type_code === orderLabels.purchase &&
        orderLabels.awaitingConfirmation}
      {orderDetails?.transaction_type_code === orderLabels.redeem &&
        `${orderLabels.awaitingAMCConfirmation} ${
          orderDetails?.amc_name || orderLabels.amc
        } ${orderLabels.toAcceptOrder}`}
      {orderDetails?.transaction_type_code === orderLabels.switch &&
        `${orderLabels.awaitingAMCConfirmation} ${
          orderDetails?.amc_name || orderLabels.amc
        } ${orderLabels.toAcceptOrder}`}
    </p>
    {orderDetails?.order_status_journey?.length > 0 && (
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setViewStatus(orderLabels.completed)}
        className="mt-6 px-5 py-2 bg-brand/10 text-brand font-medium rounded-xl hover:bg-brand/20 transition-colors"
      >
        {orderLabels.viewDetails} →
      </motion.button>
    )}
  </motion.div>
);

const FailedView = ({ orderDetails, orderLabels }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className="text-center"
  >
    <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-red-100 mb-4">
      <XCircle className="w-12 h-12 text-red-600" />
    </div>
    <p className="text-lg font-semibold text-gray-900">
      {orderDetails?.transaction_type_code} {orderLabels.failedMessage}
    </p>
    <p className="text-sm text-gray-600 mt-2">
      {orderDetails?.transaction_type_code === orderLabels.purchase
        ? orderLabels.refundMessage
        : `Your ${orderDetails?.transaction_type_code} order for ${orderDetails?.rta_scheme_name} is failed.`}
    </p>
  </motion.div>
);

const CompletedView = ({ orderDetails, orderLabels, statusColor }) => {
  const firstStage = orderDetails?.order_status_journey[0];
  const isPaymentPending =
    firstStage?.stage_message === orderLabels.paymentConfirmation &&
    firstStage?.stage_status === 'pending';

  if (isPaymentPending) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        className="text-center"
      >
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-brand/10 mb-4">
          <Clock className="w-12 h-12 text-brand" />
        </div>
        <p className="text-lg font-semibold text-gray-900">
          {orderDetails?.transaction_type_code === orderLabels.purchase &&
            orderLabels.orderInitiated}
          {orderDetails?.transaction_type_code === orderLabels.redeem &&
            orderLabels.orderInitiated}
          {orderDetails?.transaction_type_code === orderLabels.switch &&
            orderLabels.orderInitiated}
        </p>
        <p className="text-sm text-gray-600 mt-2">
          {orderDetails?.transaction_type_code === orderLabels.purchase &&
            `We are waiting for the order status from ${
              orderDetails?.amc_name || orderLabels.amc
            }`}
          {orderDetails?.transaction_type_code === orderLabels.redeem &&
            `${orderLabels.awaitingAMCConfirmation} ${
              orderDetails?.amc_name || orderLabels.amc
            } ${orderLabels.toAcceptOrder}`}
          {orderDetails?.transaction_type_code === orderLabels.switch &&
            `${orderLabels.awaitingAMCConfirmation} ${
              orderDetails?.amc_name || orderLabels.amc
            } ${orderLabels.toAcceptOrder}`}
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-5"
    >
      {orderDetails?.order_status_journey?.map((val, index) => {
        const isLast = index === orderDetails.order_status_journey.length - 1;
        return (
          <motion.div
            key={`orderStatusKey${index}`}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex gap-3"
          >
            <div className="flex flex-col items-center">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{
                  backgroundColor: statusColor[val?.stage_status] + '20',
                }}
              >
                <CheckCircle
                  className="w-4 h-4"
                  style={{ color: statusColor[val?.stage_status] }}
                />
              </div>
              {!isLast && (
                <div
                  className="w-0.5 h-12 mt-1 bg-gradient-to-b"
                  style={{
                    background: `linear-gradient(to bottom, ${
                      statusColor[val?.stage_status]
                    } 0%, #E5E7EB 80%)`,
                  }}
                />
              )}
            </div>
            <div className="flex-1 pb-4">
              <p
                className="text-sm font-semibold"
                style={{ color: statusColor[val?.stage_status] }}
              >
                {val?.stage_name}
              </p>
              {val?.stage_message && (
                <p className="text-xs text-gray-500 mt-0.5">
                  {val?.stage_message}
                </p>
              )}
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
};

import { Fragment } from 'react';
import {
  Dialog,
  DialogPanel,
  TransitionChild,
  Transition,
  DialogTitle,
} from '@headlessui/react';
import { AiOutlineClose, AiOutlineMail } from 'react-icons/ai';
import { HiOutlineSupport } from 'react-icons/hi';

const HelpModal = ({ isOpen, setIsOpen }) => {
  const supportEmail = orderLabels.supportEmail;

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog
        as="div"
        className="relative z-50"
        onClose={() => {
          return;
        }}
      >
        <TransitionChild
          as={Fragment}
          enter="ease-out duration-200"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-150"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/30 backdrop-blur-[1px]" />
        </TransitionChild>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <TransitionChild
              as={Fragment}
              enter="ease-out duration-200"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-150"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <DialogPanel className="w-full max-w-sm transform overflow-hidden rounded-xl bg-white shadow-xl transition-all border border-gray-200">
                {/* Header */}
                <div className="px-5 py-4 border-b border-gray-100 bg-white">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-brand/10">
                        <HiOutlineSupport className="w-5 h-5 text-brand" />
                      </div>
                      <div>
                        <DialogTitle className="text-base font-semibold text-gray-900">
                          {orderLabels.needHelp}
                        </DialogTitle>
                        <p className="text-xs text-gray-500">
                          {orderLabels.contactSupportTeam}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setIsOpen(false)}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <AiOutlineClose className="w-4 h-4 text-gray-500" />
                    </button>
                  </div>
                </div>
                <div className="px-5 py-5">
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-3">
                      <AiOutlineMail className="w-5 h-5 text-brand" />
                      <span className="text-sm font-medium text-gray-900">
                        {orderLabels.emailSupport}
                      </span>
                    </div>
                    <div className="p-4 rounded-lg bg-gray-50 border border-gray-200">
                      <Link
                        href={`mailto:${supportEmail}`}
                        className="text-sm text-brand font-medium hover:text-brand/80 transition-colors"
                      >
                        {supportEmail}
                      </Link>
                    </div>
                    <p className="text-xs text-gray-500 mt-2 text-center">
                      {orderLabels.responseSoon}
                    </p>
                  </div>
                </div>
                <div className="px-5 py-4 border-t border-gray-100 bg-gray-50/50">
                  <div className="flex gap-3">
                    <button
                      onClick={() => setIsOpen(false)}
                      className="flex-1 py-2.5 px-4 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium text-sm transition-colors"
                    >
                      {orderLabels.close}
                    </button>
                    <Link
                      href={`mailto:${supportEmail}`}
                      onClick={() => setIsOpen(false)}
                      className="flex-1 py-2.5 px-4 rounded-lg bg-brand  text-white font-medium text-sm text-center hover:text-white hover:bg-brand/90"
                    >
                      {orderLabels.emailNow}
                    </Link>
                  </div>
                </div>
              </DialogPanel>
            </TransitionChild>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};
