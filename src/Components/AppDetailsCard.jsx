import Ratings from "../assets/icon-ratings.png";
import ThumbsUp from "../assets/icon-review.png";
import Download from "../assets/icon-downloads.png";
import React, { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

const AppDetailsCard = () => {
  const notify = () => toast("Your App Is Installed!");
  const [installation, setInstallation] = useState(false);
  const { state } = useLocation();
  const { title, companyName, downloads, ratingAvg, reviews, image, size } =
    state;
  const formattedDownloads = (downloads / 1_000_000).toFixed(1) + "M";
  const formattedReviews = (reviews / 1_000).toFixed(1) + "K";

  const handleAddToInstallation = (e) => {
    setInstallation(true);
    setTimeout(() => {
      e.target.innerText = "Installed";
      if (!installation) notify();
    }, 1000);

    const existingList = JSON.parse(localStorage.getItem("Installation"));
    let updatedList = [];
    if (existingList) {
      const isDuplicate = existingList.some((data) => data.id === state.id);
      if (isDuplicate)
        return Swal.fire({
          title: "App is already installed!",
          icon: "success",
          draggable: true,
        });
      updatedList = [...existingList, state];
    } else {
      updatedList.push(state);
    }
    localStorage.setItem("Installation", JSON.stringify(updatedList));
  };

  useEffect(() => {
    const saveInstalled = JSON.parse(localStorage.getItem("Installation"));
    if (!saveInstalled) return;
    const isDuplicate = saveInstalled.some((data) => data.id === state.id);
    if (isDuplicate) setInstallation(true);
  }, []);

  return (
    <div className="card card-side shadow-sm container mx-auto flex flex-col md:flex-row">
      <figure className="bg-base-100 p-5">
        <img src={image} alt={title} className="h-90 w-90" />
      </figure>
      <div className="card-body">
        <h2 className="card-title font-bold text-[32px]">{title}</h2>
        <p className="text-xl text-[#627382]">
          Developed by {""}
          <span className="text-transparent bg-clip-text bg-gradient-to-br from-indigo-500 to-purple-500 font-semibold">
            {companyName}
          </span>
        </p>
        <p className="border-b-2 border-gray-300 my-5"></p>
        <div>
          <div className="stats flex flex-col md:flex-row">
            <div className="stat">
              <div className="stat-desc">
                {/* <Download size={30} color="#00D390" /> */}
                <img src={Download} alt="Download" className="w-10" />
              </div>
              <div className="stat-title font-medium">Downloads</div>
              <div className="stat-value">{formattedDownloads}</div>
            </div>
            <div className="stat">
              <div className="">
                {/* <FontAwesomeIcon icon={faStar} size="2x" color="#FF8811" /> */}
                <img src={Ratings} alt="Ratings" className="w-10" />
              </div>
              <div className="stat-title font-medium">Average Ratings</div>
              <div className="stat-value">{ratingAvg}</div>
            </div>
            <div className="stat">
              <div className="text-indigo-500">
                {/* <FontAwesomeIcon icon={faThumbsUp} bounce size="2x" color="" /> */}
                <img src={ThumbsUp} alt="Review" className="w-10" />
              </div>
              <div className="stat-title font-medium">Total Reviews</div>
              <div className="stat-value">{formattedReviews}</div>
            </div>
          </div>
        </div>
        <div className="card-actions justify-start">
          <button
            onClick={(e) => handleAddToInstallation(e)}
            className={`btn bg-[#00D390] text-white ${
              installation
                ? "bg-gradient-to-br from-indigo-500 to-purple-500"
                : ""
            }`}
          >
            {installation ? (
              <span className="loading loading-spinner loading-xs"></span>
            ) : (
              `Install Now (${size} MB)`
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AppDetailsCard;
