import { planets } from "../../constant";

function Sidebar({ open, onClose, onSelect }: { open: boolean; onClose: () => void; onSelect: (key: string) => void }) {
return (
<div
  className={`fixed inset-0 z-[9999] transform transition-all ${
    open ? 'pointer-events-auto' : 'pointer-events-none'
  }`}
  aria-hidden={!open}
>

{/* Overlay */}
<div
onClick={onClose}
className={`absolute inset-0 bg-black/60 transition-opacity ${open ? 'opacity-100' : 'opacity-0'}`}
/>


{/* Sidebar panel */}
<aside   className={`absolute left-0 top-0 bottom-0 w-72 bg-[#071028] p-6 pt-14
  transform transition-transform duration-300 ease-in-out
  ${open ? 'translate-x-0' : '-translate-x-full'}`}>
<button onClick={onClose} aria-label="Close menu" className="absolute right-3 top-3 p-2">
<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
<path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
</svg>
</button>


<nav className="flex flex-col gap-4">
<a className="text-sm tracking-wide hover:text-orange-400" href="#">Home</a>
<a className="text-sm tracking-wide hover:text-orange-400" href="#">About</a>
<a className="text-sm tracking-wide hover:text-orange-400" href="#">Contact</a>
<a className="text-sm tracking-wide hover:text-orange-400" href="#">Galaxies</a>
<a className="text-sm tracking-wide hover:text-orange-400" href="#">Solar System</a>
<a className="text-sm tracking-wide hover:text-orange-400" href="#">Earth</a>


<div className="mt-6">
<div className="text-xs text-gray-400 mb-2">Select Planet</div>
<div className="grid grid-cols-2 gap-3">
{Object.keys(planets).map((key) => (
<button
key={key}
onClick={() => { onSelect(key); onClose() }}
className="text-left text-sm p-2 rounded hover:bg-white/5"
>
{planets[key].name}
</button>
))}
</div>
</div>
</nav>
</aside>
</div>
)
}


export default Sidebar