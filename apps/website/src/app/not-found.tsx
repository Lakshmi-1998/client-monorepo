'use client';

import Image from 'next/image';
import { ZButton } from '@corpcare/shared-ui';
import { Layout } from '../components/blocks/Layout';
import { useRouter } from 'next/navigation';
import { useGlobal } from '@corpcare/shared-api';


export default function NotFound() {
  const router = useRouter();
  const global = useGlobal();
  const handleClick = () => {
    router.push('/');
  };
  return (
    <Layout global={global} seo="Seo">
      <div className="min-h-screen flex items-center justify-center bg-white px-4">
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl items-center">
          {/* Left Text */}
          <div>
            <h1 className="text-4xl font-semibold text-[#C29340] mb-4">
              Oops,
              <br />
              You are lost!
            </h1>
            <p className="text-gray-600 mb-2">
              We are very sorry for the inconvenience.
            </p>
            <p className="text-gray-600 mb-6">
              It looks like you are trying to access a page that either has been
              deleted or never existed.
            </p>
            <ZButton label=" BACK TO HOME" onClick={handleClick}></ZButton>
            
          </div>

          {/* Right Image */}
          <div className="w-full flex justify-center">
            <Image
              src="/images/404.png"
              alt="404"
              width={400}
              height={400}
              className="max-w-full h-auto"
            />
          </div>
        </div>
      </div>
    </Layout>
  );
}
