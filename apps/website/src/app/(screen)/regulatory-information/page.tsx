'use client';
import { Layout } from '../../../components/blocks/Layout';
import { FiFileText } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { cmsApiInstance,useGlobal } from '@corpcare/shared-api';
import { useEffect, useState } from 'react';

const grievanceData = [
  {
    designation: 'Compliance Officer',
    person: 'Ankit Agarwal',
    address:
      'Office No. 411, 4th Floor, A Wing, INS Towers, G Block, BKC, Bandra East, Mumbai 400051',
    email: 'ankit.agarwal@corpcare.co.in',
    hours: '10:00 am to 6:00 pm',
  },
  {
    designation: 'Principal Officer (Intimated to SEBI)',
    person: 'Danish Sayyed - Head - Research & Advisory - Fixed Income',
    address:
      'Office No. 411, 4th Floor, A Wing, INS Towers, G Block, BKC, Bandra East, Mumbai 400051',
    email: 'danish.sayyed@corpcare.co.in',
    hours: '10:00 am to 6:00 pm',
  },
];

const RegulatoryInformation = () => {
  const global=useGlobal()
  const [complaints, setComplaints] = useState<any[]>([]);
  const [audit, setAudit] = useState<any[]>([]);
  const relatedLinks = [
    {
      name: 'Investor Complaints',
      link: 'https://corpcare-cms-assets-dev.s3.ap-south-1.amazonaws.com/investor_complaint_file_0471606a32.pdf?updated_at=2025-12-23T10:05:23.165Z',
    },
    {
      name: 'Auditor Certificate / Client Segregation',
      link: 'https://corpcare-cms-assets-dev.s3.ap-south-1.amazonaws.com/auditor_certificate_2025_cdaf68b66b.pdf',
    },
    { name: 'UPI Payments', link: 'https://www.corpcare.co.in/payment' },
  ];

  useEffect(() => {
    const fetchData = async () => {
      const complaintsData = await fetchDisclosuresListing('Charter');
      const auditData = await fetchDisclosuresListing('Audit');
      setComplaints(complaintsData.disclosure);
      setAudit(auditData.disclosure);
    };
    fetchData();
  }, []);

  const fetchDisclosuresListing = async (category) => {
    const {
      data: { data, meta },
    } = await cmsApiInstance.get<{
      data: {
        attributes: any;
      }[];
      meta?: {
        pagination?: {
          page: number;
          pageSize?: number;
          pageCount?: number;
          total?: number;
        };
      };
    }>(`/disclosures`, {
      params: {
        sort: 'createdAt:desc',
        filters: {
          category: { title: category },
        },
      },
    });
    return {
      pagination: meta?.pagination,
      disclosure: data,
    };
  };

  return (
    <Layout global={global}>
      <div
        className="bg-white lg:p-8 p-3 gap-y-8"
        style={{ padding: '4rem', paddingTop: 0 }}
      >
        {/*  Regulatory Information */}
        <div className="2xl:container 2xl:mx-auto  flex flex-col-reverse lg:flex-row items-center  gap-[3rem]">
          <div className="lg:flex-1 flex flex-col  justify-center">
            <h2
              className="font-medium text-lg lg:text-xl lg:leading-8 tracking-[0.02em] text-brand uppercase text-left overflow-hidden before:h-[2px]
           before:bg-brand before:inline-block before:relative before:align-middle 
           before:w-6 before:right-2 p-4 "
            >
              {' Regulatory Information'}
            </h2>
            <h1 className="max-w-[518px] font-medium  text-lg text-gray-600 tracking-[0.02em]  text-left lg:leading-[34px] mb-5 lg:mb-10 text-justify">
              At CorpCare, we are committed to upholding the highest standards
              of regulatory compliance to safeguard the interests of our clients
              with the utmost professionalism and integrity. As a fully
              regulated entity, we adhere to all relevant laws, rules, and
              guidelines established by the governing regulatory bodies. This
              page offers crucial information about our regulatory
              responsibilities, licenses, and the authorities that oversee our
              operations.
            </h1>
          </div>

          <div className="max-w-full w-[22rem] lg:w-[40rem] flex justify-end relative pt-7 lg:pt-10">
            <img
              src={
                'https://corpcare-cms-assets-dev.s3.ap-south-1.amazonaws.com/disclosure_1_db17285444.jpg?updated_at=2025-03-13T06:37:36.116Z'
              }
              alt="Disclosure"
              className="w-[16.5rem] lg:w-[30rem] h-[15.375rem] lg:h-[27.875rem]"
            />

            <img
              src={
                'https://corpcare-cms-assets-dev.s3.ap-south-1.amazonaws.com/disclosure_2_b5661e8de0.jpg?updated_at=2025-03-13T06:36:05.974Z'
              }
              alt="Disclosure"
              className="w-[9.625rem] lg:w-[17.5rem] h-[9.625rem] lg:h-[17.5rem] absolute top-0 left-0"
            />
          </div>
        </div>

        {/* Investment Advisory */}
        <h2
          className="font-medium text-lg lg:text-xl lg:leading-8 tracking-[0.02em] text-brand uppercase text-left overflow-hidden before:h-[2px]
           before:bg-brand before:inline-block before:relative before:align-middle 
           before:w-6 before:right-2 p-4 mt-6"
        >
          {' Investment Advisory'}
        </h2>
        <div className=" flex flex-col items-center  mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full ">
            {/* Audit Reports Card */}
            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all border  border-brand"
            >
              <h2 className="text-lg font-normal mb-4 text-brand">Audit</h2>
              {audit && audit.length > 0 ? (
                <ul className="space-y-2">
                  {audit.map((item, index) => (
                    <li
                      key={index}
                      className="cursor-pointer text-gray-600 border-b pb-2 flex items-center gap-2 hover:underline hover:text-brand"
                      onClick={() => {
                        window.open(item?.attributes?.slug || '', '_blank');
                      }}
                    >
                      <FiFileText className="text-gray-500 text-lg hover:text-brand" />
                      <div>
                        <span className="font-medium  text-lg text-gray-600 hover:text-brand">
                          {item?.attributes?.title}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500">No audit reports available.</p>
              )}
            </motion.div>

            {/* Investor Complaints Card */}
            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all border  border-brand"
            >
              <h2 className="text-lg font-normal  mb-4 text-brand">Charter</h2>
              {complaints && complaints.length > 0 ? (
                <ul className="space-y-2">
                  {complaints.map((item, index) => (
                    <li
                      key={index}
                      className="cursor-pointer text-gray-600 border-b pb-2 flex items-center gap-2 hover:underline hover:text-brand"
                      onClick={() => {
                        window.open(item?.attributes?.slug || '', '_blank');
                      }}
                    >
                      <FiFileText className="text-gray-500 text-lg hover:text-brand" />
                      <div>
                        <span className="font-medium  text-lg text-gray-600 hover:text-brand">
                          {item?.attributes?.title}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500">No complaints available.</p>
              )}
            </motion.div>
          </div>
        </div>

        {/* Grievance Redressal */}

        <div className="py-9">
          <h2
            //  className="font-normal text-center text-2xl  mb-4 tracking-[0.02em] text-brand   overflow-hidden before:h-[2px] p-4 ">

            className="font-medium text-lg lg:text-xl lg:leading-8 tracking-[0.02em] text-brand uppercase text-left overflow-hidden before:h-[2px]
           before:bg-brand before:inline-block before:relative before:align-middle 
           before:w-6 before:right-2 p-4 mt-6 mb-6"
          >
            {' Grievance Redressal'}
          </h2>

          <div
            className="overflow-hidden rounded-3xl shadow-2xl border border-gray-300 dark:border-gray-700 
                      backdrop-blur-xl bg-white/70 dark:bg-gray-900/80 ring-1 ring-gray-200/50 dark:ring-gray-700/50 
                      transition-all duration-300 hover:ring-2 hover:ring-brnd/50"
          >
            <table className="w-full text-left text-gray-800 dark:text-gray-200">
              {/* Header with Light Gray & Brand Color Mix */}
              <thead>
                <tr>
                  {[
                    'Designation',
                    'Contact Person',
                    'Address',
                    'Email ID',
                    'Working Hours',
                  ].map((header, i) => (
                    <th
                      key={i}
                      className="py-6 px-6 text-lg font-medium tracking-wide text-brnd-dark text-left"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-300 dark:divide-gray-700">
                {grievanceData.map((row, i) => (
                  <tr
                    key={i}
                    className="hover:bg-gradient-to-r from-gray-100 to-brnd/10 dark:from-gray-800 dark:to-gray-900 
                           transition-all duration-300 hover:shadow-md hover:scale-[1.02]"
                  >
                    <td className="py-6 px-6 text-sm font-semibold text-left">
                      {row.designation}
                    </td>
                    <td className="py-6 px-6 text-sm text-left font-normal">
                      {row.person}
                    </td>
                    <td className="py-6 px-6 text-sm text-left font-normal">
                      {row.address}
                    </td>
                    <td className="py-6 px-6 text-sm font-semibold text-brnd text-left">
                      {/* {row.contact} <br /> */}
                      <a
                        href={`mailto:${row.email}`}
                        className="hover:underline hover:text-brnd-dark"
                      >
                        {row.email}
                      </a>
                    </td>
                    <td className="py-6 px-6 text-sm text-left font-normal">
                      {row.hours}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* RELATED LINKS */}
        <h2
          className="font-medium text-lg lg:text-xl lg:leading-8 tracking-[0.02em] text-brand uppercase text-left overflow-hidden before:h-[2px]
           before:bg-brand before:inline-block before:relative before:align-middle 
           before:w-6 before:right-2 p-4 mt-6"
        >
          {'Related links'}
        </h2>
        <div className=" flex flex-col items-center  mt-4">
          <div className="grid grid-cols-1 md:grid-cols-1 gap-6 w-full ">
            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all border  border-brand"
            >
              <h2 className="text-lg font-normal mb-4 text-brand">
                More links
              </h2>

              <ul className="space-y-2">
                {relatedLinks.map((item, index) => (
                  <li
                    key={index}
                    className="cursor-pointer text-gray-600 border-b pb-2 flex items-center gap-2 hover:underline hover:text-brand"
                    onClick={() => {
                      window.open(item?.link || '', '_blank');
                    }}
                  >
                    <FiFileText className="text-gray-500 text-lg hover:text-brand" />
                    <div>
                      <span className="font-medium  text-lg text-gray-600 hover:text-brand">
                        {item?.name}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>

        {/* Contact For Investor Grievance */}

        <div className="min-h-screen flex items-center justify-center bg-[#f9f3ef] dark:bg-gray-900 px-6 sm:px-12 py-16">
          <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left Side - Text Content in Card */}
            <div className="hidden md:block">
              <img
                src={
                  'https://corpcare-cms-assets-dev.s3.ap-south-1.amazonaws.com/contact_44c0573ab6.jpg?updated_at=2025-03-13T06:36:04.973Z'
                } // Replace with actual image URL
                alt="Investor Grievance"
                className="w-full h-auto rounded-3xl shadow-lg"
              />
            </div>

            {/* Right Side - Image */}
            <div className="bg-white dark:bg-gray-800 shadow-lg rounded-3xl p-8 md:p-12">
              <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                Contact For Investor Grievance
              </h2>

              {/* Email */}
              <p className="text-lg font-medium text-[#964B00] dark:text-[#d9a580]">
                <a
                  href="mailto:investor.grievance@corpcare.co.in"
                  className="hover:underline"
                >
                  investor.grievance@corpcare.co.in
                </a>
              </p>

              {/* SCORES Info */}
              <p className="text-gray-700 dark:text-gray-300 mt-4 text-sm">
                If you are not satisfied with the resolution provided, you can
                lodge your complaint online at{' '}
                <a
                  href="https://scores.sebi.gov.in"
                  className="text-brnd hover:underline"
                >
                  https://scores.sebi.gov.in
                </a>
              </p>

              {/* Filing Complaint Section */}
              <h3 className="text-lg font-medium text-gray-900 dark:text-gray-200 mt-6">
                Filing complaint on scores – easy & quick
              </h3>
              <ul className="list-disc pl-6 text-gray-800 dark:text-gray-300 mt-2 space-y-1 text-sm">
                <li>Register on SCORES portal</li>
                <li>
                  Mandatory details for filing complaints on SCORES:
                  <ul className="list-none pl-4 mt-1 text-sm">
                    <li>- Name, PAN, Address, Mobile Number, E-mail ID</li>
                  </ul>
                </li>
                <li>
                  <span className="font-medium">Benefits:</span>
                  <ul className="list-none pl-4 mt-1 text-sm">
                    <li>- Effective Communication</li>
                    <li>- Speedy redressal of grievances</li>
                  </ul>
                </li>
              </ul>

              {/* ODR Portal Info */}
              <p className="text-gray-700 dark:text-gray-300 mt-6 text-sm">
                Your attention is drawn to the SEBI circular no.{' '}
                <span className="font-normal">
                  SEBI/HO/OIAE/OIAE_IAD-1/P/CIR/2023/131 dated July 31, 2023
                </span>
                , on “Online Resolution of Disputes in the Indian Securities
                Market”. A common Online Dispute Resolution Portal (“ODR
                Portal”) which harnesses conciliation and online arbitration for
                resolution of disputes arising in the Indian Securities Market
                has been established. If you are not satisfied with the
                resolution provided, you can access ODR Portal at{' '}
                <a
                  href="https://smartodr.in/"
                  className="text-brnd hover:underline"
                >
                  https://smartodr.in/
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default RegulatoryInformation;
