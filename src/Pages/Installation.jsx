import { Download, Star } from "lucide-react";
import React from "react";

const Installation = () => {
  return (
    <div className="container mx-auto my-20">
      <div className="text-center mb-10 mx-6">
        <h1 className="text-3xl md:text-5xl font-bold text-[#001931] mb-4">
          Your Installed Apps
        </h1>
        <p className="text-[#627382] text-xl">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>
      <div className="flex justify-between items-center mx-2">
        <p className="text-2xl font-semibold text-[#001931]">1 Apps Found</p>
        <fieldset className="fieldset">
          <select defaultValue="Sort By Size" className="select">
            <option disabled={true}>Sort By Size</option>
            <option>High-Low</option>
            <option>Low-High</option>
          </select>
        </fieldset>
      </div>
      <div className="flex justify-between items-center bg-white p-4 rounded-[6px] my-4 mx-2">
        <div className="flex items-center">
          <div className="">
          <img src={''} alt={''} className="h-20 w-20 p-2 rounded-[8px] bg-[#D9D9D9]"/>
          </div>
          <div className="ml-4">
            <h4 className="font-medium text-lg md:mb-4">Forest: Focus for Productivity</h4>
            <div className="flex gap-5">
              <span className="flex gap-2 text-[#00D390]">
                <Download size={20} />
                9M
              </span>
              <span className="flex gap-2 text-[#FF8811]">
                <Star size={20} />
                5
              </span>
              <span className="text-[#627382] hidden md:flex">258 MB</span>
            </div>
          </div>
        </div>
        <button className="btn bg-[#00D390] text-white">Uninstall</button>
      </div>
    </div>
  );
};

export default Installation;
