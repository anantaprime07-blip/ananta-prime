'use client';

import { Menu, X } from "lucide-react";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const ACCENT_COLOR = "#C99A2E";

  const navigationItems = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
  ];

  const mobileNavItems = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`
        fixed top-0 z-50 
        bg-[#0B0E3C] 
        transition-all duration-300 
        shadow-xl 
        left-1/2 -translate-x-1/2 
        ${scrolled
          ? "w-[95%] rounded-full mt-2"
          : "w-full rounded-none mt-0"
        }
      `}
    >
      <div className={`flex items-center justify-between px-4 sm:px-6 md:px-10 lg:px-20 transition-all duration-300 ${scrolled ? 'h-16 sm:h-20' : 'h-20 sm:h-24'}`}>

        {/* Logo - Left Side */}
        {/* MODIFIED: Reduced the height classes here */}
        <div className={`flex items-center justify-center transition-all duration-300 flex-shrink-0 ${scrolled ? 'h-10 sm:h-12' : 'h-12 sm:h-16'}`}>
          <Link href="/">
            <Image
              src="/images/logo2.png"
              alt="Logo"
              width={80} // MODIFIED: Reduced base width
              height={32} // MODIFIED: Reduced base height
              className={`
                object-contain transition-all duration-300
                ${scrolled
                  ? 'w-10 sm:w-12 md:w-20 lg:w-24' // MODIFIED: Reduced scrolled width
                  : 'w-16 sm:w-20 md:w-24 lg:w-24' // MODIFIED: Reduced default width
                }
              `}
              priority
            />
          </Link>
        </div>

        {/* Company Name - Center */}
        <div className="flex-1 flex justify-center items-center px-2 sm:px-4 min-w-0">
          <Link href="/" className="w-full flex justify-center">
            <div
              className={`
                font-oswald font-bold text-center transition-all duration-300 whitespace-nowrap 
                tracking-wide sm:tracking-wider
                ${scrolled
                  ? "text-sm sm:text-lg md:text-xl lg:text-2xl"
                  : "text-base sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl"
                }
              `}
              style={{ color: ACCENT_COLOR }}
            >
              <span className="hidden sm:inline">ANANTA PRIME TEXTILE LLP</span>
              <span className="inline sm:hidden">ANANTA TEXTILE</span>
            </div>
          </Link>
        </div>

        {/* Right Side - Navigation & Menu */}
        <div className="flex justify-end items-center flex-shrink-0">

          {/* Desktop Navigation */}
          <ul className="hidden md:flex space-x-3 lg:space-x-6 font-bold">
            {navigationItems.map((item) => (
              <li
                key={item.name}
                className="relative group cursor-pointer"
              >
                <Link href={item.href}>
                  <span
                    className="font-sans text-sm lg:text-base tracking-wider whitespace-nowrap inline-block transition-colors duration-200"
                    style={{ color: ACCENT_COLOR }}
                  >
                    {item.name}
                  </span>
                  <span
                    className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-300 ease-in-out"
                    style={{ backgroundColor: ACCENT_COLOR }}
                  />
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden z-50 p-2 flex items-center justify-center"
            style={{ color: ACCENT_COLOR }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6 sm:h-7 sm:w-7" /> : <Menu className="h-6 w-6 sm:h-7 sm:w-7" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`md:hidden transition-all duration-400 ease-in-out absolute w-full top-full ${
          mobileMenuOpen
            ? "max-h-96 opacity-100 visible"
            : "max-h-0 opacity-0 invisible"
        } bg-[#0B0E3C] text-right px-4 sm:px-6 overflow-hidden ${scrolled ? 'rounded-b-3xl' : ''}`}
      >
        <ul className="py-3 sm:py-4 space-y-2 sm:space-y-3">
          {mobileNavItems.map((item) => (
            <li
              key={item.name}
              className="relative group cursor-pointer"
            >
              <Link
                href={item.href}
                className="font-sans block py-2 sm:py-3 text-base sm:text-lg relative"
                style={{ color: ACCENT_COLOR }}
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="relative transition-all duration-200">
                  {item.name}
                </span>
                <span
                  className="absolute bottom-0 right-0 h-0.5 w-0 group-hover:w-full transition-all duration-300 ease-in-out"
                  style={{ backgroundColor: ACCENT_COLOR, transformOrigin: 'right' }}
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}