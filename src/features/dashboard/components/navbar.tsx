// Navbar.tsx
import { FC, useState } from "react"
import { Logo } from "../../../shared/icons"
import Sidebar from "./sidebar"

const Navbar:FC = ()=>{
  const [isOpen,setIsOpen]=useState(false)

  const onSelect = ()=>{
      console.log('object');
  }

  return (
    <nav className="relative ">
   <div className="p-0 m-0 sm:py-2 sm:px-4 md:py-4 md:px-8 max-w-[1760px] mx-auto mt-0 sm:mt-4 md:mt-10">
        <div className="flex items-center justify-center gap-16 text-gray-200 relative">
          <div className=" hidden lg:flex items-center justify-between w-[37%]">
            <a href="#" className="text-sm tracking-wider hover:text-orange-400 transition-colors">Home</a>
            <a href="#" className="text-sm tracking-wider hover:text-orange-400 transition-colors">About</a>
            <a href="#" className="text-sm tracking-wider hover:text-orange-400 transition-colors">Contact</a>
          </div>

          <div className="text-2xl flex justify-center tracking-[0.3em] font-light text-white w-[25%]">
            <Logo />
          </div>

          <div className="hidden lg:flex items-center justify-between w-[37%]">
            <a href="#" className="text-sm tracking-wider hover:text-orange-400 transition-colors">Galaxies</a>
            <a href="#" className="text-sm tracking-wider hover:text-orange-400 transition-colors">Solar System</a>
            <a href="#" className="text-sm tracking-wider hover:text-orange-400 transition-colors">Earth</a>
          </div>

          <button
            aria-label="Open menu"
            onClick={() => { setIsOpen(true); console.log('Hello') }}
            className="lg:hidden absolute left-6 top-0 inline-flex items-center justify-center  rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 z-50 pointer-events-auto"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
        <Sidebar open={isOpen} onClose={() => setIsOpen(false)} onSelect={onSelect}/>
      </div>
    </nav>
  )
}

export default Navbar
