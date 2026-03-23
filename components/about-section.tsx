"use client"

import { useEffect, useRef, useState } from "react"
import { Download, Mail } from "lucide-react"
import { cn } from "@/lib/utils"

interface AboutSectionProps {
  isDark: boolean
}

export function AboutSection({ isDark }: AboutSectionProps) {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const handleContactClick = () => {
    const contactSection = document.getElementById("contact")
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      ref={sectionRef}
      id="about"
      className={cn(
        "min-h-screen py-20 px-6 transition-colors duration-300 flex items-center justify-center",
        isDark ? "bg-[#1a1a1a]" : "bg-[#f8f8f8]"
      )}
    >
      <div className="max-w-3xl mx-auto text-center">
        {/* Small Heading */}
        <p
          className={cn(
            "text-lg md:text-xl mb-4 transition-all duration-700",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
            isDark ? "text-gray-400" : "text-gray-600"
          )}
        >
          Hi there
        </p>

        {/* Main Heading */}
        <h2
          className={cn(
            "text-4xl md:text-6xl lg:text-7xl font-bold mb-8 transition-all duration-700 delay-100",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
            isDark ? "text-white" : "text-gray-900"
          )}
        >
          {"I'm Nikhil Kumar Jha"}
        </h2>

        {/* Description */}
        <p
          className={cn(
            "text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-10 transition-all duration-700 delay-200",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
            isDark ? "text-gray-300" : "text-gray-700"
          )}
        >
          Full-Stack Developer with hands-on experience in building production-ready MERN applications.
          Worked on projects involving authentication, payment systems, and REST APIs, with a strong
          focus on performance, scalability, and clean user experience.
        </p>

        {/* Action Buttons */}
        <div
          className={cn(
            "flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700 delay-300",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          )}
        >
          {/* Download CV Button */}
          <a
            href="/Nikhil_Kumar_Jha_CV.pdf"
            download
            className={cn(
              "flex items-center gap-2 px-8 py-4 rounded-full font-medium transition-all duration-300 hover:scale-105",
              isDark
                ? "bg-white text-gray-900 hover:bg-gray-100"
                : "bg-gray-900 text-white hover:bg-gray-800"
            )}
            style={{
              boxShadow: isDark
                ? "0 10px 30px rgba(255,255,255,0.1)"
                : "0 10px 30px rgba(0,0,0,0.15)",
            }}
          >
            <Download className="w-5 h-5" />
            Download CV
          </a>

          {/* Contact Me Button */}
          <button
            onClick={handleContactClick}
            className={cn(
              "flex items-center gap-2 px-8 py-4 rounded-full font-medium transition-all duration-300 hover:scale-105 border-2",
              isDark
                ? "border-white text-white hover:bg-white hover:text-gray-900"
                : "border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white"
            )}
          >
            <Mail className="w-5 h-5" />
            Contact Me
          </button>
        </div>
      </div>
    </section>
  )
}
