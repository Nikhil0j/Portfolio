"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"

interface SkillsSectionProps {
  isDark: boolean
}

// Galaxy skills - exactly matching the reference image
const galaxySkills = [
  { name: "NodeJS", orbit: 1, angle: 90 },
  { name: "NextJS", orbit: 2, angle: 150 },
  { name: "CSS", orbit: 1, angle: 45 },
  { name: "MongoDB", orbit: 2, angle: 30 },
  { name: "Tailwind CSS", orbit: 2, angle: 210 },
  { name: "HTML", orbit: 3, angle: 180 },
  { name: "ExpressJS", orbit: 3, angle: 0 },
  { name: "JavaScript", orbit: 2, angle: 330 },
  { name: "ReactJS", orbit: 2, angle: 270 },
  { name: "Figma", orbit: 3, angle: 230 },
  { name: "Web Design", orbit: 3, angle: 310 },
]

const orbitRadii = {
  1: 100,
  2: 180,
  3: 280,
}

// Skills with icons - matching the reference image
const frontendSkills = [
  { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
  { name: "ReactJS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "NextJS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
  { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "Redux", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg" },
]

const backendSkills = [
  { name: "NodeJS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "ExpressJS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
  { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
  { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
  { name: "Prisma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/prisma/prisma-original.svg" },
  { name: "Firebase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" },
]

const devopsSkills = [
  { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
  { name: "AWS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" },
  { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
  { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
  { name: "Jenkins", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-original.svg" },
  { name: "Kubernetes", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg" },
]

export function SkillsSection({ isDark }: SkillsSectionProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [rotation, setRotation] = useState(0)
  const [isMounted, setIsMounted] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  // Ensure consistent hydration by only animating after mount
  useEffect(() => {
    setIsMounted(true)
  }, [])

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

  useEffect(() => {
    if (!isVisible || !isMounted) return
    const interval = setInterval(() => {
      setRotation((prev) => prev + 0.15)
    }, 50)
    return () => clearInterval(interval)
  }, [isVisible, isMounted])

  return (
    <section
      ref={sectionRef}
      className={cn(
        "min-h-screen py-20 px-6 transition-colors duration-300 overflow-hidden",
        isDark ? "bg-[#1a1a1a]" : "bg-[#f8f8f8]"
      )}
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <h2
          className={cn(
            "text-5xl md:text-7xl font-bold text-center mb-8 transition-all duration-700",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
            isDark ? "text-white" : "text-gray-900"
          )}
        >
          Skills
        </h2>

        {/* Orbital Skills Galaxy */}
        <div className="relative h-[600px] flex items-center justify-center">
          {/* Orbit circles */}
          {[1, 2, 3].map((orbit) => (
            <div
              key={orbit}
              className={cn(
                "absolute rounded-full border transition-all duration-1000",
                isVisible ? "opacity-100 scale-100" : "opacity-0 scale-50",
                isDark ? "border-gray-700" : "border-gray-300"
              )}
              style={{
                width: orbitRadii[orbit as keyof typeof orbitRadii] * 2,
                height: orbitRadii[orbit as keyof typeof orbitRadii] * 2,
                transitionDelay: `${orbit * 200}ms`,
              }}
            />
          ))}

          {/* Center - Web */}
          <div
            className={cn(
              "absolute z-10 w-20 h-20 rounded-full flex items-center justify-center font-bold text-white transition-all duration-700",
              isVisible ? "opacity-100 scale-100" : "opacity-0 scale-0",
              "bg-gray-900"
            )}
            style={{
              boxShadow: isDark
                ? "0 0 40px rgba(255,255,255,0.1)"
                : "0 0 40px rgba(0,0,0,0.2)",
            }}
          >
            Web
          </div>

          {/* Skills */}
          {galaxySkills.map((skill, index) => {
            const radius = orbitRadii[skill.orbit as keyof typeof orbitRadii]
            // Only apply rotation after mount to prevent hydration mismatch
            const adjustedAngle = isMounted 
              ? skill.angle + (skill.orbit % 2 === 0 ? rotation : -rotation)
              : skill.angle
            const angleRad = (adjustedAngle * Math.PI) / 180
            const x = Math.round(Math.cos(angleRad) * radius * 100) / 100
            const y = Math.round(Math.sin(angleRad) * radius * 100) / 100

            return (
              <div
                key={skill.name}
                className={cn(
                  "absolute px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap",
                  isMounted ? "transition-all duration-100" : "",
                  isVisible ? "opacity-100" : "opacity-0",
                  isDark
                    ? "bg-gray-900 text-white border border-gray-700"
                    : "bg-gray-900 text-white"
                )}
                style={{
                  transform: `translate(${x}px, ${y}px)`,
                }}
              >
                {skill.name}
              </div>
            )
          })}
        </div>

        {/* Skills with Icons */}
        <div
          className={cn(
            "mt-16 space-y-12 transition-all duration-700 delay-700",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          )}
        >
          {/* Frontend */}
          <div className="text-center">
            <h3 className={cn("text-xl font-bold mb-8", isDark ? "text-white" : "text-gray-900")}>
              Frontend
            </h3>
            <div className="flex flex-wrap justify-center gap-8">
              {frontendSkills.map((skill) => (
                <div key={skill.name} className="flex flex-col items-center gap-2">
                  <div className="w-14 h-14 relative">
                    <Image
                      src={skill.icon}
                      alt={skill.name}
                      fill
                      className={cn("object-contain", skill.name === "NextJS" && !isDark && "invert")}
                    />
                  </div>
                  <span className={cn("text-sm", isDark ? "text-gray-300" : "text-gray-700")}>
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Backend */}
          <div className="text-center">
            <h3 className={cn("text-xl font-bold mb-8", isDark ? "text-white" : "text-gray-900")}>
              Backend
            </h3>
            <div className="flex flex-wrap justify-center gap-8">
              {backendSkills.map((skill) => (
                <div key={skill.name} className="flex flex-col items-center gap-2">
                  <div className="w-14 h-14 relative">
                    <Image
                      src={skill.icon}
                      alt={skill.name}
                      fill
                      className={cn("object-contain", skill.name === "ExpressJS" && isDark && "invert")}
                    />
                  </div>
                  <span className={cn("text-sm", isDark ? "text-gray-300" : "text-gray-700")}>
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* DevOps */}
          <div className="text-center">
            <h3 className={cn("text-xl font-bold mb-8", isDark ? "text-white" : "text-gray-900")}>
              DevOps
            </h3>
            <div className="flex flex-wrap justify-center gap-8">
              {devopsSkills.map((skill) => (
                <div key={skill.name} className="flex flex-col items-center gap-2">
                  <div className="w-14 h-14 relative">
                    <Image
                      src={skill.icon}
                      alt={skill.name}
                      fill
                      className={cn("object-contain", skill.name === "GitHub" && isDark && "invert")}
                    />
                  </div>
                  <span className={cn("text-sm", isDark ? "text-gray-300" : "text-gray-700")}>
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
