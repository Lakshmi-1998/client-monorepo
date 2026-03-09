// import { useEffect, useState } from 'react';
// import { toast } from 'react-toastify';
// import Router from 'next/router';
// import Link from 'next/link';
// import { useDispatch } from 'react-redux';
// import { useSelector } from 'react-redux';
// import {
//   WatingTransactionIcon,
//   CANaprovalPendingIcon,
//   ShoppingCartIcon,
//   amountToCurrecyFormatter,
//   NoContentIcon,
//   SpinnerIcon,
//   addToCartFailedErrorMsg,
//   directPurchaseFailedErrorMsg,
//   apiError,
//   invalidOrderAmountErrorMsg,
//   Routes,
//   exploreLabels,
//   isNotEmpty,
//   ZTextBox,
//   ZButton,
//   notify
// } from '@corpcare/shared-ui';
// import {
//   useSubmitDirectPurchase,
//   useAddItemTocart,
//   useCheckPurchaseOrder,
//   useCheckTransactionEligibility,
//   checkTransactionEligibility,
//   purchaseTransaction,
//   fetchCartData
// } from '@corpcare/shared-api';
// import RedeemURLMessage from '../../transaction/redeem-url-message';
// import FolioSelectModalFromMfDetails from './folio-select-modal-from-mfdetails';
// import InvestmentExitLoadModal from '../../investment/mf/investment-exit-load';

// interface investment {
//   amfi_code?: string;
//   scheme_name: string;
//   id: number;
//   amc_logo_url: string;
//   category: string;
//   fund_category: string;
//   current_amount: number;
//   invested_amount: number;
//   returns: number;
//   returns_amount: number;
//   units: number;
//   current_nav: number;
//   avg_nav: number;
//   xirr: string;
//   internal: string;
//   external: boolean;
// }

// interface userData {
//   userReducer: {
//     account_data: { account_type: string };
//   };
// }

// const PurchaseFromMfDetails = ({ schemeData }) => {
//   const { account_data } = useSelector((store: userData) => store.userReducer);
//   const [transactionEligibility, setTransactionEligibility] =
//     useState<string>('processing');
//   const [currenAction, setCurrentAction] = useState<{
//     schemeData: investment | null;
//     onClickFun: (e: string) => void;
//   }>({
//     schemeData: null,
//     onClickFun: () => {
//       return;
//     },
//   });
//   const [isOpen, setIsOpen] = useState(false);
//   const [paymentStatus, setPaymentStatus] = useState<number>(0);
//   const [amount, setAmount] = useState<number>(0);
//   const [showFolioOption, setShowFolioOption] = useState(false);
//   const [dividendOption, setDividendOption] = useState<string>('');
//   const [error, setError] = useState<string>('');
//   const [orderID, setOrderId] = useState<string>('');
//   const [planData, setPlanData] = useState(schemeData);
//   const [transactionType, setTransactionType] = useState('');
//   const [isDividendAvailable, setIsDividendAvailable] =
//     useState<boolean>(false);
//   const [showResponseData, setShowResponseData] = useState({
//     status: false,
//     otp_redirect_link: '',
//     order_id: '',
//   });

//   const dispatch = useDispatch();

//   useEffect(() => {
//     setError('');
//     setAmount(0);
//     setPaymentStatus(0);
//     setOrderId('');
//     closeURLMessage();
//     if (schemeData?.mfu_div_option) {
//       const mfuDivOption = schemeData?.mfu_div_option?.toLowerCase();
//       if (mfuDivOption === 'both') {
//         setIsDividendAvailable(true);
//       } else {
//         if (mfuDivOption === 'na') {
//           setDividendOption('N');
//         } else if (mfuDivOption === 'payout') {
//           setDividendOption('P');
//         } else if (mfuDivOption === 'reinvest') {
//           setDividendOption('R');
//         } else if (mfuDivOption === 'reinv') {
//           setDividendOption('R');
//         } else {
//           setDividendOption('N');
//         }
//         setIsDividendAvailable(false);
//       }
//     }
//   }, [schemeData?.id, schemeData?.mfu_div_option]);

//   const { mutate: submitDirectPurchase, isLoading: uploadLoadStatus } =
//     useSubmitDirectPurchase();

//   const { mutate: addItemTocart, isLoading: cartLoadStatus } =
//     useAddItemTocart();

//   const handleAmountChange = (e) => {
//     const regex = /^[0-9]*\.?[0-9]*$/;
//     if (e.target.value === '' || regex.test(e.target.value)) {
//       setAmount(e.target.value);
//     }
//   };

//   async function handleInvestment(schemeData, transactionType = 'P') {
//     try {
//       const result = await checkTransactionEligibility();

//       if (result.status === 'success') {
//         const data = {
//           scheme_code: isNotEmpty(schemeData.mfu_scheme_code)
//             ? schemeData.mfu_scheme_code
//             : '',
//           fund_code: isNotEmpty(schemeData.mfu_fund_code)
//             ? schemeData.mfu_fund_code
//             : '',
//           amount: isNotEmpty(amount) ? amount : 0,
//           unit: 0,
//         };

//         const purchaseResult = await purchaseTransaction(data);
//         if (purchaseResult.status === 'success') {
//           notify(
//             toast,
//             'Purchase transaction successful',
//             purchaseResult.status
//           );
//         } else {
//           notify(toast, 'Purchase transaction failed', 'error');
//         }
//       } else {
//         notify(toast, 'Not eligible for transaction.', 'error');
//       }
//     } catch {
//       notify(toast, 'Failed', 'error');
//     }
//   }


//   const investAmount = (currentData) => {
//     if (+amount > 0) {
//       if (isDividendAvailable && !dividendOption) {
//         setError('Please select dividend option.');
//         return;
//       }
//       submitDirectPurchase(
//         {
//           amfi_code: schemeData.id,
//           amount: +amount,
//           div_option: dividendOption,
//           folio_no: currentData?.selected_folio_number,
//           folio_check_digit: currentData?.selected_folio_check_digit,
//         },
//         {
//           onSuccess(response) {
//             if (response?.data) {
//               setPaymentStatus(1);
//               showPending();
//               setOrderId(response?.data?.order_id);
//               setShowResponseData({
//                 status: true,
//                 otp_redirect_link: response?.data?.otp_redirect_link || '',
//                 order_id: response?.data?.order_id || '',
//               });
//             }
//           },
//           onError(error: any) {
//             if (error?.response?.data?.error) {
//               showToastMessage('error', error.response.data.error);
//             } else if (error?.error) {
//               showToastMessage('error', error.error);
//             } else {
//               showToastMessage('error', directPurchaseFailedErrorMsg);
//             }
//           },
//         }
//       );
//     } else {
//       setError(invalidOrderAmountErrorMsg);
//     }
//   };

//   const showPending = () => {
//     setTimeout(() => {
//       setPaymentStatus(2);
//     }, 15000);
//   };

//   const addToCart = (currentData) => {
//     if (+amount > 0) {
//       if (isDividendAvailable && !dividendOption) {
//         setError('Please select dividend option.');
//         return;
//       }
//       addItemTocart(
//         {
//           amfi_code: schemeData.id,
//           amount: +amount,
//           div_option: dividendOption,
//           folio_no: currentData?.selected_folio_number,
//           folio_check_digit: currentData?.selected_folio_check_digit,
//         },
//         {
//           onSuccess(response) {
//             if (response?.status === 'success') {
//               setPaymentStatus(4);
//               dispatch(fetchCartData());
//             }
//           },
//           onError(error: any) {
//             let errorMessage = addToCartFailedErrorMsg;
//             if (
//               error?.response?.data?.error &&
//               typeof error.response.data.error === 'string'
//             ) {
//               errorMessage = error.response.data.error;
//             } else if (error?.error && typeof error.error === 'string') {
//               errorMessage = error.error;
//             }
//             showToastMessage('error', errorMessage);
//           },
//         }
//       );
//     } else {
//       setError(invalidOrderAmountErrorMsg);
//     }
//   };

//   const { mutate: checkPurchaseOrder, isLoading: checkOrderLoadStatus } =
//     useCheckPurchaseOrder();
//   const verifyOrderAmount = (typeFor: string, currentData) => {
//     if (+amount > 0) {
//       if (isDividendAvailable && !dividendOption) {
//         setError('Please select dividend option.');
//         return;
//       }
//       setError('');
//       checkPurchaseOrder(
//         {
//           amfi_code: schemeData.id,
//           transaction_type: 'B',
//           volume_type: 'A',
//           volume: +amount,
//           div_option: dividendOption,
//         },
//         {
//           onSuccess(response) {
//             if (response?.data && response?.data?.valid === false) {
//               setError(response?.data?.msg || 'Invalid amount');
//             } else if (response?.data && response?.data?.valid === true) {
//               if (typeFor === 'P') {
//                 investAmount(currentData);
//               } else if (typeFor === 'A') {
//                 addToCart(currentData);
//               }
//             } else {
//               setError('Please enter a valid amount.');
//             }
//           },
//           onError(error: any) {
//             let errorMessage = apiError; 
//             if (
//               error?.response?.data?.error &&
//               typeof error.response.data.error === 'string'
//             ) {
//               errorMessage = error.response.data.error;
//             } else if (error?.error && typeof error.error === 'string') {
//               errorMessage = error.error;
//             }
//             showToastMessage('error', errorMessage);
//           },
//         }
//       );
//     } else {
//       setError(invalidOrderAmountErrorMsg);
//     }
//   };

//   const closeURLMessage = () => {
//     setShowResponseData({
//       status: false,
//       otp_redirect_link: '',
//       order_id: '',
//     });
//   };

//   const {
//     data: eligibilityData,
//     isLoading: checkingEligibility,
//     refetch,
//   } = useCheckTransactionEligibility();
//   useEffect(() => {
//     refetch();
//   }, [refetch]);

//   useEffect(() => {
//     if (account_data?.account_type === 'non_individual') {
//       setTransactionEligibility('allowed');
//     } else {
//       if (eligibilityData) {
//         if (eligibilityData?.eligible) {
//           setTransactionEligibility('allowed');
//         } else {
//           if (eligibilityData?.criteria_level) {
//             if (!eligibilityData?.criteria_level?.kyc_verified) {
//               setTransactionEligibility('kyc_verified');
//             } else if (!eligibilityData?.criteria_level?.can_present) {
//               setTransactionEligibility('can_present');
//             } else if (!eligibilityData?.criteria_level?.can_approved) {
//               setTransactionEligibility('can_approved');
//             } else if (!eligibilityData?.criteria_level?.dob_exist) {
//               setTransactionEligibility('dob_not_present');
//             }
//           }
//         }
//       }
//     }
//   }, [eligibilityData]);

//   const showToastMessage = (type, message) => {
//     notify(toast, message, type);
//   };

//   return (
//     <div
//       className={
//         'w-full relative  bg-white rounded-2xl shadow-lg shadow-gray-100/50'
//       }
//     >
//       {checkingEligibility ? (
//         <div className="p-4 lg:p-6 flex items-center justify-center h-full">
//           <SpinnerIcon className="w-24 h-24 text-white animate-spin fill-brand" />
//         </div>
//       ) : (
//         <>
//           {transactionEligibility === 'processing' ? (
//             <div className="p-4 lg:p-6 flex flex-col items-center justify-center mb-10">
//               <NoContentIcon className="w-60" />
//               <h4 className="text-primaryColor text-lg lg:text-xl text-center">
//                 {exploreLabels.serverDown}&nbsp;
//                 <Link
//                   href="mailto:support@corpcare.co.in"
//                   className="text-brand"
//                 >
//                   {exploreLabels.supportEmail}
//                 </Link>
//                 &nbsp;
//                 {exploreLabels.forAnyQueries}
//               </h4>
//             </div>
//           ) : (
//             ''
//           )}
//           {transactionEligibility === 'kyc_verified' ? (
//             <div className="p-4 lg:p-6 flex flex-col items-center justify-center mb-10">
//               <NoContentIcon className="w-60" />
//               <h4 className="text-primaryColor text-lg lg:text-xl text-center">
//                 {exploreLabels.kycPending}
//               </h4>
//             </div>
//           ) : (
//             ''
//           )}
//           {transactionEligibility === 'can_present' ? (
//             <div className="p-4 lg:p-6 flex flex-col items-center justify-center mb-10">
//               <NoContentIcon className="w-60" />
//               <h4 className="text-primaryColor text-lg lg:text-xl text-center">
//                 {exploreLabels.completeCanProcess}
//               </h4>
//               <Link
//                 className="text-base lg:text-lg text-center text-brand underline mt-2"
//                 href="/profile/my-can"
//               >
//                 {exploreLabels.goToMyCan}
//               </Link>
//             </div>
//           ) : (
//             ''
//           )}
//           {transactionEligibility === 'can_approved' ? (
//             <div className="p-4 lg:p-6 flex flex-col items-center justify-center mb-10">
//               <NoContentIcon className="w-60" />
//               <h4 className="text-primaryColor text-lg lg:text-xl text-center">
//                 {exploreLabels.completeCanProcess}
//               </h4>
//               <Link
//                 className="text-base lg:text-lg text-center text-brand underline mt-2"
//                 href="/profile/my-can"
//               >
//                 {exploreLabels.goToMyCan}
//               </Link>
//             </div>
//           ) : (
//             ''
//           )}

//           {transactionEligibility === 'dob_not_present' ? (
//             <div className="p-4 lg:p-6 flex flex-col items-center justify-center mb-10">
//               <NoContentIcon className="w-60" />
//               <h4 className="text-primaryColor text-lg lg:text-xl text-center">
//                 {exploreLabels.updateDob}
//               </h4>
//               <Link
//                 className="text-base lg:text-lg text-center text-brand underline mt-2"
//                 href="/profile/user-details"
//               >
//                 {exploreLabels.goToMyProfile}
//               </Link>
//             </div>
//           ) : (
//             ''
//           )}

//           {transactionEligibility === 'allowed' ? (
//             <>
//               {paymentStatus === 0 ? (
//                 <div className="p-4 lg:p-6 space-y-3">
//                   <h1 className="text-sm  font-semibold text-gray-800">
//                     {exploreLabels.oneTimeInvestment}
//                   </h1>
//                   <p className="text-xs  text-gray-500 mt-1">
//                     {exploreLabels.netBankingOnly}
//                   </p>
//                   <div className="flex items-center gap-4">
//                     {schemeData?.amc_logo_url && (
//                       <div className="flex-shrink-0 p-3 bg-gradient-to-br from-gray-50 to-white border border-gray-100 rounded-xl shadow-sm">
//                         <img
//                           src={schemeData.amc_logo_url}
//                           alt="AMC"
//                           className="w-9 h-9 object-contain"
//                         />
//                       </div>
//                     )}

//                     <div className="flex flex-col justify-center min-h-[48px]">
//                       <h3 className="font-semibold text-gray-800 group-hover/link:text-brand transition-colors line-clamp-2 text-sm leading-snug">
//                         {schemeData?.scheme_name}
//                       </h3>
//                     </div>
//                   </div>

//                   <div className="mt-8">
//                     <ZTextBox
//                       value={amount}
//                       onChange={handleAmountChange}
//                       label={exploreLabels.investedAmount}
//                     />
//                     {planData?.selected_folio_number && (
//                       <div className="flex justify-between mt-2">
//                         <h4> {exploreLabels.currentFolioNumber}</h4>
//                         <h4>{planData?.selected_folio_number}</h4>
//                       </div>
//                     )}
//                     {isDividendAvailable && (
//                       <>
//                         <h4 className="text-sm lg:text-sm my-4 font-medium">
//                           {exploreLabels.chooseDividendOption}
//                         </h4>
//                         <div className="flex items-center justify-start gap-6">
//                           <div className="flex items-center">
//                             <input
//                               id="dividendOption1"
//                               type="radio"
//                               name="dividendOption"
//                               value="P"
//                               className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
//                               onChange={(e) => setDividendOption('P')}
//                               checked={dividendOption === 'P'}
//                             />
//                             <label
//                               htmlFor="dividendOption1"
//                               className="ml-2 text-sm font-medium text-gray-900 dark:text-gray-300"
//                             >
//                               {exploreLabels.payout}
//                             </label>
//                           </div>
//                           <div className="flex items-center">
//                             <input
//                               id="dividendOption2"
//                               type="radio"
//                               name="dividendOption"
//                               value="R"
//                               className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
//                               onChange={(e) => setDividendOption('R')}
//                               checked={dividendOption === 'R'}
//                             />
//                             <label
//                               htmlFor="dividendOption2"
//                               className="ml-2 text-sm font-medium text-gray-900 dark:text-gray-300"
//                             >
//                               {exploreLabels.reinvest}
//                             </label>
//                           </div>
//                         </div>
//                       </>
//                     )}

//                     {error && <p className="FieldError py-2">&nbsp;{error}</p>}
//                     {schemeData?.transaction_allowed &&
//                       schemeData?.transaction_allowed === 'N' && (
//                         <p className="FieldError pb-2">
//                           {exploreLabels.purchaseNotAllowed}
//                         </p>
//                       )}
//                   </div>
//                   <div className="w-full flex flex-col items-center space-y-3">
//                     <ZButton
//                       disabled={
//                         uploadLoadStatus ||
//                         cartLoadStatus ||
//                         checkOrderLoadStatus ||
//                         schemeData?.transaction_allowed === 'N'
//                       }
//                       onClick={() => {
//                         setTransactionType('P');
//                         setIsOpen(true);
//                         setCurrentAction({
//                           schemeData: schemeData,
//                           onClickFun: handleInvestment,
//                         });
//                       }}
//                       label={exploreLabels.invest}
//                       loading={uploadLoadStatus}
//                     />
//                     <ZButton
//                       disabled={
//                         uploadLoadStatus ||
//                         cartLoadStatus ||
//                         checkOrderLoadStatus ||
//                         schemeData?.transaction_allowed === 'N'
//                       }
//                       onClick={() => {
//                         setTransactionType('A');
//                         setIsOpen(true);
//                         setCurrentAction({
//                           schemeData: schemeData,
//                           onClickFun: handleInvestment,
//                         });
//                       }}
//                       bgColor="bg-black"
//                       label={exploreLabels.addToCart}
//                       loading={cartLoadStatus}
//                     />
//                   </div>
//                 </div>
//               ) : (
//                 ''
//               )}
//               {paymentStatus === 1 ? (
//                 <>
//                   <div className="p-4 lg:p-6 flex justify-between border-b border-lighterBorder">
//                     <p className="text-base lg:text-lg text-primaryColor">
//                       {exploreLabels.amountPayable}
//                     </p>
//                     <p className="text-base lg:text-lg font-semibold text-primaryColor">
//                       ₹{amountToCurrecyFormatter(amount)}
//                     </p>
//                   </div>
//                   <div className="mt-6 px-4 lg:px-6 flex items-start">
//                     {schemeData.amc_logo_url ? (
//                       <img
//                         src={schemeData?.amc_logo_url}
//                         alt={'AMC'}
//                         className="w-7"
//                       />
//                     ) : (
//                       ''
//                     )}
//                     <p className="ml-2 text-sm lg:text-base text-primaryColor">
//                       {schemeData?.scheme_name || ''}
//                     </p>
//                   </div>
//                   <div className="item-center px-4 lg:px-6 pb-6">
//                     <div className="flex item-center justify-center mt-12">
//                       <WatingTransactionIcon className="w-20 lg:w-28 h-20 lg:h-28" />
//                     </div>
//                     <p className="text-base lg:text-lg mt-10 font-bold text-center">
//                       {exploreLabels.pleaseWaitTransaction}
//                     </p>
//                     <p className="text-sm lg:text-base mt-2 text-center">
//                       {exploreLabels.dontClickBack}
//                     </p>
//                   </div>
//                 </>
//               ) : (
//                 ''
//               )}
//               {paymentStatus === 2 ? (
//                 <div className="p-4 lg:p-6">
//                   <h4 className="text-lg lg:text-2xl text-primaryColor">
//                     {exploreLabels.orderStatus}
//                   </h4>
//                   <div className="flex items-start mt-4">
//                     {schemeData.amc_logo_url ? (
//                       <img
//                         src={schemeData.amc_logo_url}
//                         alt={'AMC'}
//                         className="w-7"
//                       />
//                     ) : (
//                       ''
//                     )}
//                     <p className="ml-2 text-sm lg:text-base text-primaryColor">
//                       {schemeData.scheme_name}
//                     </p>
//                   </div>
//                   <div className="item-center mt-10 lg:mt-10">
//                     <div className="flex item-center justify-center">
//                       <div className="border border-lighterBorder rounded-full p-2">
//                         <CANaprovalPendingIcon />
//                       </div>
//                     </div>
//                     <p className="text-base lg:text-lg mt-8 font-bold text-center">
//                       {exploreLabels.paymentPending}
//                     </p>
//                     <p className="text-xs lg:text-sm text-center mt-2 text-secondaryColor">
//                       {exploreLabels.paymentPendingMessage}
//                     </p>
//                   </div>
//                   <div className="flex w-full flex-col items-center mt-8 lg:mt-4">
//                     <Link
//                       className="Button w-full uppercase text-center text-sm lg:text-base"
//                       href={`/orders/details/order-details?orderId=${orderID}`}
//                     >
//                       {exploreLabels.checkDetails}
//                     </Link>
//                     <Link
//                       className="text-brand mt-2 text-sm lg:text-base"
//                       onClick={() => Router.push(Routes.dashboardRoute)}
//                       href="dashboard"
//                     >
//                       {exploreLabels.dashboard}
//                     </Link>
//                   </div>
//                 </div>
//               ) : (
//                 ''
//               )}
//               {paymentStatus === 4 ? (
//                 <div className="p-4 lg:p-6">
//                   <h4 className="text-lg lg:text-2xl text-primaryColor">
//                     Order Status
//                   </h4>
//                   <div className="flex items-start mt-4">
//                     {schemeData.amc_logo_url ? (
//                       <img
//                         src={schemeData.amc_logo_url}
//                         alt={'AMC'}
//                         className="w-7"
//                       />
//                     ) : (
//                       ''
//                     )}
//                     <p className="ml-2 text-sm lg:text-base text-primaryColor">
//                       {schemeData.scheme_name}
//                     </p>
//                   </div>
//                   <div className="item-center mt-10 lg:mt-10">
//                     <div className="flex item-center justify-center">
//                       <ShoppingCartIcon className="w-24 h-24" />
//                     </div>
//                     <p className="text-base lg:text-lg mt-8 font-bold text-center">
//                       Successfully added to cart
//                     </p>
//                     <p className="text-xs lg:text-sm text-center mt-2 text-secondaryColor">
//                       Please go to the cart to complete the order
//                     </p>
//                   </div>
//                   <div className="flex w-full flex-col items-center mt-12 lg:mt-8">
//                     <Link
//                       className="Button w-full uppercase text-center text-sm lg:text-base"
//                       href="/cart"
//                     >
//                       Go to cart
//                     </Link>
//                     <Link
//                       className="text-brand mt-2 text-sm lg:text-base"
//                       href="/dashboard"
//                     >
//                       Dashboard
//                     </Link>
//                   </div>
//                 </div>
//               ) : (
//                 ''
//               )}
//               <RedeemURLMessage
//                 responseData={showResponseData}
//                 closeURLMessage={closeURLMessage}
//                 message={
//                   "SEBI has mandated Two Factor Authentication (2FA) for online purchase, redemption and switch transactions. You're requested to verify this transaction by clicking on the link below."
//                 }
//               />
//             </>
//           ) : (
//             ''
//           )}
//           <FolioSelectModalFromMfDetails
//             showFolioOption={showFolioOption}
//             setShowFolioOption={setShowFolioOption}
//             currentSchemeData={planData}
//             setPlanData={setPlanData}
//             currentTransactionType={'purchase'}
//             verifyOrderAmount={verifyOrderAmount}
//             transactionType={transactionType}
//           />
//           <InvestmentExitLoadModal
//             isOpen={isOpen}
//             setIsOpen={setIsOpen}
//             data={currenAction?.schemeData}
//             onClickFun={currenAction?.onClickFun}
//             currentTransactionType={transactionType}
//           />
//         </>
//       )}
//     </div>
//   );
// };

// export default PurchaseFromMfDetails;
