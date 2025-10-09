import React from "react";
import { Download } from "lucide-react";
import { Star } from "lucide-react";
import { useNavigate } from "react-router";

const AppCard = ({ app }) => {
  const { image, title, ratingAvg, id, downloads } = app;
  const formattedDownloads = (downloads / 1_000_000).toFixed(1) + "M";
  const navigate = useNavigate();
  const navigatePage = (id) => {
    navigate(`/details/${id}`, { state: app });
  };
  return (
    <div
      className="card bg-base-100 w-full hover:shadow-xl mx-auto p-4 rounded-lg cursor-pointer transition duration-500 hover:scale-105 ease-in-out"
      onClick={() => navigatePage(id)}
    >
      <figure className="">
        <img
          src={image}
          alt={title}
          className="h-90 w-full object-cover  rounded-lg"
        />
      </figure>
      <div className="">
        <h2 className="card-title my-4">
          {title}
          <div className="badge badge-secondary">{ratingAvg}</div>
        </h2>
        <div className="card-actions justify-between">
          <div className="badge p-4 text-[18px] text-[#00D390] bg-[#F1F5E8]">
            <Download size={20} color="#00D390" />
            {formattedDownloads}
          </div>
          <div className="badge p-4 text-[18px] bg-[#FFF0E1] text-[#FF8811]">
            <Star size={20} color="#FF8811" />
            {ratingAvg}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppCard;
