import React from "react";
import clsx from "clsx";

/* =========================================
   Base Skeleton Block
========================================= */

type SkeletonProps = {
  className?: string;
};

const Skeleton = ({ className }: SkeletonProps) => {
  return (
    <div
      className={clsx(
        "relative overflow-hidden animate-pulse rounded-lg bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 dark:from-gray-800 dark:via-gray-700 dark:to-gray-800",
        className
      )}
    />
  );
};

/* =========================================
   Variants
========================================= */

const SkeletonCard = () => (
  <div className="p-5 rounded-2xl border bg-white dark:bg-gray-900 space-y-4">
    <Skeleton className="h-5 w-1/3" />
    <Skeleton className="h-8 w-full" />
    <Skeleton className="h-4 w-2/3" />
    <Skeleton className="h-40 w-full rounded-xl" />
  </div>
);

const SkeletonList = () => (
  <div className="flex items-center gap-4 p-4">
    <Skeleton className="h-12 w-12 rounded-full" />
    <div className="flex-1 space-y-2">
      <Skeleton className="h-4 w-1/3" />
      <Skeleton className="h-4 w-2/3" />
    </div>
  </div>
);

const SkeletonTable = ({ rows = 6 }: { rows?: number }) => (
  <div className="space-y-3">
    {Array.from({ length: rows }).map((_, i) => (
      <div key={i} className="grid grid-cols-5 gap-4">
        <Skeleton className="h-4" />
        <Skeleton className="h-4" />
        <Skeleton className="h-4" />
        <Skeleton className="h-4" />
        <Skeleton className="h-4" />
      </div>
    ))}
  </div>
);

const SkeletonStats = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
    {Array.from({ length: 4 }).map((_, i) => (
      <Skeleton key={i} className="h-32 rounded-2xl" />
    ))}
  </div>
);

const SkeletonChart = () => (
  <div className="p-6 border rounded-2xl bg-white dark:bg-gray-900 space-y-4">
    <Skeleton className="h-6 w-1/3" />
    <Skeleton className="h-64 w-full rounded-xl" />
  </div>
);

const SkeletonPortfolioRow = () => (
  <div className="flex items-center justify-between p-4 border rounded-xl">
    <div className="flex items-center gap-4">
      <Skeleton className="h-10 w-10 rounded-full" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-3 w-24" />
      </div>
    </div>
    <Skeleton className="h-6 w-20" />
  </div>
);

const SkeletonPage = () => (
  <div className="space-y-8">
    <Skeleton className="h-8 w-1/4" />
    <SkeletonStats />
    <SkeletonChart />
    <div className="space-y-4">
      <SkeletonPortfolioRow />
      <SkeletonPortfolioRow />
      <SkeletonPortfolioRow />
    </div>
  </div>
);

/* =========================================
   Universal Skeleton Switch
========================================= */

type UniversalSkeletonProps = {
  type?:
    | "card"
    | "list"
    | "table"
    | "stats"
    | "chart"
    | "portfolio"
    | "page";
  rows?: number;
};

 export const  ZSkeletonLoader= ({
  type = "card",
  rows = 6,
}: UniversalSkeletonProps) => {
  switch (type) {
    case "list":
      return <SkeletonList />;
    case "table":
      return <SkeletonTable rows={rows} />;
    case "stats":
      return <SkeletonStats />;
    case "chart":
      return <SkeletonChart />;
    case "portfolio":
      return <SkeletonPortfolioRow />;
    case "page":
      return <SkeletonPage />;
    default:
      return <SkeletonCard />;
  }
};


  