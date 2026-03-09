//# COMMON
//! ERROR MESSAGES
export const sendOtpErrorMsg = 'Failed to Send OTP! Please try again.';
export const verifyOtpErrorMsg = 'Failed to verify OTP! Please try again.';
export const fileTypeErrorMsg = 'Only .JPEG, .JPG and .PNG format allowed';
export const apiError = 'Something went wrong! Please try again.';
//* SUCCESS MESSAGES
export const sendOtpToMobileSuccessMsg =
  'We have sent an OTP to your mobile number successfully!';
export const sendOtpToEmailSuccessMsg =
  'We have sent an OTP to your email successfully!';
export const verifyOtpSuccessMsg = 'OTP Verified successfully';
export const verifyEmailSuccessMsg = 'Email Verified';
//# ONBOARDING
export const signInErrorMsg = 'Sign in failed! Please try again';
export const signInSuccessMsg = 'Login successful';
export const signUpErrorMsg = 'Sign up failed! Please try again';
export const kycErrorMsg = 'KYC Failed ! Please try again';
export const businesskycErrorMsg = 'Business KYC Failed';
export const businesskycSuccessMsg = 'Business KYC Successful';
export const kycDocumentErrorMsg = 'Failed to upload kyc document';
export const kycSuccessMsg = 'KYC Successfully Submitted';
export const kycDocUploadErrorMsg = 'Failed to upload your kyc document';

//# CAN FETCH & VALIDATION
export const canRejectedErrorMsg =
  'Your CAN is rejected by MFU. Please Create a new CAN';
export const canCancelledErrorMsg =
  'Your CAN is cancelled by MFU. Please Create a new CAN';
export const noCANFoundErrorMsg = 'No CAN Found for this combination';
//! CAN VALIDATION ERROR MESSAGES
export const canValidationErrorMsg = 'CAN Validation Failed! Please Try Again';
export const entityTypeMismatchErrorMsg =
  'This CAN is not associated with your entity type';
export const invalidCanNumberErrorMsg =
  'Invalid CAN number, Please enter a valid CAN number';
export const invalidDOBErrorMsg =
  'Date of Birth associated with CAN is not valid';
export const invalidDateOfIncorporationErrorMsg =
  'Date of Company Incorporation associated with CAN is not valid';
export const invalidEmailErrorMsg = 'Email associated with CAN is not valid';
export const invalidPANErrorMsg = 'PAN associated with CAN is not valid';
//! CAN FETCH ERROR MESSAGES
export const canFetchFailedErrorMsg = 'Failed to fetch CAN! Please try again';
//! BANK VALIDATION ERROR MESSAGES
export const noBankFoundErrorMsg = 'No bank found for this combination';

//# CAN CREATION MESSAGES

//! CAN CREATION FAILED
export const canCreationFailedErrorMsg =
  'Failed to Create CAN! Please try again.';
//* CAN HOLDER DETAILS SUCCESS MESSAGES
export const addedHolderDetailsSuccessMsg = 'Successfully added holder details';
//* CAN BANK DETAILS SUCCESS MESSAGES
export const addedBankDetailsSuccessMsg = 'Successfully added bank details';
//! CAN BANK DETAILS ERROR MESSAGES
export const failedToAddBankErrorMsg =
  'Failed to add your bank details! Please try again.';
//! BANK PROOF UPLOAD ERROR MESSAGES
export const docUploadErrorMsg = 'Unable to save documents. Please try again.';
//! NOMINEE ERROR MESSAGES
export const failedToAddNomineeErrorMsg =
  'Failed to add nominee! Please try again.';
//* NOMINEE SUCCESS MESSAGES
export const addedNomineeSuccessMsg = 'Successfully added Nominee details';

//# TRANSACTION MESSAGES

//! PURCHASE FAILED ERROR MESSAGE
export const directPurchaseFailedErrorMsg =
  'Something went wrong! Please try again.';

//! ADD TO CART ERROR MESSAGE
export const addToCartFailedErrorMsg =
  'Failed to add scheme to cart! Please try again';

//! REDEEM ERROR MESSAGE
export const redeemFailedErrorMsg =
  'Failed to place redeem order! Please try again';

//! VERIFY ORDER AMOUNT ERROR MESSAGE
export const invalidOrderAmountErrorMsg = 'Please enter a valid amount';

//# USER PROFILE DETAILS
//$ USER DETAILS
//! ERROR MESSAGE
export const userDetailsUpdateErrorMsg = 'Failed to update your profile';
export const userDetailsUpdateSuccessMsg = 'User Details Updated successfully';

//! ACCOUNT DETAILS ERROR MESSAGES
export const accountUpdateErrorMsg = 'Account update failed. Please try again';
//* ACCOUNT DETAILS SUCCESS MESSAGES
export const accountUpdateSuccessMsg = 'Account Details updated successfully';
//$ PASSWORD CHANGE MESSAGE
export const passwordChangeErrorMsg =
  'Failed to change password! Please try again.';
export const passwordChangedSuccessMsg = 'Password changed successfully!';

//# WISHLIST
//! ERROR MESSAGE
export const removeFromWishlistErrorMsg =
  'Failed to remove fund from wishlist.';
export const addingFundInWishlistErrorMsg = 'Failed to add fund to wishlist.';
//* SUCCESS MESSAGE
export const removeFromWishlistSuccessMsg = 'Fund removed from your wishlist.';
export const addingFundInWishlistSuccessMsg = 'Fund added to your wishlist.';
//# CART
export const deleteFromCartErrorMsg = 'Failed to remove fund from cart';
export const cartPurchaseErrorMsg = 'Failed to place order! Please try again';

//# COMPARE
//! ERROR MESSAGE
export const deleteFromCompareErrorMsg =
  'Failed to removed fund from compare! Please try again';
export const addingInCompareErrorMsg =
  'Failed to add fund in compare! Please try again';
export const compareFundLimitExceedErrorMsg =
  'You can compare limited number of funds at a time.';
//* SUCCESS MESSAGE
export const deleteFromCompareSuccessMsg = 'Fund removed from compare.';
export const addingInCompareSuccessMsg = 'Fund added to compare.';
