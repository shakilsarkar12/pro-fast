import React from "react";

import amazon from "../../assets/brands/amazon.png";
import casio from "../../assets/brands/casio.png";
import moonstar from "../../assets/brands/moonstar.png";
import randstad from "../../assets/brands/randstad.png";
import start from "../../assets/brands/start.png";
import startPeople from "../../assets/brands/start-people.png";
import Marquee from "react-fast-marquee";

const clients = [amazon, casio, moonstar, randstad, start, startPeople];

const ClientLogos = () => {
  return (
    <div className="text-center py-4 max-w-7xl mx-auto">
      <p className="text-2xl font-semibold text-secondary mb-8">
        We've helped thousands of sales teams
      </p>
      <Marquee autoFill={true} pauseOnHover={true} speed={50}>
        {clients.map((client, index) => (
          <div key={index}>
            <img
              src={client}
              alt={`Cliant Logo ${index + 1}`}
              className="h-6 object-contain mx-8"
            />
          </div>
        ))}
      </Marquee>
    </div>
  );
};

export default ClientLogos;
