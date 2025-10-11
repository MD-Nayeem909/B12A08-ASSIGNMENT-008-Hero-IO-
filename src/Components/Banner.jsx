import React from "react";
import BannerImage from "../assets/hero.png";
import useProducts from "../Hooks/useProducts";
import { Link } from "react-router";
import GoogleApp from "../assets/Google-app.png";
import AppleApp from "../assets/Apple-app-icon.png";

const Banner = () => {
  const { products } = useProducts();
  const totalDownloads = products.reduce(
    (total, product) => total + (product.downloads || 0),
    0
  );
  const totalReviews = products.reduce(
    (total, product) => total + (product.reviews || 0),
    0
  );
  const activeApps = products.length;

  const formattedDownloads = (totalDownloads / 1_000_000).toFixed(1) + "M";
  const formattedReviews = (totalReviews / 1_000).toFixed(1) + "K";

  return (
    <div className="flex flex-col items-center md:mt-20 md:mb-20 mx-auto">
      <div className="flex flex-col items-center gap-4 my-6 text-center">
        <h1 className="text-5xl font-bold text-[#001931]">
          We Build <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-br from-indigo-500 to-purple-500 font-black rounded-lg hover:bg-gradient-to-br hover:from-indigo-600 hover:to-purple-600">
            {" "}
            Productive
          </span>{" "}
          Apps
        </h1>
        <p className="text-center text-lg  max-w-4xl text-[#627382]">
          Hero.io is a powerful and easy-to-use platform for building web
          applications. With Hero.io, you can create stunning, responsive, and
          high-performance apps in no time.
        </p>
      </div>
      <div className=" flex justify-center gap-4">
        <Link to={"https://play.google.com/store/apps?hl=en"} className="btn bg-gradient-to-br from-indigo-500 to-purple-500 text-white hover:bg-gradient-to-br hover:from-indigo-600 hover:to-purple-600">
          <img src={GoogleApp} alt="" className="w-6 mr-1"/>
          Google Play
        </Link>
        <Link to={"https://www.apple.com/app-store/"} className="btn btn-outline"
        ><img src={AppleApp} alt="" className="w-6 mr-1"/>App Store</Link>
      </div>
      <div className="mt-6 flex justify-center w-full">
        <img src={BannerImage} alt="" className="w-3xl" />
      </div>
      <div className="bg-gradient-to-br from-indigo-500 to-purple-500 w-full text-white text-center">
        <div className="max-w-4xl mx-auto py-20">
          <h2 className="font-bold text-4xl">
            Trusted by Millions, Built for You
          </h2>
          <div className="stats shadow flex flex-col md:flex-row justify-center mt-4">
            <div className="stat place-items-center text-white">
              <div className="stat-title text-white">Total Downloads</div>
              <div className="stat-value">{formattedDownloads}</div>
              <div className="stat-desc text-white">
                21% more than last month
              </div>
            </div>

            <div className="stat place-items-center">
              <div className="stat-title text-white">Total Reviews</div>
              <div className="stat-value text-white">{formattedReviews}</div>
              <div className="stat-desc text-white">
                ↗︎ 46% more than last month
              </div>
            </div>

            <div className="stat place-items-center">
              <div className="stat-title text-white">Active Apps</div>
              <div className="stat-value">{activeApps}+</div>
              <div className="stat-desc text-white">↘︎ 31 more will Launch</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
