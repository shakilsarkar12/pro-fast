import React from "react";

const ServicesCard = ({ service }) => {
    const { icon: Icon, title, description } = service;
  return (
    <div
      data-aos="zoom-in-up"
      data-aos-easing="ease-out-cubic"
      data-aos-duration="1000"
      className="bg-base-100 shadow-xl rounded-2xl hover:bg-[#CAEB66]
      transition-all duration-300">
      <div className="card-body items-center text-center">
        <div className="w-16 h-16 flex items-center justify-center rounded-full  bg-gradient-to-t from-[#EEEDFC0] to-[#EEEDFC]">
          <Icon className="text-teal-800 text-2xl" />
        </div>
        <h2 className="card-title text-lg font-bold text-teal-800">{title}</h2>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
    </div>
  );
};

export default ServicesCard;
