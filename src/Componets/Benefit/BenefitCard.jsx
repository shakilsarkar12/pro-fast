import React from "react";

const BenefitCard = ({ title, description, image }) => {
  return (
    <div
      data-aos="zoom-in-up"
      data-aos-easing="ease-out-cubic"
      data-aos-duration="500"
      className="card w-full rounded-xl bg-base-100 shadow-md hover:shadow-lg
      transition-all"
    >
      <div className="card-body flex flex-col sm:flex-row items-center gap-4">
        <img src={image} alt={title} className="w-40 h-40 object-contain" />
        <div className="divider divider-horizontal hidden sm:flex my-0" />
        <div>
          <h3 className="card-title text-base-content text-lg mb-2">{title}</h3>
          <p className="text-sm text-base-content/70">{description}</p>
        </div>
      </div>
    </div>
  );
};

export default BenefitCard;
