import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import { faThumbsUp } from "@fortawesome/free-solid-svg-icons";
import { Download } from "lucide-react";
import React from "react";

const AppDetailsCard = () => {
  return (
    <div className="card card-side bg-base-100 shadow-sm container mx-auto flex flex-col md:flex-row">
      <figure className="">
        <img
          src="https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp"
          alt="data"
          className="h-90"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title font-bold text-[32px]">SmPlan:ToDo List with Reminder</h2>
        <p className="text-xl text-[#627382]">Developed by <span className="text-transparent bg-clip-text bg-gradient-to-br from-indigo-500 to-purple-500 font-semibold">productive.io</span></p>
        <div>
          <div className="stats shadow flex flex-col md:flex-row">
            <div className="stat">
              <div className="stat-desc"><Download size={30} color="#00D390" /></div>
              <div className="stat-title font-medium">Downloads</div>
              <div className="stat-value">89,400</div>
            </div>
            <div className="stat">
              <div className=""><FontAwesomeIcon icon={faStar} size="2x" color="#FF8811" /></div>
              <div className="stat-title font-medium">Average Ratings</div>
              <div className="stat-value">89,400</div>
            </div>
            <div className="stat">
              <div className="text-indigo-500"><FontAwesomeIcon icon={faThumbsUp} bounce size="2x" color='' /></div>
              <div className="stat-title font-medium">Total Reviews</div>
              <div className="stat-value">89,400</div>
            </div>
          </div>
        </div>
        <div className="card-actions justify-start">
          <button className="btn bg-[#00D390] text-white mt-7">Install Now (291 MB)</button>
        </div>
      </div>
    </div>
  );
};

export default AppDetailsCard;
