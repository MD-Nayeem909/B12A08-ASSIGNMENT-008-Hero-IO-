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
      className="card bg-base-100 shadow-lg hover:shadow-2xl mx-auto p-4 rounded-lg cursor-pointer transform transition-all duration-300 hover:-translate-y-3 ease-in-out"
      onClick={() => navigatePage(id)}
    >
      <figure className="w-full">
        <img
          src={image}
          alt={title}
          className="w-80 aspect-[1/1] object-cover rounded-lg"
        />
      </figure>
      <div className="">
        <h2 className="card-title my-4">
          {title}
          <div className="badge badge-secondary">{ratingAvg}</div>
        </h2>
        <div className="card-actions flex justify-between">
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
