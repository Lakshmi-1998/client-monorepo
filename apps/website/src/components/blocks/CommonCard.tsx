import React from "react";
import { IoIosArrowUp } from "react-icons/io";

const features = [
    {
        title: "Mumbai",
        description: <p className="text-sm text-white">
            411, 4th Floor, <br /> A Wing, INS Towers, G Block, BKC, <br /> Bandra East, Mumbai - 400051
        </p>,
        bg: "bg-[#BD8F3E] text-white",
    },
    {
        title: "Indore ",
        description: <p className="text-sm">
            408, 4th Floor, <br /> Apollo Premier, Vijay Nagar,<br />  Indore - 452001
        </p>,
        bg: "bg-white text-gray-800",
    },
    {
        title: "Pune",
        description: <p className="text-sm ">
            601/603, 5th Floor, <br /> Corner Stone Premises,
            Above Irani Café,
            <br /> Prabhat Rd,
            Deccan Gymkhana, <br /> Pune - 411004,<br />
            Maharashtra
        </p>,
        bg: "bg-white text-gray-800",
    },
    {
        title: "Bengaluru",
        description: <p className="text-sm ">
            WeWork , 4th Floor<br /> Jupiter Block,
            Prestige Tech Park,
            <br /> Kadubeesanahali,<br />
            Bengaluru, <br /> Karnataka - 560103.
        </p>,
        bg: "bg-white text-gray-800",
    },
    // {
    //     title: "Mumbai",
    //     description: <p className="text-sm ">
    //         12th Floor, Parinee Crescenzo, <br /> Block G, Next to Kautilya Bhawan
    //         – 2,<br /> Bandra Kurla Complex, Bandra East,<br /> Mumbai – 400051,
    //         Maharashtra
    //     </p>,
    //     bg: "bg-white text-gray-800",
    // },
    // {
    //     title: "Mumbai",
    //     description: <p className="text-sm ">
    //         12th Floor, Parinee Crescenzo, <br /> Block G, Next to Kautilya Bhawan
    //         – 2,<br /> Bandra Kurla Complex, Bandra East,<br /> Mumbai – 400051,
    //         Maharashtra
    //     </p>,
    //     bg: "bg-[#BD8F3E] text-white",
    // },
];

export default function BranchesSection(props: any) {
    return (
        <div>
            <div onClick={props.onClick} style={{ position: "absolute", right: 0, cursor: "pointer", backgroundColor: "#bd8f3e", borderRadius: 10, color: "#fff", padding: 5 }}>
                <IoIosArrowUp ></IoIosArrowUp>

            </div>

            <div className="flex flex-col lg:flex-row justify-between items-center bg-[#E7E0D4] px-6 py-5 gap-8">

                {/* Left Content */}
                <div className="lg:w-1/2 space-y-4">
                    <p className="text-sm uppercase tracking-widest text-gray-600">Branches Of Corpcare</p>
                    <h1 className="text-3xl font-bold text-gray-900 leading-snug">
                        Corpcare Investment Advisory Private Limited
                    </h1>
                    <p className="text-gray-600 leading-relaxed">
                        SEBI registered Investment Adviser, Registration no: INA000018249
                        (registration from July 21 2023 - perpetual)
                    </p>
                    {/* <button className="flex items-center gap-2 text-blue-600 font-medium">
                    ▶ Video Showcase
                </button> */}
                </div>

                {/* Right Grid */}
                {/* <div style={{ display: "flex", flexDirection: "column" }}>
                <IoIosArrowUp></IoIosArrowUp> */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:w-1/2">

                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className={`${feature.bg} rounded-2xl shadow-lg p-6 border border-gray-200 hover:border-[#BD8F3E] transition-transform hover:scale-105 hover:shadow-2xl duration-300`}
                        >
                            <h2 className={`${feature.bg} text-lg font-semibold mb-2`}>{feature.title}</h2>
                            <div className={`${feature.bg} text-sm opacity-80`}>{feature.description}</div>
                        </div>
                    ))}
                </div>
                {/* </div> */}

            </div>
        </div>
    );
}