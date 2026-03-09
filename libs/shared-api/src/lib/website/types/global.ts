import { CmsImage } from '../common';
import { ILink } from './shared';

export interface IFooter {
  footerLabel?: string;
  footerImage?: CmsImage;
  footerBottomLinks?: ILink[];
  footerColumns?: {
    title?: string;
    links?: ILink[];
  }[];
  socialNetworks?: {
    url?: string;
    socialImage?: CmsImage;
  }[];
}

export interface IHeader {
  authButton?: ILink[];
  companyLogo?: CmsImage;
  headerMenuList?: {
    heading?: string;
    headerMenuItem?: {
      subHeading?: string;
      links?: ILink[];
    }[];
  }[];
}

import { createContext, useContext } from 'react';

export type GlobalData = {
  header: IHeader;
  footer: IFooter;
};

export const GlobalContext = createContext<GlobalData | null>(null);

export const useGlobal = () => {
  const global = useContext(GlobalContext);

  if (!global) {
    throw new Error('useGlobal must be used inside GlobalProvider');
  }

  return global;
};
