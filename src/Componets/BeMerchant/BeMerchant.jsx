import React from "react";
import location from "../../assets/location-merchant.png";

const BeMerchant = () => {
  return (
    <div className="bg-[url('assets/be-a-merchant-bg.png')] bg-no-repeat bg-[#03373D] p-4 sm:p-6 md:p-8 lg:p-12 xl:p-16 2xl:p-20 text-white rounded-3xl lg:rounded-4xl shadow-lg flex flex-col-reverse sm:flex-row items-center justify-between gap-4 sm:gap-0">
      <div className="space-y-4 sm:w-3/5">
        <h2 className="text-lg md:text-2xl xl:text-4xl font-bold">
          Merchant and Customer Satisfaction is Our First Priority
        </h2>
        <p className="text-sm">
          We offer the lowest delivery charge with the highest value along with
          100% safety of your product. Pathao courier delivers your parcels in
          every corner of Bangladesh right on time.
        </p>
        <div className="flex flex-wrap gap-4 mt-4">
          <button className="btn w-full sm:w-fit btn-sm md:btn-md btn-primary hover:border-primary hover:bg-transparent hover:border rounded-full text-secondary hover:text-primary">
            Become a Merchant
          </button>
          <button className="btn w-full sm:w-fit btn-sm md:btn-md btn-primary btn-outline rounded-full hover:text-white">
            Earn with Profast Courier
          </button>
        </div>
      </div>
      <div className="sm:w-2/5">
        <img className="max-w-80 w-full" src={location} alt="" />
      </div>
    </div>
  );
};

export default BeMerchant;
