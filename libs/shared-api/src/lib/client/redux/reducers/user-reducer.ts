import {
  ACCOUNT_DATA,
  ACCOUNT_DATA_ERROR,
  ACCOUNT_DATA_LOADING,
  USER_DATA,
  USER_DATA_ERROR,
  USER_DATA_LOADING,
} from '../action/user-action';

const initState = {
  user_data: {},
  is_user_data_loading: false,
  is_error_in_user_data: false,
  account_data: {},
  account_type:
    typeof window !== 'undefined' ? localStorage.getItem('account_type') : null,
  is_account_data_loading: false,
  is_error_in_account_data: false,
};

export const userReducer = (store = initState, { type, payload }: any) => {
  switch (type) {
    case USER_DATA: {
      return {
        ...store,
        user_data: payload,
        is_user_data_loading: false,
        is_error_in_user_data: false,
      };
    }
    case USER_DATA_ERROR: {
      return {
        ...store,
        is_error_in_user_data: payload,
        is_user_data_loading: false,
      };
    }
    case ACCOUNT_DATA: {
      return {
        ...store,
        account_data: payload,
        is_account_data_loading: false,
        is_error_in_account_data: false,
        account_type:
          typeof window !== 'undefined'
            ? localStorage.getItem('account_type')
            : null,
      };
    }
    case ACCOUNT_DATA_ERROR: {
      return {
        ...store,
        is_error_in_account_data: payload,
        is_account_data_loading: false,
      };
    }

    default: {
      return store;
    }
  }
};
