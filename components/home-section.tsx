"use client"

import { useEffect, useState, useRef } from "react"
import { RetroTerminal } from "./retro-terminal"
import { cn } from "@/lib/utils"

interface HomeSectionProps {
  isDark: boolean
}

export function HomeSection({ isDark }: HomeSectionProps) {
  const [scrollProgress, setScrollProgress] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return
      
      const rect = sectionRef.current.getBoundingClientRect()
      const sectionHeight = sectionRef.current.offsetHeight
      const windowHeight = window.innerHeight
      
      // Calculate how much of the section has been scrolled through
      const scrolled = -rect.top
      const maxScroll = sectionHeight - windowHeight
      
      if (scrolled < 0) {
        setScrollProgress(0)
      } else if (scrolled > maxScroll) {
        setScrollProgress(1)
      } else {
        setScrollProgress(scrolled / maxScroll)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Calculate opacity based on scroll - fade out after 50% scroll
  const opacity = scrollProgress > 0.5 ? 1 - (scrollProgress - 0.5) * 2 : 1

  return (
    <section
      ref={sectionRef}
      id="home"
      className={cn(
        "min-h-[150vh] relative",
        isDark ? "bg-[#1a1a1a]" : "bg-[#f5ebe0]"
      )}
    >
      {/* Sticky container for the terminal */}
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        <div
          className="w-full px-4 transition-opacity duration-300"
          style={{ opacity }}
        >
          <RetroTerminal isDark={isDark} />
        </div>
      </div>
    </section>
  )
}
