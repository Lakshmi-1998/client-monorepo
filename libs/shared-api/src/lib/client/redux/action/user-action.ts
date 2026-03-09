import { clientApiInstance } from '../../../common/common';
export const USER_DATA = 'USER_DATA';
export const USER_DATA_LOADING = 'USER_DATA_LOADING';
export const USER_DATA_ERROR = 'USER_DATA_ERROR';
export const ACCOUNT_DATA = 'ACCOUNT_USER_DATA';
export const ACCOUNT_DATA_LOADING = 'ACCOUNT_DATA_LOADING';
export const ACCOUNT_DATA_ERROR = 'ACCOUNT_DATA_ERROR';

export const storeUserData = (payload) => ({
  type: USER_DATA,
  payload,
});
export const setIsUserDataLoading = (payload) => ({
  type: USER_DATA_LOADING,
  payload,
});
export const setIsUserDataError = (payload) => ({
  type: USER_DATA_ERROR,
  payload,
});

export const storeAccountData = (payload) => ({
  type: ACCOUNT_DATA,
  payload,
});
export const setIsAccountDataLoading = (payload) => ({
  type: ACCOUNT_DATA_LOADING,
  payload,
});
export const setIsAccountDataError = (payload) => ({
  type: ACCOUNT_DATA_ERROR,
  payload,
});

export const fetchUserData = () => (dispatch) => {
  dispatch(setIsUserDataLoading(true));
  clientApiInstance
    .get('/auth/user')
    .then((data) => {
      if (data.data) {
        dispatch(storeUserData(data?.data?.data));
        localStorage.setItem('account_type', data?.data?.data?.account_type);
        localStorage.setItem('pan', data?.data?.data?.pan);
      } else {
        dispatch(storeUserData(''));
      }
    })
    .catch((error) => {
      dispatch(setIsUserDataError(true));
    });
};

export const fetchAccountData = () => (dispatch) => {
  dispatch(setIsAccountDataLoading(true));
  clientApiInstance
    .get('/account')
    .then((data) => {
      if (data.data) {
        dispatch(storeAccountData(data?.data?.data));
        localStorage.setItem('account_type', data?.data?.data?.account_type);
        localStorage.setItem('business_pan', data?.data?.data?.business_pan);
      } else {
        dispatch(storeAccountData({}));
      }
    })
    .catch((error) => {
      dispatch(setIsAccountDataError(true));
    });
};
