import { exploreLabels, Routes } from '@corpcare/shared-ui';
import Link from 'next/link';

export const ExploreMoreMF = () => {
  return (
    <div className="w-full mt-8 bg-white rounded-lg border p-4 lg:p-6 ">
      <h1 className="text-sm lg:text-base font-medium">
        {exploreLabels.discoverMoreOpportunitiesMutualFunds}
      </h1>
      <p className="mt-2 text-xs lg:text-sm text-subTextColor">
        {exploreLabels.maximizeYourReturns}
      </p>
      <Link
        className="OutlineButton w-full mt-5 text-center"
        href={Routes.exploreMutualFundsRoute}
      >
        {exploreLabels.exploreMutualFunds}
      </Link>
    </div>
  );
};
