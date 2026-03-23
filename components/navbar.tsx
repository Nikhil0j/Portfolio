"use client"

import { useState, useEffect } from "react"
import { Moon, Sun, Github, Linkedin, Code2, Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Certificates", href: "#certificates" },
  { name: "Contact", href: "#contact" },
]

interface NavbarProps {
  isDark: boolean
  toggleTheme: () => void
}

export function Navbar({ isDark, toggleTheme }: NavbarProps) {
  const [activeLink, setActiveLink] = useState("Home")
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleNavClick = (name: string, href: string) => {
    setActiveLink(name)
    setIsMobileMenuOpen(false)
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? isDark
            ? "bg-[#1a1a1a]/95 backdrop-blur-md shadow-lg"
            : "bg-white/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Code2
              className={cn(
                "w-6 h-6",
                isDark ? "text-amber-400" : "text-amber-600"
              )}
            />
            <span
              className={cn(
                "font-mono font-bold text-lg",
                isDark ? "text-white" : "text-gray-900"
              )}
            >
              NKJ
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.name, link.href)}
                className={cn(
                  "font-mono text-sm transition-all duration-200 relative",
                  activeLink === link.name
                    ? isDark
                      ? "text-amber-400"
                      : "text-amber-600"
                    : isDark
                    ? "text-gray-400 hover:text-white"
                    : "text-gray-600 hover:text-gray-900"
                )}
              >
                {link.name}
                {activeLink === link.name && (
                  <span
                    className={cn(
                      "absolute -bottom-1 left-0 right-0 h-0.5",
                      isDark ? "bg-amber-400" : "bg-amber-600"
                    )}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Right Side Icons */}
          <div className="flex items-center gap-4">
            <a
              href="https://www.linkedin.com/in/nikhil0j/"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "p-2 rounded-lg transition-all duration-200",
                isDark
                  ? "text-gray-400 hover:text-white hover:bg-white/10"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
              )}
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="https://github.com/Nikhil0j"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "p-2 rounded-lg transition-all duration-200",
                isDark
                  ? "text-gray-400 hover:text-white hover:bg-white/10"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
              )}
            >
              <Github className="w-5 h-5" />
            </a>
            <button
              onClick={toggleTheme}
              className={cn(
                "p-2 rounded-lg transition-all duration-200",
                isDark
                  ? "text-gray-400 hover:text-white hover:bg-white/10"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
              )}
            >
              {isDark ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={cn(
                "md:hidden p-2 rounded-lg transition-all duration-200",
                isDark
                  ? "text-gray-400 hover:text-white hover:bg-white/10"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
              )}
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div
            className={cn(
              "md:hidden mt-4 pb-4 border-t",
              isDark ? "border-gray-800" : "border-gray-200"
            )}
          >
            <div className="flex flex-col gap-2 pt-4">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.name, link.href)}
                  className={cn(
                    "font-mono text-sm py-2 px-4 rounded-lg text-left transition-all duration-200",
                    activeLink === link.name
                      ? isDark
                        ? "text-amber-400 bg-amber-400/10"
                        : "text-amber-600 bg-amber-600/10"
                      : isDark
                      ? "text-gray-400 hover:text-white hover:bg-white/5"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                  )}
                >
                  {link.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
