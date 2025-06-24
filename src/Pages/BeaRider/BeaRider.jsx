import React, { useState } from "react";
import riderImg from "../../assets/agent-pending.png";
import { Handler } from "leaflet";

const BeaRider = () => {
  const [regLoading, setRegLoading] = useState(false);

  setTimeout(() => {
    setRegLoading(false)
  }, 2000);
  return (
    <div className="bg-white rounded-3xl p-16">
      {/* Header Section */}
      <div className="text-center md:text-left">
        <h1 className="text-3xl font-bold text-teal-800">Be a Rider</h1>
        <p className="text-gray-600 mt-2 w-1/2">
          Enjoy fast, reliable parcel delivery with real-time tracking and zero
          hassle. From personal packages to business shipments – we deliver on
          time, every time.
        </p>
      </div>
      <div className="divider"></div>
      <div className="flex items-end justify-between">
        {/* Form Section */}
        <div className="flex-1">
          <h2 className="text-xl font-semibold text-teal-800 mb-4">
            Tell us about yourself
          </h2>
          <form className="grid grid-cols-1 md:grid-cols-2 gap-4 space-y-4">
            {/* Your Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Your Name
              </label>
              <input
                type="text"
                placeholder="Your Name"
                className="input w-full focus:outline-none focus:border-teal-500 focus:shadow-none"
              />
            </div>

            {/* Yr age */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Yr age
              </label>
              <input
                type="number"
                placeholder="Yr age"
                className="input w-full focus:outline-none focus:border-teal-500 focus:shadow-none"
              />
            </div>

            {/* Your Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Your Email
              </label>
              <input
                type="email"
                placeholder="Your Email"
                className="input w-full focus:outline-none focus:border-teal-500 focus:shadow-none"
              />
            </div>

            {/* Your Region */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Your Region
              </label>
              <select className="select select-bordered w-full focus:outline-none focus:border-teal-500">
                <option value="">Select your region</option>
                <option value="region1">Region 1</option>
                <option value="region2">Region 2</option>
              </select>
            </div>

            {/* NID No */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                NID No
              </label>
              <input
                type="text"
                placeholder="NID No"
                className="input w-full focus:outline-none focus:border-teal-500 focus:shadow-none"
              />
            </div>

            {/* Contact */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Contact
              </label>
              <input
                type="text"
                placeholder="Contact"
                className="input w-full focus:outline-none focus:border-teal-500 focus:shadow-none"
              />
            </div>

            {/* Which wire-house you want to work? */}
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Which wire-house you want to work?
              </label>
              <select className="select select-bordered w-full focus:outline-none focus:border-teal-500">
                <option value="">Select wire-house</option>
                <option value="wh1">Wire-house 1</option>
                <option value="wh2">Wire-house 2</option>
              </select>
            </div>

            {/* Submit Button */}
            <button
              onClick={()=>setRegLoading(true)}
              type="submit"
              disabled={regLoading}
              className="col-span-2 btn bg-lime-300 text-black hover:bg-lime-400 border-none disabled:bg-gray-700"
            >
              {regLoading ? (
                <span className="loading loading-spinner text-primary"></span>
              ) : (
                "Submit"
              )}
            </button>
          </form>
        </div>

        {/* Rider Image Section */}
        <div className="p-6 flex-1 flex items-center justify-center">
          <img
            src={riderImg}
            alt="Rider with package"
            className="max-w-full h-auto"
          />
        </div>
      </div>
    </div>
  );
};

export default BeaRider;
