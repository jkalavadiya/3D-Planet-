import React, { FC } from "react";

interface IProps {
  currentPlanet: any;
}

const PlanetDetails: FC<IProps> = ({ currentPlanet }) => {
  const name = currentPlanet?.name ?? "—";
  const galaxy = currentPlanet?.galaxy ?? "—";
  const diameter = currentPlanet?.diameter ?? "—";
  const dayLength = currentPlanet?.dayLength ?? "—";
  const temperature = currentPlanet?.temperature ?? "—";
  const climate = currentPlanet?.climate ?? "—";

  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-6">
  <div className="mt-0 sm:mt-0 md:mt-[180px] [@media(max-width:1020px)]:mt-0">
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-light tracking-widest mb-8 sm:mb-12 text-center md:text-center">
          {name}
        </h1>

        <div className="flex flex-wrap justify-center md:justify-center gap-6 md:gap-12 text-sm sm:text-base">
          <div className="flex flex-col items-center md:items-center min-w-[120px]">
            <div className="text-gray-400 tracking-wider mb-2 text-xs sm:text-sm">GALAXY</div>
            <div className="font-light text-center">{galaxy}</div>
          </div>

          <div className="flex flex-col items-center md:items-center min-w-[120px]">
            <div className="text-gray-400 tracking-wider mb-2 text-xs sm:text-sm">DIAMETER</div>
            <div className="font-light text-center">{diameter}</div>
          </div>

          <div className="flex flex-col items-center md:items-center min-w-[120px]">
            <div className="text-gray-400 tracking-wider mb-2 text-xs sm:text-sm">DAY LENGTH</div>
            <div className="font-light text-center">{dayLength}</div>
          </div>

          <div className="flex flex-col items-center md:items-center min-w-[120px]">
            <div className="text-gray-400 tracking-wider mb-2 text-xs sm:text-sm">AVG TEMPERATURE</div>
            <div className="font-light text-center">{temperature}</div>
          </div>

          <div className="flex flex-col items-center md:items-center min-w-[120px]">
            <div className="text-gray-400 tracking-wider mb-2 text-xs sm:text-sm">CLIMATE</div>
            <div className="font-light text-center">{climate}</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlanetDetails;
