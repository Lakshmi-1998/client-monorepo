"use client"
import { useEffect, useState } from 'react';
import axios from 'axios';
import Image from 'next/image';
import { FaLinkedinIn } from 'react-icons/fa';
import { HiDownload } from "react-icons/hi";
const vcfCardDetails = [{
  name: "Jitendra Rathore", cardLink: "https://corpcare-cms-assets-dev.s3.ap-south-1.amazonaws.com/jitendra_c9995a4846.vcf?updated_at=2025-07-30T09:23:27.575Z"
},
{
  name: "Priyen Patel", cardLink: "https://corpcare-cms-assets-dev.s3.ap-south-1.amazonaws.com/priyen_675085c50b.vcf?updated_at=2025-10-13T08:46:57.802Z"
},
{
  name: "Aakash Mirani", cardLink: "https://corpcare-cms-assets-dev.s3.ap-south-1.amazonaws.com/aakash_c4a840cc0c.vcf?updated_at=2025-10-13T08:46:57.771Z"
},
{
  name: "Ankit Agarwal", cardLink: "https://corpcare-cms-assets-dev.s3.ap-south-1.amazonaws.com/ankit_1205b31a73.vcf?updated_at=2025-07-30T09:23:26.984Z"
},
{
  name: "Vrushali Gaikwad", cardLink: "https://corpcare-cms-assets-dev.s3.ap-south-1.amazonaws.com/vrushali_1da77925c8.vcf?updated_at=2025-07-30T09:23:27.877Z"
},
{
  name: "Amaan Kamran Patel", cardLink: "https://corpcare-cms-assets-dev.s3.ap-south-1.amazonaws.com/amaan_7069162966.vcf?updated_at=2025-07-30T09:23:05.379Z"
},
{
  name: "Danish Sayyed", cardLink: "https://corpcare-cms-assets-dev.s3.ap-south-1.amazonaws.com/danish_234afd39ae.vcf?updated_at=2025-07-30T09:23:27.667Z"
},
{
  name: "Sourabh Kumar", cardLink: "https://corpcare-cms-assets-dev.s3.ap-south-1.amazonaws.com/sourabh_3b309615e0.vcf?updated_at=2025-07-30T09:23:27.874Z"
},
{
  name: "Akshiv Patidar", cardLink: "https://corpcare-cms-assets-dev.s3.ap-south-1.amazonaws.com/akshiv_297ee4fa25.vcf?updated_at=2025-07-30T09:22:56.676Z"
}, {
  name: "Pooja More", cardLink: "https://corpcare-cms-assets-dev.s3.ap-south-1.amazonaws.com/pooja_138efd5a35.vcf?updated_at=2025-07-30T09:23:27.865Z"
},
{
  name: "Palak Tated", cardLink: "https://corpcare-cms-assets-dev.s3.ap-south-1.amazonaws.com/palak_d248d31883.vcf?updated_at=2025-07-30T09:23:27.873Z"
},
{
  name: "Kunal Joshi", cardLink: "https://corpcare-cms-assets-dev.s3.ap-south-1.amazonaws.com/kunal_392665bc2d.vcf?updated_at=2025-07-30T09:23:27.807Z"
},
{
  name: "Denil Savla", cardLink: "https://corpcare-cms-assets-dev.s3.ap-south-1.amazonaws.com/denil_d12d8d0c28.vcf?updated_at=2025-07-30T09:23:27.552Z"
},
{
  name: "Shivam Shelke", cardLink: "https://corpcare-cms-assets-dev.s3.ap-south-1.amazonaws.com/shivam_97fdd43bcb.vcf?updated_at=2025-07-30T09:23:27.698Z"
},
{
  name: "Anoop Mishra", cardLink: "https://corpcare-cms-assets-dev.s3.ap-south-1.amazonaws.com/anoop_cbdaa99e7b.vcf?updated_at=2025-07-30T09:23:27.029Z"
},
{
  name: "Shailesh Padwal", cardLink: "https://corpcare-cms-assets-dev.s3.ap-south-1.amazonaws.com/shailesh_e472e5c29a.vcf?updated_at=2025-07-30T09:23:27.800Z"
},
{
  name: "Arjun Bhanushali", cardLink: "https://corpcare-cms-assets-dev.s3.ap-south-1.amazonaws.com/arjun_cae5018a21.vcf?updated_at=2025-07-30T09:23:27.030Z"
},
]
export default function EmployeeProfile({
  id
}: {
  id: string 
}) {
  const [executive, setExecutive] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetchData = async () => {
      try {
        const res = await axios.get(
          `https://dev-cms.corpcare.co.in/api/es/${id}`
        );
        if (res.status === 200 && res.data?.data) {
          const processData = res.data?.data
            processData.attributes = {
              ...processData.attributes,
              vcfLink: vcfCardDetails.filter((val) => val.name === processData.attributes.name)[0]?.cardLink,
            };
 
          setExecutive(processData);
        } else {
          setExecutive(null);
        }
      } catch {
        setExecutive(null);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  // Anywhere in your page component

  const handleDownload = async (name, link) => {
    // let data = await downloadPDF("")
    const url = link
    const a = document.createElement('a')
    a.href = url
    a.download = `${name}.pdf`
    a.click()
  };


  // const generatePDF = async (phases: any) => {
  //   const html = `
  //   <html>
  //   <head>
  //     <style>
  //       body {
  //           background-image: url();
  //           background-size: cover;
  //           background-repeat: no-repeat;
  //           width: 100%;
  //           height: 150vh;
  //           margin: 0;
  //       }
  //       .ttc-text {
  //       position: absolute;
  //       transform: translate(-50%, -50%);
  //       font-family: 'Ibarra Real Nova', serif;
  //       color: black;
  //       font-weight: bold;
  //       white-space: nowrap;
  //       text-align: center;
  //       text-transform: uppercase;
  //       letter-spacing: 2px;
  //       }

  //       /* Name */
  //       .ttc-name {
  //           top: 13%;
  //           left: 44%;
  //           font-size: 2.2vw;
  //       }

  //       /* End date */
  //       .ttc-end-date {
  //           top: 90.5%;
  //           left: 45%;
  //           font-size: 1.8vw;
  //           text-transform: none;
  //       }

  //       .tableWrapperStyle{
  //           position: absolute;
  //           left: 85.5%;
  //           transform: translate(-50%, -50%);
  //           font-size: 1.4375rem;
  //           font-family: sanserif;
  //           font-weight: bolder;
  //           letter-spacing: 2px;
  //           white-space: nowrap;
  //           text-transform: "uppercase";
  //           display: flex;
  //           align-items: center;
  //           gap: 16px;
  //       }

  //       .cellStyle{
  //           border: transparent;
  //           padding: 8px 8px;
  //           width: auto;
  //           font-weight:bold;
  //       }

  //       .cellStyle4{
  //           border: transparent;
  //           padding: 5px 8px;
  //           width: auto;
  //           font-weight:bold;
  //       }

  //       .cellStyle2a{
  //           border: transparent;
  //           padding: 2px 8px;
  //           width: auto;
  //           font-weight:bold;
  //       }

  //       .ttc-phase {
  //           /* top: 17%;
  //           left: 50%; */
  //           font-size: 1.8vw;
  //       }

  //   </style>
  //   </head>
  //       <body>
  //           <p class="ttc-text ttc-name">{Name}</p>
  //           <p class="ttc-text ttc-end-date">{EndDate}</p>
  //           <p className="ttc-text ttc-end-date">{EndDate}</p>
  //           <p className="ttc-text ttc-city">{CityName}</p>  
  //       </body>
  //   </html>
  //       `
  //   const res = await fetch('/api/download-pdf', {
  //     method: 'POST',
  //     headers: { 'Content-Type': 'application/json' },
  //     body: JSON.stringify({ html }),
  //   })

  //   if (!res.ok) {
  //     // setMessage('PDF generation failed')
  //     return
  //   }

  //   const blob = await res.blob()
  //   const url = URL.createObjectURL(blob)
  //   const a = document.createElement('a')
  //   a.href = url
  //   a.download = `SSYTTC_Phase.pdf`
  //   a.click()
  //   URL.revokeObjectURL(url)
  // }


  if (loading) return <SkeletonProfile />;
  if (!executive) return <NotFoundProfile />;

  const {
    name,
    designation,
    email,
    linkedin,
    address,
    about,
    website,
    imageUrl,
    vcfLink
  } = executive.attributes;

  return (
    <div className="w-full mx-auto bg-white shadow-[0_8px_30px_rgba(0,0,0,0.1)] overflow-hidden">
      {/* Banner Section with background image and logo */}
      <div className="relative w-full h-40 sm:h-48 md:h-56">
        {/* Background Image */}
        <Image
          src="https://dev-cms.corpcare.co.in/uploads/andrej_lisakov_g3z_Cg_Ui_Ptg_unsplash_1_1_072c0d2770.png"
          alt="Banner Background"
          fill
          className="object-cover"
          priority
        />

        {/* CorpCare Logo - right center */}
        <div className="absolute top-1/2 right-6 sm:right-10 -translate-y-1/2">
          <Image
            src="https://dev-cms.corpcare.co.in/uploads/Group_241085_09888a5da7.png"
            alt="CorpCare Logo"
            width={180}
            height={90}
            className="object-contain max-h-full"
            priority
          />
        </div>

        {/* Profile Image */}
        <div className="absolute -bottom-16 left-6 sm:left-10">
          <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full border-[6px] border-white shadow-lg overflow-hidden bg-gray-100">
            <Image
              src={imageUrl}
              alt="Profile"
              width={144}
              height={144}
              className="object-cover w-full h-full"
            />
          </div>
        </div>
      </div>
      {/* info-section */}
      <div className="pt-20 pb-10 px-6 sm:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-8 p-4 sm:p-6 border border-gray-100 rounded-xl shadow-sm bg-white">
          {/* Name & Role */}
          <div className="text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 tracking-tight">
              {name}
            </h2>
            <p className="text-sm text-gray-500 mt-1">{designation}</p>
          </div>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-8 w-full md:w-auto">
            {/* Contact Info */}
            <div className="flex items-center gap-2 text-sm text-gray-700 md:justify-center md:text-left">
              <span className="w-10 h-10 rounded-full bg-brand bg-opacity-10 flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-brand"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
              </span>
              <span className="hover:text-blue-600 transition-colors break-all text-left whitespace-nowrap">
                {email}
              </span>
            </div>

            {/* LinkedIn */}
            <div className="flex items-center gap-2 text-sm text-gray-700 md:justify-end">
              <span className="w-10 h-10 rounded-full bg-brand bg-opacity-10 flex items-center justify-center hover:scale-105 transition-transform shadow-md">
                <FaLinkedinIn className="w-5 h-5 text-brand" />
              </span>
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand font-semibold hover:text-blue-600 transition-colors text-left"
              >
                LinkedIn
              </a>
            </div>
            <div className="flex items-center flex-row gap-2 cursor-pointer" onClick={() => handleDownload(name, vcfLink)}>
              <button

                style={{
                  // position: 'fixed',
                  bottom: '20px',
                  right: '20px',
                  color: '#C29340',
                  backgroundColor: '#F9F4EC',
                  border: 'none',
                  padding: '12px',
                  borderRadius: '50px',
                  boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
                  cursor: 'pointer',
                  fontSize: '16px',
                  // zIndex: 999,
                }}
              >
                <HiDownload></HiDownload>
              </button>
              <p className='text-[#C29340] font-semibold text-sm'>Save Contact</p>
            </div>


          </div>
        </div>
      </div>
      {/* profile-details-section */}
      <div className="px-6 sm:px-10 pb-10">
        <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-6 sm:p-8 flex flex-col gap-6 md:flex-row md:gap-12 md:items-start">
          {/* Left Column: Designation, Qualification, Website, Address */}
          <div className="flex flex-col gap-4 w-full md:w-1/3">
            {/* Website */}
            <div>
              <h3 className="text-gray-500 text-xs uppercase font-medium tracking-wider">
                Website
              </h3>
              <a
                href={website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand font-semibold text-sm hover:underline break-words"
              >
                {website}
              </a>
            </div>

            {/* Address */}
            <div>
              <h3 className="text-gray-500 text-xs uppercase font-medium tracking-wider">
                Address
              </h3>
              <p className="text-gray-800 text-sm leading-relaxed">{address}</p>
            </div>
          </div>

          {/* Right Column: Bio */}
          <div className="w-full md:w-2/3">
            <h3 className="text-gray-500 text-xs uppercase font-medium tracking-wider mb-2">
              About
            </h3>
            <p className="text-gray-700 text-sm leading-relaxed">{about}</p>
          </div>
        </div>
      </div>


    </div >
  );
}

const SkeletonProfile = () => (
  <div className="w-full mx-auto bg-white shadow-[0_8px_30px_rgba(0,0,0,0.1)] overflow-hidden animate-pulse">
    {/* Banner Section */}
    <div className="relative w-full h-40 sm:h-48 md:h-56 bg-gray-200" />

    {/* Info Section */}
    <div className="pt-20 pb-10 px-6 sm:px-10 space-y-6">
      <div className="h-20 bg-gray-200 rounded-xl" />
      <div className="h-64 bg-gray-200 rounded-xl" />
    </div>
  </div>
);

const NotFoundProfile = () => (
  <div className="flex flex-col items-center justify-center py-16 px-4 sm:px-6 text-center">
    {/* SVG Illustration */}
    <svg
      className="w-60 h-60 text-gray-300 mb-6"
      viewBox="0 0 512 512"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="256" cy="256" r="256" fill="currentColor" />
      <path
        d="M176 160h160a16 16 0 0 1 16 16v160a16 16 0 0 1-16 16H176a16 16 0 0 1-16-16V176a16 16 0 0 1 16-16zm144 32h-128v128h128V192z"
        fill="white"
      />
      <path d="M196 196h120v120H196z" fill="#E5E7EB" />
      <path d="M212 212h88v12h-88v-12zm0 32h60v12h-60v-12z" fill="white" />
    </svg>

    <h2 className="text-xl sm:text-2xl font-semibold text-gray-700">
      Executive Not Found
    </h2>
    <p className="text-gray-500 mt-2 max-w-md">
      The executive profile you’re looking for might have been removed or is
      temporarily unavailable.
    </p>
  </div>
);
