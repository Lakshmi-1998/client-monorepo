import {
  legacy_createStore as createStore,
  applyMiddleware,
  combineReducers,
} from 'redux';
import {thunk }from 'redux-thunk';
import { createWrapper } from 'next-redux-wrapper';
import { userReducer } from './reducers/user-reducer';
// import { NotificationReducer } from './reducers/notification-reducer';
import { compareReducer } from './reducers/compare-reducer';
// import { signUpReducer } from './reducers/signup-reducer';
// import { canReducer } from './reducers/can-reducers';
// import { cartReducer } from './reducers/cart-reducer';

// initial states here

// middleware

const middleware = [thunk];

const rootReducer = combineReducers({
  userReducer,
  // canReducer,
  // NotificationReducer,
  compareReducer
  // signUpReducer,
  // cartReducer,
});

// creating store
export const store: any = createStore(
  rootReducer,
  applyMiddleware(...middleware)
);

// assigning store to next wrapper
const makeStore = () => store;

export const wrapper = createWrapper(makeStore);
