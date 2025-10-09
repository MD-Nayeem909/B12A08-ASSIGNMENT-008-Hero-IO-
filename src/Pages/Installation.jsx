import { Download, Star } from "lucide-react";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

const Installation = () => {
  const notify = () => toast("App Is Uninstalled!");
  const [sortOrder, setSortOrder] = useState();
  const [installed, setInstalled] = useState([]);
  useEffect(() => {
    const saveInstalled = JSON.parse(localStorage.getItem("Installation"));
    if (saveInstalled) setInstalled(saveInstalled);
  }, []);

  const sortedItem = (() => {
    if (sortOrder === "downloads-asc") {
      return [...installed].sort((a, b) => a.downloads - b.downloads);
    } else if (sortOrder === "downloads-dsc") {
      return [...installed].sort((a, b) => b.downloads - a.downloads);
    } else {
      return installed;
    }
  })();

  const handleRemoveToInstallation = (id) => {
    const existingList = JSON.parse(localStorage.getItem("Installation"));
    let updatedList = existingList.filter((data) => data.id !== id);
    setInstalled((prev) => prev.filter((data) => data.id !== id));
    localStorage.setItem("Installation", JSON.stringify(updatedList));
    notify();
  };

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
        <p className="text-2xl font-semibold text-[#001931]">
          {sortedItem.length} Apps Found
        </p>
        <fieldset className="fieldset">
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            defaultValue="Sort By Size"
            className="select border-0"
          >
            <option disabled={true}>Sort By Size</option>
            <option value="downloads-dsc">High-Low</option>
            <option value="downloads-asc">Low-High</option>
          </select>
        </fieldset>
      </div>
      {sortedItem.map((card) => (
        <div
          className="flex justify-between items-center bg-white p-4 rounded-[6px] my-4 mx-2"
          key={card.id}
        >
          <div className="flex items-center">
            <div className="w-20 ">
              <img
                src={card.image}
                alt={card.title}
                className="h-20 w-full p-1 object-cover rounded-[8px] bg-[#D9D9D9]"
              />
            </div>
            <div className="ml-4">
              <h4 className="font-medium text-lg md:mb-4">{card.title}</h4>
              <div className="flex gap-5">
                <span className="flex gap-2 text-[#00D390]">
                  <Download size={20} />
                  {card.downloads / 1_000_000}M
                </span>
                <span className="flex gap-2 text-[#FF8811]">
                  <Star size={20} />
                  {card.ratingAvg}
                </span>
                <span className="text-[#627382] hidden md:flex">
                  {card.size} MB
                </span>
              </div>
            </div>
          </div>
          <button
            onClick={() => handleRemoveToInstallation(card.id)}
            className="btn bg-[#00D390] text-white"
          >
            Uninstall
          </button>
        </div>
      ))}
    </div>
  );
};

export default Installation;
