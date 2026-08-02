import React, { useState } from 'react'

const MobileMenu = () => {
    const [isOpen, setIsOpen] = useState(false);
    
  return (
      <button
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          className="group relative flex h-4 w-7 flex-col justify-between md:hidden"
      >
          <span
              className={`block h-px w-full origin-center bg-text transition-all duration-300 ${
                  isOpen ? "translate-y-1.75 rotate-45" : ""
              }`}
          />
          <span
              className={`block h-px w-full bg-text transition-opacity duration-300 ${
                  isOpen ? "opacity-0" : ""
              }`}
          />
          <span
              className={`block h-px origin-center bg-text transition-all duration-300 ${
                  isOpen
                      ? "-translate-y-1.75 -rotate-45 w-full"
                      : "w-3/5 group-hover:w-full"
              }`}
          />
      </button>
  )
}

export default MobileMenu