import React from "react";
import AppDetailsCard from "../Components/AppDetailsCard";
import ChartBar from "../Components/ChartBar";
import { useLocation } from "react-router";

const AppDetails = () => {
  const { state } = useLocation();
  console.log(state);
  
  const { description } = state;

  return (
    <div className="my-10 container mx-auto">
      <AppDetailsCard></AppDetailsCard>
      <ChartBar state={state}></ChartBar>
      <div>
        <h4 className="text-xl font-bold mb-4">Description</h4>
        <p className="text-[#627382] text-xl">{description}</p>
      </div>
    </div>
  );
};

export default AppDetails;
