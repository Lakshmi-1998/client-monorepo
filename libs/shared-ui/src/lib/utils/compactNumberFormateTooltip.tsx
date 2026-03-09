import { CustomTooltip } from '../common/Tooltip';
import { amountToCurrecyFormatter, customNumberFormatter } from './currency';

export const compactNumberFormateTooltip = (number:number) => {
  return (
    <CustomTooltip
      overlay={<>₹{amountToCurrecyFormatter(number || 0)}</>}
      childClassNames=" mt-0.5"
      overlayClassNames={
        'bg-gray-300 flex justify-center  rounded-md p-2 w-[170px]'
      }
    >
      <div className="flex justify-center font-medium">
        {customNumberFormatter(number||0)}
        {/* <InfoCircleIcon className="h-3" /> */}
      </div>
    </CustomTooltip>
  );
};

