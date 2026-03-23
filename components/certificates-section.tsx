"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Award, ExternalLink, Trophy, Code, Star } from "lucide-react"
import { cn } from "@/lib/utils"

interface CertificatesSectionProps {
  isDark: boolean
}

const certificates = [
  {
    title: "Learn JAVA Programming - Beginner to Master",
    issuer: "Udemy",
    date: "Sep 2025",
    instructor: "Abdul Bari",
    hours: "61.5 total hours",
    icon: Code,
    color: "from-purple-500 to-pink-500",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/JavaUdemy-4RSKlOnoEJ9Jbb6DoceVjNAEl1ac2f.png",
    link: "https://www.udemy.com/certificate/UC-cd332ecd-1db6-4b17-9817-5bfd77633c0e/",
  },
  {
    title: "CodeQuery - The Ultimate PL/SQL & Data Science Bootcamp",
    issuer: "Lovely Professional University - Centre for Professional Enhancement",
    date: "Jul 2025",
    instructor: "LPU CPE",
    hours: "Grade: O",
    icon: Award,
    color: "from-orange-500 to-red-500",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Codequery-t1pKtqM4l3JICu7GgDLPleV9MUC9zw.png",
    link: "https://files.lpu.in/umsweb/skilldevcourse/SkillDevelopmentCertificates/12305404_832_20_08_2025.pdf?_gl=1*y59pgt*_gcl_aw*R0NMLjE3NzE1NjQ4OTMuQ2owS0NRaUFodHZNQmhEQkFSSXNBTDI2cGpIRGNjcXFNTjlOSU14MGNPbm1BQldJR1RGeUs0MWk1ZFNiR0Vmd1BzNzU1Q0hCZW9VNEk1RWFBdjlZRUFMd193Y0I.*_gcl_au*MTIxMzUzMjY5Ni4xNzc0Mjg5ODE2",
  },
]

const achievements = [
  {
    title: "Multiple Certifications",
    description: "Earned multiple certifications from Infosys, Udemy, and NeoColab",
    icon: Trophy,
  },
  {
    title: "100+ LeetCode Problems",
    description: "Solved 100+ LeetCode problems and achieved 50+ GitHub contributions",
    icon: Code,
  },
  {
    title: "Hackathon Participant",
    description: "Participated in multiple university-level Hackathons, collaborating with a team to build working prototypes under time constraints",
    icon: Star,
  },
]

export function CertificatesSection({ isDark }: CertificatesSectionProps) {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="certificates"
      className={cn(
        "min-h-screen py-20 px-6 transition-colors duration-300",
        isDark ? "bg-[#1a1a1a]" : "bg-[#f8f8f8]"
      )}
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <h2
          className={cn(
            "text-5xl md:text-7xl font-bold text-center mb-16 transition-all duration-700",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
            isDark ? "text-white" : "text-gray-900"
          )}
        >
          Certificates
        </h2>

        {/* Certificates with Images */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {certificates.map((cert, index) => (
            <a
              key={cert.title}
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "group relative rounded-2xl overflow-hidden transition-all duration-500 hover:scale-[1.02]",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
                isDark
                  ? "bg-gray-800/50 border border-gray-700 hover:border-gray-600"
                  : "bg-white border border-gray-200 hover:border-gray-300 shadow-sm hover:shadow-lg"
              )}
              style={{ transitionDelay: `${200 + index * 100}ms` }}
            >
              {/* Certificate Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={cert.image}
                  alt={cert.title}
                  fill
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div className="flex items-center gap-2 text-white font-medium">
                    <ExternalLink className="w-5 h-5" />
                    View Certificate
                  </div>
                </div>
              </div>

              {/* Certificate Info */}
              <div className="p-6">
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div
                    className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br shrink-0",
                      cert.color
                    )}
                  >
                    <cert.icon className="w-6 h-6 text-white" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h3
                      className={cn(
                        "text-lg font-bold mb-1 line-clamp-2",
                        isDark ? "text-white" : "text-gray-900"
                      )}
                    >
                      {cert.title}
                    </h3>
                    <p className={cn("text-sm", isDark ? "text-gray-400" : "text-gray-600")}>
                      {cert.issuer}
                    </p>
                    <div className="flex items-center gap-4 mt-2">
                      <span className={cn("text-sm", isDark ? "text-pink-400" : "text-pink-600")}>
                        {cert.date}
                      </span>
                      <span className={cn("text-sm", isDark ? "text-gray-500" : "text-gray-500")}>
                        {cert.hours}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Achievements */}
        <h2
          className={cn(
            "text-5xl md:text-7xl font-bold text-center mb-16 transition-all duration-700",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
            isDark ? "text-white" : "text-gray-900"
          )}
        >
          Achievements
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => (
            <div
              key={achievement.title}
              className={cn(
                "relative rounded-2xl p-6 text-center transition-all duration-500 hover:scale-[1.02]",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
                isDark
                  ? "bg-gray-800/50 border border-gray-700"
                  : "bg-white border border-gray-200 shadow-sm"
              )}
              style={{ transitionDelay: `${400 + index * 100}ms` }}
            >
              {/* Icon */}
              <div
                className={cn(
                  "w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center",
                  isDark ? "bg-pink-500/20" : "bg-pink-500/10"
                )}
              >
                <achievement.icon className="w-8 h-8 text-pink-500" />
              </div>

              <h3
                className={cn(
                  "text-lg font-bold mb-2",
                  isDark ? "text-white" : "text-gray-900"
                )}
              >
                {achievement.title}
              </h3>
              <p className={cn("text-sm", isDark ? "text-gray-400" : "text-gray-600")}>
                {achievement.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
