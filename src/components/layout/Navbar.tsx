"use client";

// =============================================================================
// NAVBAR COMPONENT - Associazione Battiti
// Sticky navigation bar trasparente con blur effect e mega menu
// =============================================================================

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Heart, ChevronDown } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function Navbar() {
  // --- STATE ---
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [activeSubDropdown, setActiveSubDropdown] = useState<string | null>(null);

  // --- SCROLL DETECTION ---
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // --- CHIUDI MOBILE MENU QUANDO SI CAMBIA PAGINA ---
  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  return (
    <>
      {/* --- NAVBAR PRINCIPALE --- */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          isScrolled
            ? "bg-white/80 backdrop-blur-xl shadow-lg shadow-black/5 border-b border-gray-100"
            : "bg-transparent"
        )}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between h-20">
            {/* --- LOGO --- */}
            <Link
              href="/"
              className="flex items-center gap-2 group"
              onClick={() => setIsMobileOpen(false)}
            >
              <Heart
                className={cn(
                  "w-8 h-8 transition-colors duration-300 group-hover:text-battiti-500",
                  isScrolled ? "text-battiti-600" : "text-white"
                )}
                fill="currentColor"
              />
              <span
                className={cn(
                  "font-display font-bold text-xl tracking-tight transition-colors duration-300",
                  isScrolled ? "text-gray-900" : "text-white"
                )}
              >
                {SITE_CONFIG.name}
              </span>
            </Link>

            {/* --- NAV ITEMS DESKTOP --- */}
            <div className="hidden lg:flex items-center gap-1">
              {NAV_ITEMS.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setActiveDropdown(item.label)}
                  onMouseLeave={() => {
                    setActiveDropdown(null);
                    setActiveSubDropdown(null);
                  }}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-1 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300",
                      isScrolled
                        ? "text-gray-700 hover:text-battiti-600 hover:bg-battiti-50"
                        : "text-white/90 hover:text-white hover:bg-white/10"
                    )}
                  >
                    {item.label}
                    {item.children && (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </Link>

                  {/* --- DROPDOWN MENU --- */}
                  <AnimatePresence>
                    {item.children && activeDropdown === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 mt-2 w-64 bg-white/95 backdrop-blur-xl rounded-2xl shadow-xl shadow-black/10 border border-gray-100 overflow-hidden"
                      >
                        <div className="p-2">
                          {item.children.map((child) => (
                            <div
                              key={child.label}
                              className="relative"
                              onMouseEnter={() =>
                                setActiveSubDropdown(child.label)
                              }
                              onMouseLeave={() =>
                                setActiveSubDropdown(null)
                              }
                            >
                              <Link
                                href={child.href}
                                className="flex items-center justify-between px-4 py-2.5 rounded-xl text-sm text-gray-700 hover:text-battiti-600 hover:bg-battiti-50 transition-all duration-200"
                              >
                                {child.label}
                                {child.children && (
                                  <ChevronDown className="w-3.5 h-3.5 -rotate-90" />
                                )}
                              </Link>

                              {/* --- SUB-DROPDOWN --- */}
                              <AnimatePresence>
                                {child.children &&
                                  activeSubDropdown === child.label && (
                                    <motion.div
                                      initial={{ opacity: 0, x: 10 }}
                                      animate={{ opacity: 1, x: 0 }}
                                      exit={{ opacity: 0, x: 10 }}
                                      transition={{ duration: 0.2 }}
                                      className="absolute left-full top-0 ml-2 w-56 bg-white/95 backdrop-blur-xl rounded-2xl shadow-xl shadow-black/10 border border-gray-100"
                                    >
                                      <div className="p-2">
                                        {child.children.map((subChild) => (
                                          <Link
                                            key={subChild.label}
                                            href={subChild.href}
                                            className="block px-4 py-2.5 rounded-xl text-sm text-gray-700 hover:text-battiti-600 hover:bg-battiti-50 transition-all duration-200"
                                          >
                                            {subChild.label}
                                          </Link>
                                        ))}
                                      </div>
                                    </motion.div>
                                  )}
                              </AnimatePresence>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}

              {/* --- DONA ORA BUTTON --- */}
              <Link
                href="/dona"
                className="ml-4 btn-primary text-sm !px-6 !py-2.5"
              >
                DONA ORA
              </Link>
            </div>

            {/* --- HAMBURGER MOBILE --- */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className={cn(
                "lg:hidden p-2 rounded-xl transition-colors duration-300",
                isScrolled
                  ? "text-gray-700 hover:bg-gray-100"
                  : "text-white hover:bg-white/10"
              )}
              aria-label="Toggle menu"
            >
              {isMobileOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* --- MOBILE MENU OVERLAY --- */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-white lg:hidden"
          >
            <div className="pt-24 pb-8 px-6 h-full overflow-y-auto">
              <div className="space-y-2">
                {NAV_ITEMS.map((item) => (
                  <div key={item.label}>
                    {item.children ? (
                      <div>
                        <button
                          onClick={() =>
                            setActiveDropdown(
                              activeDropdown === item.label
                                ? null
                                : item.label
                            )
                          }
                          className="flex items-center justify-between w-full px-4 py-3 text-lg font-medium text-gray-900 rounded-xl hover:bg-battiti-50 transition-colors"
                        >
                          {item.label}
                          <ChevronDown
                            className={cn(
                              "w-5 h-5 transition-transform duration-300",
                              activeDropdown === item.label && "rotate-180"
                            )}
                          />
                        </button>
                        <AnimatePresence>
                          {activeDropdown === item.label && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden"
                            >
                              <div className="pl-4 space-y-1 mt-1">
                                {item.children.map((child) => (
                                  <div key={child.label}>
                                    {child.children ? (
                                      <div>
                                        <button
                                          onClick={() =>
                                            setActiveSubDropdown(
                                              activeSubDropdown === child.label
                                                ? null
                                                : child.label
                                            )
                                          }
                                          className="flex items-center justify-between w-full px-4 py-2.5 text-sm font-medium text-gray-700 rounded-xl hover:bg-battiti-50 transition-colors"
                                        >
                                          {child.label}
                                          <ChevronDown
                                            className={cn(
                                              "w-4 h-4 transition-transform duration-300",
                                              activeSubDropdown === child.label && "rotate-180"
                                            )}
                                          />
                                        </button>
                                        <AnimatePresence>
                                          {activeSubDropdown === child.label && (
                                            <motion.div
                                              initial={{ height: 0, opacity: 0 }}
                                              animate={{ height: "auto", opacity: 1 }}
                                              exit={{ height: 0, opacity: 0 }}
                                              transition={{ duration: 0.3 }}
                                              className="overflow-hidden"
                                            >
                                              <div className="pl-4 space-y-1 mt-1">
                                                {child.children.map((subChild) => (
                                                  <Link
                                                    key={subChild.label}
                                                    href={subChild.href}
                                                    onClick={() => setIsMobileOpen(false)}
                                                    className="block px-4 py-2 text-sm text-gray-600 rounded-xl hover:bg-battiti-50 hover:text-battiti-600 transition-colors"
                                                  >
                                                    {subChild.label}
                                                  </Link>
                                                ))}
                                              </div>
                                            </motion.div>
                                          )}
                                        </AnimatePresence>
                                      </div>
                                    ) : (
                                      <Link
                                        href={child.href}
                                        onClick={() => setIsMobileOpen(false)}
                                        className="block px-4 py-2.5 text-sm text-gray-600 rounded-xl hover:bg-battiti-50 hover:text-battiti-600 transition-colors"
                                      >
                                        {child.label}
                                      </Link>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={() => setIsMobileOpen(false)}
                        className="block px-4 py-3 text-lg font-medium text-gray-900 rounded-xl hover:bg-battiti-50 transition-colors"
                      >
                        {item.label}
                      </Link>
                    )}
                  </div>
                ))}

                {/* --- DONA ORA MOBILE --- */}
                <div className="pt-4">
                  <Link
                    href="/dona"
                    onClick={() => setIsMobileOpen(false)}
                    className="btn-primary w-full text-center text-lg"
                  >
                    DONA ORA
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
