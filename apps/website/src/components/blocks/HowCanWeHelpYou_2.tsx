'use client';
import { IHowCanWeHelpYou } from '@corpcare/shared-api';
import { useState } from 'react';
import { Grid, Keyboard, Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { normalizeCmsImage } from '@corpcare/shared-api';
import classNames from 'classnames';
import { ZPopup } from '@corpcare/shared-ui';
// components/ArticleCard.tsx
import Image from 'next/image';
export function HowCanWeHelpYou_2({ data }: { data?: IHowCanWeHelpYou }) {
  const [reachedEnd, setReachedEnd] = useState(false);
  const [reachedStart, setReachedStart] = useState(true);
  const [open, setOpen] = useState(false);
  const [popupData, setPopupData] = useState([]);
  const cardClick = (item: any) => {
    if (item?.cardContent != null && item?.cardContent != '') {
      setOpen(!open);
      setPopupData(item);
    }
  };
  const handleClose = () => {
    setOpen(false);
  };
  return (
    <div className="bg-split-white-light-bottom lg:bg-split-white-light-left-40relative">
      {data?.miscellaneousFigure?.map((item, index) => {
        const figure = normalizeCmsImage(item?.figure);

        return (
          <div
            key={index}
            className={classNames(
              'absolute',
              item?.alignment === 'Top-Left' && 'top-0 left-0',
              item?.alignment === 'Top-Right' && 'top-0 right-0',
              item?.alignment === 'Bottom-Left' && 'bottom-0 left-0',
              item?.alignment === 'Bottom-Right' && 'bottom-0 right-0',
              item?.alignment === 'Center-Left' && 'bottom-1/2 left-0',
              item?.alignment === 'Center-Right' && 'bottom-1/2 right-0'
            )}
          >
            <img
              src={figure?.url}
              alt={figure?.alternativeText || ''}
              className="object-cover w-auto h-auto"
            />
          </div>
        );
      })}
      <div className="container mx-auto  p-5 lg:p-10">
        <h2
          className="font-medium text-lg lg:text-xl  tracking-[0.02em] text-brand uppercase overflow-hidden before:h-[2px] after:h-[2px] after:bg-brand 
           after:inline-block after:relative after:align-middle after:w-6
           before:bg-brand before:inline-block before:relative before:align-middle 
           before:w-6 before:right-2 after:left-2 p-4"
        >
          {data?.heading}
        </h2>
        <h1 className="font-medium text-2xl lg:text-[2.25rem] lg:leading-[3.5rem] tracking-[0.02em] text-[#191919] mb-10 lg:max-w-xl">
          {data?.subHeading}
        </h1>

        <div className="relative mb-10 lg:mb-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {data?.card?.map((item, index) => {
              return (
                <ArticleCard
                  key={item.id}
                  {...item}
                  onClick={() => cardClick(item)}
                ></ArticleCard>
              );
            })}
          </div>

          <ZPopup
            openPopup={open}
            popupData={popupData}
            handleClose={handleClose}
          ></ZPopup>
        </div>
      </div>
    </div>
  );
}

const ArticleCard = (props) => {
  const image = normalizeCmsImage(props?.cardImage);
  return (
    <div
      className="max-w-sm rounded-2xl overflow-hidden shadow-lg bg-white p-4"
      onClick={props.onClick}
    >
      <div className="relative w-full h-48 rounded-xl overflow-hidden">
        <Image
          src={image?.url} // Place your image in public folder
          alt={image?.alternativeText}
          fill
          className="object-cover"
        />
      </div>

      <div className="mt-4 space-y-2">
        <h2 className="text-lg font-semibold text-gray-800 hover:text-indigo-600 transition">
          {props?.cardHeading}
        </h2>
        <p className="text-gray-600 text-sm">{props?.cardDescription}</p>
      </div>
    </div>
  );
};

export default ArticleCard;
