import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import { faThumbsUp } from "@fortawesome/free-solid-svg-icons";
import { Download } from "lucide-react";
import React from "react";
import { useLocation } from "react-router";

const AppDetailsCard = () => {
  const { state } = useLocation();
  const { title, companyName, downloads, ratingAvg, reviews,image } = state;

  return (
    <div className="card card-side shadow-sm container mx-auto flex flex-col md:flex-row">
      <figure className="bg-base-100 p-5">
        <img
          src={image}
          alt={title}
          className="h-90 w-90"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title font-bold text-[32px]">
          {title}
        </h2>
        <p className="text-xl text-[#627382]">
          Developed by {""}
          <span className="text-transparent bg-clip-text bg-gradient-to-br from-indigo-500 to-purple-500 font-semibold">
           { companyName }
          </span>
        </p>
        <p className="border-b-2 border-gray-300 my-5"></p>
        <div>
          <div className="stats flex flex-col md:flex-row">
            <div className="stat">
              <div className="stat-desc">
                <Download size={30} color="#00D390" />
              </div>
              <div className="stat-title font-medium">Downloads</div>
              <div className="stat-value">{downloads}</div>
            </div>
            <div className="stat">
              <div className="">
                <FontAwesomeIcon icon={faStar} size="2x" color="#FF8811" />
              </div>
              <div className="stat-title font-medium">Average Ratings</div>
              <div className="stat-value">{ratingAvg}</div>
            </div>
            <div className="stat">
              <div className="text-indigo-500">
                <FontAwesomeIcon icon={faThumbsUp} bounce size="2x" color="" />
              </div>
              <div className="stat-title font-medium">Total Reviews</div>
              <div className="stat-value">{reviews}</div>
            </div>
          </div>
        </div>
        <div className="card-actions justify-start">
          <button className="btn bg-[#00D390] text-white">
            Install Now (291 MB)
          </button>
        </div>
      </div>
    </div>
  );
};

export default AppDetailsCard;
