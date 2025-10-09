import React, { useState } from "react";
import AppCard from "../Components/AppCard";
import useProducts from "../Hooks/useProducts";

const Apps = () => {
  const { products } = useProducts();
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
        <label className="input border-0">
          <svg
            className="h-[1.5em] opacity-50"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type="search"
            placeholder="Search Apps"
            className="placeholder:text-gray-500 placeholder:italic"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 my-10">
        {searchedItems.map((app) => (
          <AppCard key={app.id} app={app}></AppCard>
        ))}
      </div>
    </div>
  );
};

export default Apps;
