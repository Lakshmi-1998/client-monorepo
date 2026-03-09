'use client';

import { useEffect, useState } from 'react';
import { QueryClient, QueryClientProvider } from 'react-query';
import dynamic from 'next/dynamic';
import { GlobalContext, GlobalData } from '@corpcare/shared-api';
import { cmsApiInstance } from '@corpcare/shared-api';

const ToastContainer = dynamic(
  () => import('react-toastify').then((m) => m.ToastContainer),
  { ssr: false }
);

const queryClient = new QueryClient();

export default function Providers({ children }: { children: React.ReactNode }) {
  const [global, setGlobal] = useState<GlobalData | null>(null);

  useEffect(() => {
    cmsApiInstance
      .get('/global?populate=deep,6')
      .then((res) => {setGlobal(res.data.data.attributes) })
      .catch(console.error);

  }, []);

  if (!global) return null;

  return (
    <QueryClientProvider client={queryClient}>
      <ToastContainer autoClose={1000} limit={3} />
      <GlobalContext.Provider value={global}>{children}</GlobalContext.Provider>
    </QueryClientProvider>
  );
}
