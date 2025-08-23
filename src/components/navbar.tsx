"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { SolutionsDropdown } from "@/components/solutions-dropdown";
import { ResourcesDropdown } from "@/components/Resources-dropdown";
import { AboutDropdown } from "@/components/About-dropdown";
import { Menu, X, ChevronDown, ChevronUp } from 'lucide-react';

export function Navbar() {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isSolutionsOpen, setIsSolutionsOpen] = useState(false);
  const [isResourcesOpen, setIsResourcesOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isHoveringCall, setIsHoveringCall] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-sm z-50"
    >
      <nav className="container mx-auto px-4 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-xl font-mono font-semibold">
          &lt;/&gt; Carolinas Dev
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center space-x-8 mt-6">
          {/* Solutions Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setIsSolutionsOpen(true)}
            onMouseLeave={() => setIsSolutionsOpen(false)}
          >
            <button
              className="text-gray-700 hover:text-gray-900 transition-colors"
              aria-haspopup="true"
              aria-expanded={isSolutionsOpen}
            >
              Solutions
            </button>
          </div>

          {/* Resources Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setIsResourcesOpen(true)}
            onMouseLeave={() => setIsResourcesOpen(false)}
          >
            <button
              className="text-gray-700 hover:text-gray-900 transition-colors"
              aria-haspopup="true"
              aria-expanded={isResourcesOpen}
            >
              Resources
            </button>
            <ResourcesDropdown isOpen={isResourcesOpen} />
          </div>

          {/* About Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setIsAboutOpen(true)}
            onMouseLeave={() => setIsAboutOpen(false)}
          >
            <button
              className="text-gray-700 hover:text-gray-900 transition-colors"
              aria-haspopup="true"
              aria-expanded={isAboutOpen}
            >
              About
            </button>
            <AboutDropdown isOpen={isAboutOpen} />
          </div>
        </div>

        {/* Buttons Section */}
        <div className="hidden lg:flex items-center space-x-4">
          {/* Call Button */}
          <button
      onMouseEnter={() => setIsHoveringCall(true)}
      onMouseLeave={() => setIsHoveringCall(false)}
      className={`relative flex items-center px-6 py-3 border-2 border-[#18164C] rounded-full font-medium transition-all duration-300 ${
        isHoveringCall 
          ? "bg-[#18164C] text-[#191970]" 
          : "bg-[#fefdf8] text-[#191970]"
      }`}
    >
      <span
        className={`inline-flex items-center justify-center w-8 h-8 rounded-full transition-all duration-300 ${
          isHoveringCall
            ? "bg-[#191970] text-[#fefdf8]"
            : "bg-[#191970] text-[#fefdf8]"
        }`}
      >
        →
      </span>
      <a
                  href="tel:+1234567890"
                  className="flex items-center justify-center"
                >
      <span className="ml-2 transition-colors duration-300">
        {isHoveringCall ? "846 949 4145" : "Give Us a Call"}
      </span></a>
    </button>
  


          {/* Get Started Button */}
          <Link href="/Get-Started">
            <button className="flex items-center px-6 py-3 bg-[#ffd7d7] text-[#191970] font-medium rounded-full transition-all duration-300 hover:bg-[#191970] hover:text-[#ffd7d7]">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#191970] text-[#fefdf8] transition-all duration-300 hover:bg-[#ffd7d7] hover:text-[#191970]">
                →
              </span>
              <span className="ml-2">Get Started</span>
            </button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-gray-700 hover:text-gray-900 transition-colors"
          onClick={toggleMobileMenu}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Full-width Solutions Dropdown for Desktop */}
      <div
        className="hidden lg:block"
        onMouseEnter={() => setIsSolutionsOpen(true)}
        onMouseLeave={() => setIsSolutionsOpen(false)}
      >
        <SolutionsDropdown isOpen={isSolutionsOpen} />
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-white shadow-lg absolute top-20 left-0 right-0 z-50"
          >
            <div className="container mx-auto px-4 py-4 space-y-4">
              <div>
                <button
                  className="w-full text-left text-gray-700 hover:text-gray-900 transition-colors py-2 flex justify-between items-center"
                  onClick={() => setIsSolutionsOpen(!isSolutionsOpen)}
                >
                  <span>Solutions</span>
                  {isSolutionsOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
                <AnimatePresence>
                  {isSolutionsOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <SolutionsDropdown isOpen={true} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                className="w-full text-left text-gray-700 hover:text-gray-900 transition-colors py-2 flex justify-between items-center"
                onClick={() => setIsResourcesOpen(!isResourcesOpen)}
              >
                <span>Resources</span>
                {isResourcesOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </button>
              <AnimatePresence>
                {isResourcesOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ResourcesDropdown isOpen={true} />
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                className="w-full text-left text-gray-700 hover:text-gray-900 transition-colors py-2 flex justify-between items-center"
                onClick={() => setIsAboutOpen(!isAboutOpen)}
              >
                <span>About</span>
                {isAboutOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </button>
              <AnimatePresence>
                {isAboutOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <AboutDropdown isOpen={true} />
                  </motion.div>
                )}
              </AnimatePresence>

              <Link href="/Get-Started" className="block">
                <button className="w-full flex items-center justify-center px-6 py-3 bg-[#ffd7d7] text-[#191970] font-medium rounded-full transition-all duration-300 hover:bg-[#191970] hover:text-[#ffd7d7]">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#191970] text-[#fefdf8] transition-all duration-300 hover:bg-[#ffd7d7] hover:text-[#191970]">
                    →
                  </span>
                  <span className="ml-2">Get Started</span>
                </button>
              </Link>

              <a
                  href="tel:+1234567890"
                  className="flex items-center justify-center"
                >
              <button >
                <span >
                  →
                </span>
                <span className="ml-2">Give Us a Call</span>
              </button></a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

