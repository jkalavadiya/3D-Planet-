import { FC } from "react"
import { planetImages } from "../../constant"


interface IProps {
setIsHovering:(value:boolean)=>void
currentPlanet:any
isHovering:boolean
isTransitioning:boolean
activePlanet:any


}


const PlanetContainer:FC<IProps> = ({setIsHovering,currentPlanet,isHovering,isTransitioning,activePlanet})=>{
return (
<div
className="planet-container relative w-full max-w-[700px] mx-auto flex items-center justify-center py-8 sm:py-10 md:py-16"
onMouseEnter={() => setIsHovering(true)}
onMouseLeave={() => setIsHovering(false)}
onTouchStart={() => setIsHovering(true)}
onTouchEnd={() => setIsHovering(false)}
role="img"
aria-label={currentPlanet?.name}
>
<div className="orbit orbit-1 pointer-events-none"></div>
<div className="orbit orbit-2 pointer-events-none"></div>
<div className="orbit orbit-3 pointer-events-none"></div>


<div className={`planet ${currentPlanet?.colorClass || ''} ${isHovering ? 'planet-hover' : ''} ${isTransitioning ? 'planet-transition' : ''} relative flex items-center justify-center`}>
<div className={`transition-opacity duration-700 ease-in-out ${isTransitioning ? 'opacity-30' : 'opacity-100'} w-full h-full flex items-center justify-center`}>
<img
src={planetImages[activePlanet]}
alt={currentPlanet?.name}
loading="lazy"
decoding="async"
className="planet-image w-[200px] h-[200px] sm:w-[320px] sm:h-[320px] md:w-[420px] md:h-[420px] lg:w-[600px] lg:h-[600px] object-contain pointer-events-none select-none"
style={{ transform: isHovering ? 'scale(1.03)' : 'scale(1)', transition: 'transform 400ms ease' }}
/>
</div>
</div>


<div className="satellite satellite-1 pointer-events-none"></div>
<div className="satellite satellite-2 pointer-events-none"></div>
<div className="satellite satellite-3 pointer-events-none"></div>
<div className="satellite satellite-4 pointer-events-none"></div>
<div className="satellite satellite-5 pointer-events-none"></div>
<div className="satellite satellite-6 pointer-events-none"></div>
</div>
)
}


export default PlanetContainer