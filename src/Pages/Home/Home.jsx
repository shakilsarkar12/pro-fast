import React from "react";
import CarouselSection from "../../Componets/Carousel/CarouselSection";
import HowItWorks from "../../Componets/HowItWorks/HowItWorks";
import Services from "../../Componets/Services/Services";
import ClientLogos from "../../Componets/ClientLogos/ClientLogos";
import Benefits from "../../Componets/Benefit/benefits";
import BeMerchant from "../../Componets/BeMerchant/BeMerchant";
import ReviewSection from "../../Componets/ReviewSection/ReviewSection";
import FAQSection from "../../Componets/FAQSection/FAQSection";

const Home = () => {
  return (
    <div>
      <CarouselSection />
      <HowItWorks />
      <Services />
      <ClientLogos />
      <Benefits />
      <BeMerchant />
      <ReviewSection />
      <FAQSection />
    </div>
  );
};

export default Home;
