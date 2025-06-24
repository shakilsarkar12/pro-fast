import React from "react";
import carousel1 from "../../assets/banner/banner1.png";
import carousel2 from "../../assets/banner/banner2.png";
import carousel3 from "../../assets/banner/banner3.png";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from "react-responsive-carousel";

const CarouselSection = () => {
  return (
    <div className="rounded-lg sm:rounded-xl md:rounded-2xl lg:rounded-3xl xl:rounded-4xl max-h-[665px] overflow-hidden">
      <Carousel
        autoPlay={true}
        infiniteLoop={true}
        showThumbs={false}
        showStatus={false}
      >
        <div>
          <img src={carousel1} />
        </div>
        <div>
          <img src={carousel2} />
        </div>
        <div>
          <img src={carousel3} />
        </div>
      </Carousel>
    </div>
  );
};

export default CarouselSection;
