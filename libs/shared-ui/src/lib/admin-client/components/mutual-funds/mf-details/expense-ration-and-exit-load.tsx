import { FilledRightArrow, exploreLabels } from '@corpcare/shared-ui';

export const ExpenseRationAndExitLoad = ({ data }) => {
  const hasExpenseRatio = data?.scheme_debtquants?.expense_ratio;
  const hasExitLoad = data?.exit_load;

  if (!hasExpenseRatio && !hasExitLoad) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 px-3 py-2">
      {hasExpenseRatio && (
        <div className="flex items-start gap-1.5">
          <FilledRightArrow className="w-3.5 h-3.5 mt-0.5 text-brand shrink-0" />
          <div>
            <div className="text-[10px] text-gray-500 uppercase tracking-wider">
              {exploreLabels.expenseRatio}
            </div>
            <div className="text-sm font-semibold text-gray-900">
              {data.scheme_debtquants.expense_ratio}%
              <span className="ml-1.5 text-[10px] font-normal text-gray-500">
                ({exploreLabels.inclusiveGST})
              </span>
            </div>
          </div>
        </div>
      )}
      {hasExitLoad && (
        <div className="flex items-start gap-1.5">
          <FilledRightArrow className="w-3.5 h-3.5 mt-0.5 text-brand shrink-0" />
          <div>
            <div className="text-[10px] text-gray-500 uppercase tracking-wider">
              {exploreLabels.exitLoad}
            </div>
            <div className="text-sm font-semibold text-gray-900">
              {data.exit_load}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};