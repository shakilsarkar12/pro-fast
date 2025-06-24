import React from 'react';
import Slider from './Slider';
import reviewImg from "../../assets/customer-top.png"

const ReviewSection = () => {
    return (
      <div className="mt-24">
        <div className="text-center space-y-6">
          <img
            data-aos="fade-up"
            className="w-fit mx-auto"
            src={reviewImg}
            alt=""
          />
          <h1
            data-aos="fade-up"
            className="text-secondary text-3xl font-semibold"
          >
            What our customers are sayings
          </h1>
          <p data-aos="fade-up" className="text-lg w-6/12 mx-auto mb-12">
            Enhance posture, mobility, and well-being effortlessly with Posture
            Pro. Achieve proper alignment, reduce pain, and strengthen your body
            with ease!
          </p>
        </div>
        <Slider />
      </div>
    );
};

export default ReviewSection;