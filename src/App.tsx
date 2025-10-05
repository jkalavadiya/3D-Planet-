import { useState, useEffect } from 'react';
import leftGlow from './assets/images/Star Animate.png';
import { leftRectImages, planets, rightRectImages } from './features/constant';
import Navbar from './features/dashboard/components/navbar';
import PlanetDetails from './features/dashboard/components/planetDetails';
import SidePlanet from './features/dashboard/components/sidePlanet';
import PlanetContainer from './features/dashboard/components/planetContainer';

function App() {
  const [isHovering, setIsHovering] = useState(false);
  const [activePlanet, setActivePlanet] = useState<string>('etheron');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [mounted, setMounted] = useState(false);


  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 40);
    return () => clearTimeout(t);
  }, []);

  const handlePlanetClick = (planetKey: string) => {
    if (planetKey === activePlanet || isTransitioning) return;

    setIsTransitioning(true);
    // fade / transition timing
    setTimeout(() => {
      setActivePlanet(planetKey);
      setTimeout(() => setIsTransitioning(false), 100);
    }, 300);
  };



  const currentPlanet = planets[activePlanet];
  const sidePlanets = Object.keys(planets).filter(key => key !== activePlanet);

  return (
    <div className="relative min-h-screen bg-[linear-gradient(120.56deg,#1D2948_-2.28%,#141D33_21.31%,#0F1628_33.91%,#050A16_92.75%)] text-white overflow-hidden">
      {/* Left glow */}
      <img
        src={leftGlow}
        alt="left glow"
        className="absolute left-0 top-1/2 -translate-y-1/2 w-[600px] opacity-80 pointer-events-none select-none z-10"
        style={{
          transform: mounted
            ? 'translateX(0) translateY(-50%)'
            : 'translateX(-260px) translateY(-50%)',
          transition: 'transform 800ms cubic-bezier(.2,.8,.2,1), opacity 800ms',
          opacity: mounted ? 0.95 : 0
        }}
      />

      {/* Left rectangle */}
       <img
        src={leftRectImages[activePlanet]}
        alt={`${currentPlanet.name} left decor`}
        className="absolute left-0 top-0 w-[400px] pointer-events-none select-none z-20"
        style={{
          transform: mounted ? 'translateY(0)' : 'translateY(-60px)',
          opacity: mounted ? 1 : 0,
          transition: 'transform 450ms ease-out, opacity 450ms',
          // small fade on planet change:
          transitionProperty: 'transform, opacity, filter',
          filter: isTransitioning ? 'blur(2px) brightness(0.85)' : 'none'
        }}
      />

      {/* Right rectangle — also switches with active planet */}
      <img
        src={rightRectImages[activePlanet]}
        alt={`${currentPlanet.name} right decor`}
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[420px] pointer-events-none select-none z-10"
        style={{
          transform: mounted ? 'translateX(0) translateY(-50%)' : 'translateX(260px) translateY(-50%)',
          transition: 'transform 500ms cubic-bezier(.2,.8,.2,1), opacity 500ms',
          opacity: mounted ? 1 : 0,
          filter: isTransitioning ? 'blur(2px) brightness(0.85)' : 'none'
        }}
      />
       <Navbar  />

       <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
    <div className="relative flex flex-col items-center text-center pointer-events-auto">
      <PlanetDetails currentPlanet={currentPlanet}/>
      <PlanetContainer setIsHovering={setIsHovering} currentPlanet={currentPlanet} isHovering={isHovering} activePlanet={activePlanet} isTransitioning={isTransitioning }/>  
     <SidePlanet handlePlanetClick={handlePlanetClick} sidePlanets={sidePlanets}/>
    </div>
   </div>
      
    </div>
  );
}

export default App;

