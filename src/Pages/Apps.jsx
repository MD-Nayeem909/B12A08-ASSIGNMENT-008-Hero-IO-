import React, { useState } from "react";
import AppCard from "../Components/AppCard";
import useProducts from "../Hooks/useProducts";
import { Search } from "lucide-react";
import AppNotFound from "./ErrorPages/AppNotFound";

const Apps = () => {
  const { products, loading } = useProducts();
  const [search, setSearch] = useState("");
  const term = search.trim().toLowerCase();
  const searchedItems = term
    ? products.filter((product) =>
        product.title.toLocaleLowerCase().includes(term)
      )
    : products;

  return (
    <div className="container mx-auto my-20 text-center">
      <h2 className="text-5xl font-bold mb-4">Our All Applications</h2>
      <p className="text-[20px] text-[#627382]">
        Explore All Apps on the Market developed by us. We code for Millions
      </p>
      <div className="flex flex-col md:flex-row items-center justify-between mt-10">
        <p className="text-2xl font-semibold text-[#001931] my-4">
          <span>({searchedItems.length}) Apps Found</span>
        </p>
        <label className=" border-0">
          <Search size={20} className="absolute ml-3 mt-2 opacity-30" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type="search"
            placeholder="Search Apps"
            className="rounded-lg border border-gray-200 px-9 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200"
          />
        </label>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-96">
          <span className="loading loading-infinity w-64 opacity-70 bg-gradient-to-br from-indigo-500 to-purple-500"></span>
        </div>
      ) : searchedItems.length === 0 ? <AppNotFound></AppNotFound> : (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8 mx-auto">
          {searchedItems.map((app) => (
            <AppCard key={app.id} app={app}></AppCard>
          ))}
        </div>
      )}
    </div>
  );
};

export default Apps;
