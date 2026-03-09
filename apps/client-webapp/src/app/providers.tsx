'use client';
import { useEffect, useState } from 'react';
import Head from 'next/head';
import Script from 'next/script';
import { Provider } from 'react-redux';
import { QueryClient, QueryClientProvider } from 'react-query';
import 'swiper/css/bundle';
import 'react-toastify/dist/ReactToastify.css';
import { useRouter ,usePathname} from 'next/navigation';
import { store } from '@corpcare/shared-api';
import { Routes, PageLoader } from '@corpcare/shared-ui';
import dynamic from 'next/dynamic';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { createTheme } from '@mui/material/styles';
import { StyledEngineProvider } from '@mui/material/styles';

const theme = createTheme();

const ToastContainer = dynamic(
  () => import('react-toastify').then((mod) => mod.ToastContainer),
  { ssr: false }
);

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnMount: false,
      refetchOnWindowFocus: false,
    },
  },
});

function Providers({ children }: { children: React.ReactNode }) {
  const [isValidRoute, setIsValidRoute] = useState<string>('');
  const router = useRouter();
  const urlPathName = usePathname();

  useEffect(() => {
    const validateAccessToken = async (pathURL) => {
      const accessToken = localStorage.getItem('access_token');
      const unProtected = [Routes.signinRoute];
      if (unProtected.includes(urlPathName)) {
        if (accessToken) {
          router.push(Routes.dashboardRoute);
        } else {
          setIsValidRoute(urlPathName);
        }
      } else {
        if (!accessToken) {
          router.push(Routes.signinRoute);
        } else {
          setIsValidRoute(urlPathName);
        }
      }
    };
    setIsValidRoute('');
    setTimeout(() => {
      validateAccessToken(urlPathName);
    }, 100);
  }, [router, urlPathName]);
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <ToastContainer />
        <Script
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS}`}
        />
        <Script id="google-gtag-report" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS}', { 'debug_mode':true });
          `}
        </Script>
        <Head>
          <link rel="icon" type="image/png" href="/favicon.png" />
          <meta charSet="utf-8" />
          <meta
            name="viewport"
            content="width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=1"
          />
        </Head>
        {isValidRoute !== urlPathName ? (
          <PageLoader />
        ) : (
          <StyledEngineProvider injectFirst>
            <ThemeProvider theme={theme}>
              <CssBaseline />
              {children}
            </ThemeProvider>
          </StyledEngineProvider>
        )}
      </QueryClientProvider>
    </Provider>
  );
}

export default Providers;
