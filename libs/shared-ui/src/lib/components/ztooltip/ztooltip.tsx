import { ReactNode } from 'react';
import { ChevronIcon } from '../../icons';
import classNames from 'classnames';

export const CustomTooltip = ({
  children,
  overlay,
  overlayClassNames,
  childClassNames,
}: {
  children: ReactNode;
  overlay: ReactNode;
  overlayClassNames?: string | null;
  childClassNames?: string;
}) => {
  return (
    <div className="">
      <div
        className={classNames(
          'group relative first-letter:uppercase cursor-pointer inline-block ',
          childClassNames
        )}
      >
        {children}
        <div
          id="overlay-tooltip"
          className={classNames(
            'opacity-0 absolute z-50 group-hover:opacity-100 -translate-y-[0%] translate-x-[-50%] top-full left-1/2 right-0 mx-auto  mt-2 pointer-events-none',
            overlayClassNames
          )}
        >
          {overlay}
          <ChevronIcon className="absolute  bottom-full rotate-180 -translate-y-[0%] translate-x-[-50%] left-1/2  h-3 w-3 " />
        </div>
      </div>
    </div>
  );
};
