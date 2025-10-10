import React from "react";
import AppCard from "./AppCard";
import { NavLink } from "react-router";
import useProducts from "../Hooks/useProducts";

const TrendingApps = () => {
  const { products, loading } = useProducts();
  const appData = products.slice(0, 8);
  return (
    <div className="container mx-auto my-20 text-center">
      <h2 className="text-5xl font-bold mb-4">Trending Apps</h2>
      <p className="text-[20px] text-[#627382]">
        Explore All Trending Apps on the Market developed by us
      </p>
      {
        loading ? (
          <div className="flex justify-center items-center h-96">
            <span className="loading loading-infinity w-64 opacity-70 bg-gradient-to-br from-indigo-500 to-purple-500"></span>
          </div>
        ) :
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 my-10">
          {/* Trending apps will be displayed here */}
          {appData.map((app) => (
            <AppCard key={app.id} app={app}></AppCard>
          ))}
        </div>
      }
      <NavLink
        to="/apps"
        className="btn bg-gradient-to-br from-indigo-500 to-purple-500 text-white px-10 rounded-lg hover:bg-gradient-to-br hover:from-indigo-600 hover:to-purple-600"
      >
        Show All
      </NavLink>
    </div>
  );
};

export default TrendingApps;
