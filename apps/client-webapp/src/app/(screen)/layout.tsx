'use client';
import {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
  ReactNode,
} from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useRouter, usePathname } from 'next/navigation';
import classNames from 'classnames';
import dynamic from 'next/dynamic';
import { RxCross1 } from 'react-icons/rx';
import {
  AiOutlineSearch,
  AiOutlineBell,
  AiOutlineSetting,
} from 'react-icons/ai';
import { FiTrendingUp, FiDollarSign, FiHome, FiCompass } from 'react-icons/fi';
import { MdOutlineAccountBalanceWallet } from 'react-icons/md';
import { TbPigMoney } from 'react-icons/tb';
import {
  WatchListIcon,
  SmallShoppingCartIcon,
  Routes,
  SearchFundList,
  notify,
  exploreLabels,
} from '@corpcare/shared-ui';
import {
  fetchAccountData,
  fetchUserData,
  useLogOutUserThroughAPI,
  logoutFun,
  //   fetchCartData,
} from '@corpcare/shared-api';
import Image from 'next/image';
import { toast } from 'react-toastify';

const mfURL = [Routes.investmentMutualFundsRoute];
const fdURL = [Routes.investmentFixedDepositRoute];
const bondsURL = [Routes.investmentBondsRoute];
const allUrl = [...mfURL, ...fdURL, bondsURL, Routes.investmentAifRoute].filter(
  Boolean
);

interface UserReducerState {
  account_data: {
    account_type: string;
    business_pan: string;
    name: string;
  } | null;
  user_data: {
    user_journey: { status: string }[];
    entity_type: string;
    full_name: string;
  };
}

interface RootState {
  userReducer: UserReducerState;
  cartReducer: { total_item: number };
}

export default function AuthenticatedDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const [searchText, setSearchText] = useState('');
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showSearchBox, setShowSearchBox] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const dispatch = useDispatch();
  const pathname = usePathname();
  const { account_data, user_data } = useSelector(
    (state: RootState) => state.userReducer
  );
  const cart = useSelector((state: RootState) => state.cartReducer);
  const cartTotalItem = cart?.total_item ?? 0;

  const mainNav = useMemo(
    () => [
      { href: Routes.dashboardRoute, label: 'Dashboard', icon: FiHome },
      {
        href: Routes.exploreMutualFundsRoute,
        label: 'Explore',
        icon: FiCompass,
      },
      {
        href: Routes.investmentMutualFundsRoute,
        label: 'Invest',
        icon: TbPigMoney,
      },
    ],
    []
  );

  const investmentSubTabs = useMemo(
    () => [
      {
        path: Routes.investmentMutualFundsRoute,
        label: 'MF',
        fullLabel: 'Mutual Funds',
        icon: FiTrendingUp,
      },
      {
        path: Routes.investmentFixedDepositRoute,
        label: 'FD',
        fullLabel: 'Fixed Deposits',
        icon: MdOutlineAccountBalanceWallet,
      },
      {
        path: Routes.investmentBondsRoute,
        label: 'Bonds',
        fullLabel: 'Corporate Bonds',
        icon: FiDollarSign,
      },
    ],
    []
  );

  const isInvestmentPage = useMemo(() => allUrl.includes(pathname), [pathname]);

  const handleNavigation = useCallback(
    (href: string) => router.push(href),
    [router]
  );

  const closeProfileDropdown = useCallback(
    () => setShowProfileDropdown(false),
    []
  );

  const clearSearch = useCallback(() => {
    setSearchText('');
    searchRef.current?.focus();
  }, []);

  const handleSearchFocus = useCallback(() => setShowSearchBox(true), []);

  const handleSearchBlur = useCallback(
    () => setTimeout(() => setShowSearchBox(false), 200),
    []
  );

  const userName =
    account_data?.account_type === 'non_individual'
      ? account_data?.name || 'User'
      : user_data?.full_name || 'User';

  useEffect(() => {
    dispatch(fetchAccountData());
    dispatch(fetchUserData());
    // dispatch(fetchCartData());
  }, [dispatch]);

  return (
    <div className="h-screen flex flex-col bg-white selection:bg-brand-500/20 selection:text-brand-900 overflow-hidden relative">
      <div className="fixed inset-0 bg-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(var(--brand-500-rgb),0.02),transparent_50%),radial-gradient(ellipse_at_bottom,rgba(var(--brand-600-rgb),0.01),transparent_50%)]" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-200/40 to-transparent" />
      </div>
      <div className="lg:p-2 bg-white">
        <header className="lg:rounded-lg flex-none relative z-50 bg-black  border-b border-white/10 ">
          <div className="px-4  mx-auto w-full ">
            <div className="flex items-center justify-between h-14 lg:h-16">
              <div className="flex items-center space-x-6">
                <button
                  onClick={() => router.push(Routes.dashboardRoute)}
                  className="flex items-center space-x-2.5 cursor-pointer group focus:outline-none focus:ring-2 focus:ring-brand-400 rounded-2xl"
                  aria-label="Go to dashboard"
                >
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-brand-500 via-brand-600 to-brand-700 flex items-center justify-center shadow-lg shadow-brand-500/30 transition-all duration-500 group-hover:scale-110 group-hover:shadow-brand-400/50 group-hover:rotate-3">
                    <Image
                      src="/images/favicon.png"
                      alt="CorpCare"
                      width={20}
                      height={20}
                    />
                  </div>
                  <span className="text-md font-bold text-white drop-shadow-lg">
                    CorpCare Advisory
                  </span>
                </button>
                <nav className="hidden lg:flex items-center space-x-1">
                  {mainNav.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                      <button
                        key={item.href}
                        onClick={() => handleNavigation(item.href)}
                        className={classNames(
                          'relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 group',
                          isActive
                            ? 'bg-gradient-to-r from-brand-500 to-brand-700 text-white shadow-lg shadow-brand-500/40'
                            : 'text-white/70 hover:text-white hover:bg-white/10'
                        )}
                      >
                        <span className="flex items-center space-x-2 relative z-10">
                          <item.icon className="w-4.5 h-4.5" />
                          <span>{item.label}</span>
                        </span>
                        {isActive && (
                          <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-white rounded-full shadow-lg shadow-white/50 animate-pulse" />
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>
              <div className="flex items-center space-x-2 sm:space-x-2.5">
                <div className="hidden lg:block relative w-80">
                  <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                    <AiOutlineSearch className="w-4.5 h-4.5 text-white/50" />
                  </div>
                  <input
                    ref={searchRef}
                    type="text"
                    placeholder="Search funds, schemes..."
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    onFocus={handleSearchFocus}
                    onBlur={handleSearchBlur}
                    className="w-full h-10 pl-12 pr-14 bg-white/10 border border-white/20 rounded-2xl text-sm text-white placeholder-white/50 focus:outline-none focus:bg-white/20 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/50 transition-all duration-300 backdrop-blur-sm"
                  />
                  {searchText && (
                    <button
                      onClick={clearSearch}
                      aria-label="Clear search"
                      className="absolute right-4 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-white/20 hover:bg-white/30 transition-colors backdrop-blur-sm"
                    >
                      <RxCross1 className="w-3 h-3 text-white/80" />
                    </button>
                  )}
                  {showSearchBox && searchText && (
                    <div className="absolute top-full left-0 right-0 mt-3 z-50 animate-fadeIn">
                      <SearchFundList
                        text={searchText}
                        showSearchData={showSearchBox}
                        user_data={user_data}
                        setSearchText={setSearchText}
                      />
                    </div>
                  )}
                </div>
                <button
                  aria-label="Notifications"
                  className="relative p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-all duration-200 active:scale-90 backdrop-blur-sm border border-white/10 group"
                >
                  <AiOutlineBell className="w-4.5 h-4.5 text-white group-hover:scale-110 transition-transform" />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-brand-500 rounded-full ring-2 ring-black/80 animate-ping" />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-brand-500 rounded-full ring-2 ring-black/80" />
                </button>
                <button
                  onClick={() => {
                    return;
                  }}
                  aria-label="Settings"
                  className="hidden lg:block p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-all duration-200 active:scale-90 backdrop-blur-sm border border-white/10 group"
                >
                  <AiOutlineSetting className="w-4.5 h-4.5 text-white group-hover:rotate-90 transition-transform duration-500" />
                </button>
                <div className="relative">
                  <button
                    onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                    aria-label="User menu"
                    aria-expanded={showProfileDropdown}
                    className="flex items-center p-1 rounded-2xl bg-white/10 hover:bg-white/20 transition-all duration-200 active:scale-90 backdrop-blur-sm border border-white/20 ring-2 ring-transparent hover:ring-brand-400/70"
                  >
                    <div className="w-9 h-9 rounded-2xl overflow-hidden ring-2 ring-white/30 shadow-2xl">
                      <img
                        src="/images/default-profile-icon.png"
                        alt="User profile"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 rounded-full ring-2 ring-black" />
                  </button>
                  <ProfileDropdown
                    isOpen={showProfileDropdown}
                    onClose={closeProfileDropdown}
                    user={user_data}
                    userName={userName}
                  />
                </div>
              </div>
            </div>
            {isInvestmentPage && (
              <div className="flex items-center space-x-2 pb-4 -mt-1 overflow-x-auto scrollbar-hide">
                {investmentSubTabs.map((tab) => {
                  const isActive = pathname === tab.path;
                  return (
                    <button
                      key={tab.path}
                      onClick={() => router.push(tab.path)}
                      className={classNames(
                        'group px-5 py-2 text-xs font-medium rounded-full transition-all duration-300 flex items-center space-x-2 border',
                        isActive
                          ? 'bg-gradient-to-r from-brand-500 to-brand-700 border-transparent text-white shadow-lg shadow-brand-500/40'
                          : 'bg-white/10 border-white/20 text-white/80 hover:bg-white/20 backdrop-blur-sm'
                      )}
                    >
                      <tab.icon
                        className={classNames(
                          'w-4 h-4',
                          isActive
                            ? 'text-white'
                            : 'text-white/70 group-hover:text-white'
                        )}
                      />
                      <span className="hidden sm:inline">{tab.fullLabel}</span>
                      <span className="sm:hidden">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </header>
      </div>

      <main className="flex-1 overflow-y-auto relative  lg:px-7">
        <div className="relative bg-white rounded-3xl ">
          <div className="relative">{children}</div>
        </div>
      </main>

      <div className="lg:hidden flex-none bg-black/90 backdrop-blur-2xl border-t border-white/10 shadow-2xl">
        <div className="grid grid-cols-3 h-20">
          {mainNav.map((item) => {
            const isActive = pathname === item.href;
            return (
              <button
                key={item.href}
                onClick={() => handleNavigation(item.href)}
                className="flex flex-col items-center justify-center space-y-1.5 active:scale-90 transition-transform"
                aria-label={item.label}
              >
                <div
                  className={classNames(
                    'p-2.5 rounded-2xl transition-all duration-300',
                    isActive
                      ? 'bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-lg shadow-brand-500/40 scale-110'
                      : 'text-white/60 hover:bg-white/10'
                  )}
                >
                  <item.icon className="w-6 h-6" />
                </div>
                <span
                  className={classNames(
                    'text-[11px] font-medium',
                    isActive ? 'text-white' : 'text-white/50'
                  )}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
          {/* <button
            onClick={() =>
              router.push(
                account_data?.account_type === 'non_individual'
                  ? Routes.wishlistRoute
                  : Routes.cartRoute
              )
            }
            className="flex flex-col items-center justify-center active:scale-90 transition-transform"
            aria-label={
              account_data?.account_type === 'non_individual'
                ? 'Watchlist'
                : 'Cart'
            }
          >
            <div className="relative p-2.5">
              {account_data?.account_type === 'non_individual' ? (
                <WatchListIcon className="w-6 h-6 text-white/60" />
              ) : (
                <SmallShoppingCartIcon className="w-6 h-6 text-white/60" />
              )}
              {cartTotalItem > 0 &&
                account_data?.account_type !== 'non_individual' && (
                  <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-6 h-6 text-xs font-bold bg-gradient-to-r from-brand-500 to-brand-700 text-white rounded-full ring-2 ring-black px-1.5 shadow-lg">
                    {cartTotalItem}
                  </span>
                )}
            </div>
            <span className="text-[11px] font-medium text-white/50">
              {account_data?.account_type === 'non_individual'
                ? 'Watchlist'
                : 'Cart'}
            </span>
          </button> */}
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse-slow {
          0%,
          100% {
            opacity: 0.2;
            transform: scale(1);
          }
          50% {
            opacity: 0.5;
            transform: scale(1.2);
          }
        }
        .animate-pulse-slow {
          animation: pulse-slow 8s infinite;
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}

import { motion, AnimatePresence } from 'framer-motion';
import { LogOut, Package, User } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  user?: any;
  userName: any;
}

export const ProfileDropdown = ({ isOpen, onClose, user, userName }: Props) => {
  const [logoutUser, setLogoutUser] = useState(false);
  const router = useRouter();
  const { mutate: logOutUser } = useLogOutUserThroughAPI();

  function handleLogOutUser() {
    const jwt =
      typeof window !== 'undefined'
        ? localStorage.getItem('access_token') || ''
        : '';
    const refresh_token =
      typeof window !== 'undefined'
        ? localStorage.getItem('refresh_token') || ''
        : '';
    logOutUser(
      { jwt, refresh_token },
      {
        onSuccess(res) {
          if (!res.success) {
            notify(toast, res.message, 'error');
            return;
          }
          onClose();
          logoutFun();
          router.push(Routes.signinRoute);
        },
      }
    );
  }

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={onClose} />
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute right-0 mt-3 w-72 z-50"
            >
              <div className="rounded-2xl bg-white dark:bg-gray-900 shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden backdrop-blur-xl">
                <div className="p-4 border-b border-gray-100 dark:border-gray-800">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-brand/10 flex items-center justify-center">
                      <User className="w-5 h-5 text-brand" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                        {userName.split(' ')[0]}
                      </p>
                      <p className="text-xs text-gray-500 truncate">
                        {user?.email}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-2 space-y-1">
                  <button
                    onClick={() => router.push(Routes.ordersRoute)}
                    className="w-full flex items-center gap-3 px-3 py-2 text-sm rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                  >
                    <Package className="w-4 h-4 text-gray-500" />
                    My Orders
                  </button>
                  <button
                    onClick={() => setLogoutUser(true)}
                    className="w-full flex items-center gap-3 px-3 py-2 text-sm rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 transition"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      {logoutUser && (
        <LogoutModal
          setIsOpen={setLogoutUser}
          isOpen={logoutUser}
          handleLogout={handleLogOutUser}
        />
      )}
    </>
  );
};

import { Dialog, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import { X } from 'lucide-react';

export function LogoutModal({
  isOpen,
  setIsOpen,
  handleLogout,
}: {
  isOpen: boolean;
  setIsOpen: (e: boolean) => void;
  handleLogout: any;
}) {
  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog
        as="div"
        className="relative z-50"
        onClose={() => {
          return;
        }}
      >
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 backdrop-blur-sm bg-black/40" />
        </Transition.Child>
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0 scale-90"
            enterTo="opacity-100 scale-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100 scale-100"
            leaveTo="opacity-0 scale-90"
          >
            <Dialog.Panel
              className="
                w-full max-w-md 
                rounded-2xl 
                shadow-2xl 
                bg-white/90 
                backdrop-blur-xl 
                border border-white/40
                transition-all
              "
            >
              <div className="flex justify-between items-center px-6 py-4 border-b border-gray-200/70 bg-gradient-to-r from-[#F8FAFC] to-white rounded-t-2xl">
                <Dialog.Title className="text-md font-semibold text-gray-700">
                  Confirm Logout
                </Dialog.Title>

                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-500 hover:text-gray-700 transition"
                >
                  <X size={22} />
                </button>
              </div>
              <div className="px-6 py-7 text-center space-y-4">
                <div
                  className="mx-auto flex items-center justify-center 
                  h-16 w-16 rounded-full bg-red-50 text-red-600 shadow 
                  animate-pulse"
                >
                  <LogOut size={25} />
                </div>
                <p className="text-md font-semibold text-gray-700">
                  Are you sure you want to logout?
                </p>
                <p className="text-gray-500 -mt-3 text-[12px]">
                  You will need to login again to access your dashboard.
                </p>
                <div className="flex justify-center gap-4 pt-4">
                  <button
                    onClick={handleLogout}
                    className="
                      px-6 py-2.5 rounded-xl 
                      bg-red-700 text-white font-medium 
                      shadow hover:bg-red-800  text-sm
                      transition-all
                    "
                  >
                    Yes, Logout
                  </button>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="
                      px-6 py-2.5 rounded-xl 
                      bg-brandLight text-gray-700 font-medium 
                      shadow hover:bg-brand hover:text-white
                      transition-all  text-sm
                    "
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </Dialog.Panel>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition>
  );
}
