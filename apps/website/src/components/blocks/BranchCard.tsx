import { BsFillBuildingsFill } from "react-icons/bs";
import { HiMiniBuildingLibrary } from "react-icons/hi2";
import { FaBuilding } from "react-icons/fa";
import { HiMiniBuildingOffice2 } from "react-icons/hi2";
import { BsChevronDown } from "react-icons/bs";

export default function BranchCard(props) {
    const branches = [
        { name: "Mumbai", icon: <HiMiniBuildingOffice2 className="w-5 h-5 text-white" /> },
        { name: "Indore", icon: <BsFillBuildingsFill className="w-5 h-5 text-white" /> },
        { name: "Pune", icon: <HiMiniBuildingLibrary className="w-5 h-5 text-white" /> },
        { name: "Bengaluru", icon: <FaBuilding className="w-5 h-5 text-white" /> },
    ];

    return (
        <div className="w-full bg-[#B6862C] py-3 px-3 flex items-center justify-between space-x-3  shadow-md">
            <span className="text-white font-semibold mr-4">Branches of Corpcare</span>

            {branches.map((b, i) => (
                <div
                    key={i}
                    className="flex items-center space-x-2 bg-[#CFAE6C] w-[194px] rounded-full h-[45px] shadow-sm hover:bg-[#d8bb7b] transition p-[5px]"
                >
                    <div className="bg-black p-2 rounded-full flex items-center justify-center">
                        {b.icon}
                    </div>
                    <span className="text-white text-sm font-medium text-center w-[-webkit-fill-available]">{b.name}</span>
                </div>
            ))}

            <div className="ml-auto bg-[#CFAE6C] rounded-full p-2 cursor-pointer hover:bg-[#d8bb7b] transition" onClick={props.onClick}>
                <span className="text-white font-bold text-lg"><BsChevronDown></BsChevronDown></span>
            </div>
        </div>
    );
}
