'use client';


import { PdfIcon } from '@corpcare/shared-ui';
import Link from 'next/link';
export interface IAdvisoryDescriptionSchema {
  id: number;
  description: string;
}

const AdvisoryDescription = ({
  data,
}: {
  data: IAdvisoryDescriptionSchema;
}) => {
  return (
    <>
      <div
        className="bg-[#191919] text-xl px-4 lg:px-32 py-10 border-b border-secondaryColor text-white"
        style={{ margin: 0 }}
      >
        <h4 className="text-base lg:text-xl font-semibold text-white">
          Corpcare Investment Advisory Private Limited{' '}
        </h4>

        <p className="text-sm lg:text-base text-white mt-1">
          SEBI registered Investment Adviser, Registration no: INA000018249
          (registration from July 21 2023 - perpetual)
        </p>

        <h4 className="text-white text-base lg:text-xl font-semibold mt-4">
          Type of registration – Non-Individual
        </h4>

        <p className="text-sm lg:text-base text-white mt-1">
          Registered Office: Office No. 411, 4th Floor, A Wing, INS Towers, G Block, BKC, Bandra East, Mumbai 400051
        </p>

        <p className="text-sm lg:text-base text-white mt-1">
          Corresponding SEBI regional/local office address – Plot no C 4-A, G
          Block, Near Bank of India, Bandra Kurla Complex, Bandra East, Mumbai,
          Maharashtra – 400051
        </p>

        <p className="text-sm lg:text-base text-white mt-1">
          In case of grievances, clients can e-mail Corpcare Investment Advisory
          Private Limited at{' '}
          <Link
            className="text-brand hover:underline"
            href="mailto:grievances@corpcare.co.in"
          >
            grievances@corpcare.co.in
          </Link>
          . Clients may also lodge grievances with SEBI at{' '}
          <Link
            className="text-brand hover:underline"
            target="_blank"
            href="https://scores.sebi.gov.in/"
          >
            https://scores.sebi.gov.in/
          </Link>
        </p>
        <div className="text-white mt-2 mb-2">
          <h4 className="text-white text-base lg:text-xl font-semibold mt-4">
            Contact Details of Principal Officer:
          </h4>
          <p className="text-sm lg:text-base text-white mt-1">
            Shulin Satoskar
          </p>
          <p className="text-sm lg:text-base text-white mt-1">
            Email: shulin.satoskar@corpcare.co.in
          </p>
          <p className="text-sm lg:text-base text-white mt-1">
            Phone: +91 9620365570
          </p>
        </div>
        

{/*         <div className="text-white mt-2 mb-2">
          <h4 className="text-white text-base lg:text-xl font-semibold mt-4">
            Details of Grievance Redressal Officer:
          </h4>
          <p className="text-sm lg:text-base text-white mt-1">
            Ruxana Hansotia
          </p>
          <Link
            className="text-brand text-sm lg:text-base mt-1"
            href="mailto: ruxana.hansotia@corpcare.co.in"
          >
            ruxana.hansotia@corpcare.co.in
          </Link>
        </div> */}

        <h4 className="text-white text-base lg:text-xl font-semibold mt-4">
          Disclaimer:
        </h4>

        <p className="text-sm lg:text-base text-white mt-1">
          Registration granted by SEBI, membership of BASL (in case of IAs) and certification from NISM in no way guarantee performance of the intermediary or provide any assurance of returns to investors.
        </p>

        <div className="flex gap-3">
          <Link
            target="_blank"
            className="OutlineButton inline-flex gap-2 mt-8"
            href="https://corpcare-cms-assets-dev.s3.ap-south-1.amazonaws.com/Corpcare_Investor_charter_0644fb8242.pdf"
          >
            {' '}
            <PdfIcon /> Investment charter
          </Link>
        </div>
      </div>

    </>
  );
};

export default AdvisoryDescription;
