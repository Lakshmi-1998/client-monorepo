'use client';
import { exploreLabels } from '@corpcare/shared-ui';
import { User } from 'lucide-react';
import dayjs from 'dayjs';

export const FundManager = ({ data }) => {
  if (!data || data.length === 0) return null;

  // Deduplicate by fund manager name
  const uniqueManagers = data.filter(
    (v, i, a) => a.findIndex((v2) => v2.fund_manager_name === v.fund_manager_name) === i
  );

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-3 gap-y-2 p-3">
      {uniqueManagers.map((manager, index) => (
        <div
          key={`manager-${index}`}
          className="flex items-start gap-2 pb-2 border-b border-gray-100 last:border-0 group"
        >
          <div className="shrink-0 w-7 h-7 bg-gradient-to-br from-brand/10 to-brand/5 rounded-full flex items-center justify-center transition-transform group-hover:scale-105">
            <User className="w-3.5 h-3.5 text-brand/70" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-sm font-medium text-gray-800 truncate group-hover:text-brand transition-colors">
              {manager.fund_manager_name || '—'}
            </div>
            <div className="text-xs text-gray-500">
              <span className="text-[10px] uppercase tracking-wider text-gray-400 mr-1">Since</span>
              {manager.managed_from_date
                ? dayjs(manager.managed_from_date).format('MMM YYYY')
                : ''}
              {' – '}
              {manager.managed_till_date
                ? dayjs(manager.managed_till_date).format('MMM YYYY')
                : 'Present'}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};