import Link from 'next/link';
import {
  amountToCurrecyFormatter,
  customNumberFormatter,
  CustomTooltip,
  fixNumberToTwoDecimal,
  exploreLabels,
  LeftArrowBoxIcon,
  Routes,
} from '@corpcare/shared-ui';
import classNames from 'classnames';

export const InvestedTab = ({ data }) => {
  return (
    <>
      <div className="flex items-center justify-between">
        <div>
          <h4 className="font-normal text-sm lg:text-base text-subTextColor ">
            {exploreLabels.investedValue}
          </h4>
          <h3 className="text-lg lg:text-2xl font-medium text-fourthColor ">
            <CustomTooltip
              overlay={
                <>₹{amountToCurrecyFormatter(data?.invested_amount || 0)}</>
              }
              childClassNames="text-base mt-0.5"
              overlayClassNames={
                'bg-gray-300 text-base flex justify-center text-base rounded-md p-2 w-[190px]'
              }
            >
              <div className="flex justify-center text-lg lg:text-2xl font-medium text-fourthColor ">
                {customNumberFormatter(data?.invested_amount)}
              </div>
            </CustomTooltip>
          </h3>
        </div>
        <div>
          <h4 className="font-normal text-sm lg:text-base text-subTextColor ">
            {exploreLabels.totalReturn}
          </h4>
          <h3
            className={classNames(
              'text-lg lg:text-2xl flex items-center font-medium',
              data?.returns && data?.returns >= 0
                ? 'text-successcolor'
                : 'text-red-600'
            )}
          >
            <CustomTooltip
              overlay={
                <>₹{amountToCurrecyFormatter(data?.returns_amount || 0)}</>
              }
              childClassNames="text-base mt-0.5"
              overlayClassNames={
                'bg-gray-300  text-base flex justify-center text-base rounded-md p-2 w-[190px]'
              }
            >
              <div className="flex justify-center text-lg lg:text-2xl">
                {customNumberFormatter(data?.returns_amount)}
              </div>
            </CustomTooltip>
            &nbsp;({fixNumberToTwoDecimal(data?.returns || 0)}%)
          </h3>
        </div>

        <div className="hidden lg:flex">
          <Link
            className="text-brand rotate-180"
            href={Routes.investmentMutualFundsRoute}
          >
            <LeftArrowBoxIcon />
          </Link>
        </div>
      </div>
      <h6 className="lg:hidden text-subTextColor text-sm w-full mt-3">
        {exploreLabels.investmentsDoing}
        <Link className="text-brand text-sm" href={Routes.dashboardRoute}>
          {exploreLabels.dashboard}
        </Link>
      </h6>
    </>
  );
};
