import Axios from 'axios';
import {
  clearAuthTokens,
  getAuthTokens,
  initAuth,
  startAuthTokenRefreshProcess,
  // initAuthAdmin,
} from './auth';
import { refreshAuthToken } from './authentication';

//
// CONSTANTS
//
// const CLIENT_API_BASE = process.env['NEXT_PUBLIC_CLIENT_API_BASE'];
const CLIENT_API_BASE = 'https://api.corpcare.co.in';

//
// INSTANCE
//
export const publicApiInstance = Axios.create({ baseURL: CLIENT_API_BASE });
export const clientApiInstance = Axios.create({
  baseURL: CLIENT_API_BASE,
});
// export const adminApiInstance = Axios.create({
//   baseURL: CLIENT_API_BASE,
// });

initAuth(clientApiInstance, refreshAuthToken);
// initAuthAdmin(adminApiInstance);

//
// INTERCEPTORS
//

clientApiInstance.interceptors.response.use(
  (data) => data,
  async (error) => {
    if (
      error.response?.status === 401 &&
      !!getAuthTokens() &&
      error.config.url !== '/auth/refresh'
    ) {
      try {
        await startAuthTokenRefreshProcess(
          clientApiInstance,
          refreshAuthToken,
          true
        );

        if (!error.config) {
          return;
        }

        // resend the request with same config but new token, if token refresh successful
        const newConfig = {
          ...error.config,
          headers: {
            ...error.config.headers,
            Authorization: 'Bearer ' + getAuthTokens()?.access_token,
          },
        };
        return await clientApiInstance.request(newConfig);
      } catch  {
        clearAuthTokens(clientApiInstance);
        throw new Error('Your session has expired, please login again.');
      }
    }

    throw error;
  }
);

// adminApiInstance.interceptors.request.use(
//   async (config) => {
//     const accessToken = localStorage.getItem('access_token');
//     const accessExpAt = localStorage.getItem('access_exp_at');

//     if (!accessToken || !accessExpAt) {
//       clearAuthTokens(clientApiInstance);
//       return Promise.reject(new Error('Session expired. Please log in again.'));
//     }

//     const currentTime = Date.now();
//     const expiryTime = Number(accessExpAt) * 1000;

//     if (currentTime >= expiryTime) {

//       clearAuthTokens(clientApiInstance);
//       return Promise.reject(new Error('Session expired. Please log in again.'));
//     }

//     // Attach the token to the request
//     config.headers.Authorization = `Bearer ${accessToken}`;
//     return config;
//   },
//   (error) => {
//     return Promise.reject(error);
//   }
// );

publicApiInstance.interceptors.response.use(
  (data) => data,
  async (error) => {
    throw error;
  }
);

//
// COMMON TYPES
//

//
// COMMON UTILS
//
