"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/navbar"
import { HomeSection } from "@/components/home-section"
import { AboutSection } from "@/components/about-section"
import { SkillsSection } from "@/components/skills-section"
import { ProjectsSection } from "@/components/projects-section"
import { EducationSection } from "@/components/education-section"
import { CertificatesSection } from "@/components/certificates-section"
import { ContactSection } from "@/components/contact-section"
import { ScrollToTop } from "@/components/scroll-to-top"
import { cn } from "@/lib/utils"

export default function Home() {
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    // Check system preference on mount
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
    setIsDark(prefersDark)
  }, [])

  const toggleTheme = () => {
    setIsDark(!isDark)
  }

  return (
    <main
      className={cn(
        "min-h-screen transition-colors duration-300",
        isDark ? "bg-[#1a1a1a]" : "bg-[#f5ebe0]"
      )}
    >
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />
      <HomeSection isDark={isDark} />
      <AboutSection isDark={isDark} />
      <SkillsSection isDark={isDark} />
      <ProjectsSection isDark={isDark} />
      <EducationSection isDark={isDark} />
      <CertificatesSection isDark={isDark} />
      <ContactSection isDark={isDark} />
      <ScrollToTop isDark={isDark} />
    </main>
  )
}
