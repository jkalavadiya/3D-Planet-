

import { FC } from "react";
import { planets } from "../../constant";

interface IProps {
  handlePlanetClick: (value: any) => void;
  sidePlanets: any;
}



const SidePlanet: FC<IProps> = ({ handlePlanetClick, sidePlanets }) => {
  return (
    <>
      <div>
        {/* left side (center) */}
        {sidePlanets[0] && (
          <button
            aria-label={`Open ${planets[sidePlanets[0]].name}`}
            onClick={() => handlePlanetClick(sidePlanets[0])}
            className={`hidden lg:block absolute left-[-380px] sm:left-[-220px] md:left-[-380px] top-1/2 transform -translate-y-1/2 cursor-pointer focus:outline-none`}
          >
            <div className={`side-planet ${planets[sidePlanets[0]].colorClass}-side`}>
              <div className={`side-planet-glow ${planets[sidePlanets[0]].colorClass}-glow`} />
            </div>
            <div className="text-sm tracking-[0.3em] mt-4 text-center">{planets[sidePlanets[0]].name}</div>
          </button>
        )}

        {/* right side (center) */}
        {sidePlanets[1] && (
          <button
            aria-label={`Open ${planets[sidePlanets[1]].name}`}
            onClick={() => handlePlanetClick(sidePlanets[1])}
            className={`hidden lg:block absolute right-[-380px] sm:right-[-220px] md:right-[-380px] top-1/2 transform -translate-y-1/2 cursor-pointer focus:outline-none`}
          >
            <div className={`side-planet ${planets[sidePlanets[1]].colorClass}-side`}>
              <div className={`side-planet-glow ${planets[sidePlanets[1]].colorClass}-glow`} />
            </div>
            <div className="text-sm tracking-[0.3em] mt-4 text-center">{planets[sidePlanets[1]].name}</div>
          </button>
        )}

        {/* bottom-left-ish planet for large screens */}
        {sidePlanets[2] && (
          <button
            aria-label={`Open ${planets[sidePlanets[2]].name}`}
            onClick={() => handlePlanetClick(sidePlanets[2])}
            className={`hidden lg:block absolute left-[-120px] sm:left-[-90px] md:left-[-120px] top-[80%] transform -translate-y-1/2 cursor-pointer focus:outline-none`}
          >
            <div className={`side-planet ${planets[sidePlanets[2]].colorClass}-side`}>
              <div className={`side-planet-glow ${planets[sidePlanets[2]].colorClass}-glow`} />
            </div>
            <div className="text-sm tracking-[0.3em] mt-4 text-center">{planets[sidePlanets[2]].name}</div>
          </button>
        )}
      </div>

      {/* Mobile: show a small bottom scroller with buttons so planets are reachable on small touchscreens */}
      <div className="lg:hidden fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-[520px] sm:max-w-[800px] px-4">
        <div className="bg-transparent backdrop-blur-sm rounded-2xl p-2 flex gap-4 overflow-x-auto items-center justify-center">
          {sidePlanets && sidePlanets.length > 0 && (
            sidePlanets.map((p: any, idx: number) => (
             <div>
                 <button
                key={p}
                onClick={() => handlePlanetClick(p)}
                aria-label={`Open ${planets[p].name}`}
                className="flex-shrink-0 w-[90px] h-[100px] sm:w-[200x] sm:h-[200x] rounded-full flex items-center justify-center cursor-pointer focus:outline-none"
              >
                <div className={`side-planet !w-12 !h-12 sm:!w-16 sm:!h-16 ${planets[p].colorClass}-side`}> 
                  <div className={`side-planet-glow ${planets[p].colorClass}-glow`} />
                </div>
              </button>
           <span className="text-xs sm:text-sm tracking-[0.3em] mt-4 text-center">
  {planets[p].name}
</span>
                </div>
            ))
          ) }
        </div>
      </div>
    </>
  );
};

export default SidePlanet;
