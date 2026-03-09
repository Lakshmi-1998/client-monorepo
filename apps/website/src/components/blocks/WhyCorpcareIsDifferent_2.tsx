'use client';
import { normalizeCmsImage } from '@corpcare/shared-api';
import classNames from 'classnames';
import { IWhyCorpcareIsDifferent } from '@corpcare/shared-api';

export function WhyCorpcareIsDifferent_2({
  data,
}: {
  data: IWhyCorpcareIsDifferent;
}) {
  const backgroundImage = normalizeCmsImage(data?.backgroundImage);

  return (
    <div className="relative lg:h-[56.25rem] 2xl:container 2xl:mx-auto lg:flex-row flex-col flex lg:my-24">
      <div className="lg:w-[960px] lg:z-20 w-full  lg:max-w-5xl lg:max-h-full max-h-[316px] ">
        <img
          src={backgroundImage?.url}
          alt={backgroundImage?.alternativeText}
          className="w-full h-auto object-cover max-h-[820px]"
        />
      </div>
      <div className="lg:w-[960px] max-h-fit lg:z-20 bg-[#191919] px-5 lg:px-14 py-5 lg:absolute lg:bottom-0 lg:right-0">
        <h2
          className="font-medium text-lg lg:text-xl leading-8 tracking-[0.02em] text-brand uppercase text-left overflow-hidden before:h-[2px]
           before:bg-brand before:inline-block  before:relative before:align-middle
           before:w-6 before:right-2 p-4 "
        >
          {data?.heading}
        </h2>
        <h1 className="font-medium text-[1.75rem] lg:text-4xl tracking-[0.02em] text-white text-left lg:leading-[48px] mb-8 lg:mb-10">
          {data?.subHeading}
        </h1>
        {Array.isArray(data?.whyCorpcareCard) &&
          data.whyCorpcareCard.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
              {data.whyCorpcareCard.map((product, index) => {
                const isLast = index === data.whyCorpcareCard!.length - 1;
                const shouldSpan =
                  data.whyCorpcareCard!.length % 2 !== 0 && isLast;
                return (
                  <ServiceCard
                    key={index}
                    {...product}
                    shouldSpan={shouldSpan}
                  />
                );
              })}
            </div>
          )}
      </div>
    </div>
  );
}
// components/ServiceCard.tsx
import Image from 'next/image';

const ServiceCard = (props) => {
  const cardImage = normalizeCmsImage(props?.cardImage);

  return (
    <div
      className={`bg-white rounded-2xl shadow-md text-center p-6 max-w-xs mx-auto hover:shadow-xl transition ${
        props.shouldSpan ? 'col-span-2' : ''
      }`}
    >
      <div className="mx-auto w-14 h-14 mb-4 shadow-2xl bg-[#fdf6e3] rounded-xl flex items-center justify-center">
        <Image
          src={cardImage.url} // Save the icon image in public folder
          alt={cardImage.alternativeText}
          width={24}
          height={24}
        />
      </div>
      <h3 className="text-lg font-semibold text-gray-800 mb-2">
        {props.cardHeading}
      </h3>
      <p className="text-sm text-gray-500">{props?.cardDescription}</p>
    </div>
  );
};

export default ServiceCard;
