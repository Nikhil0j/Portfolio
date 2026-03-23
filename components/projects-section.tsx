"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Github, ExternalLink } from "lucide-react"
import { cn } from "@/lib/utils"

interface ProjectsSectionProps {
  isDark: boolean
}

const projects = [
  {
    title: "FixEasy",
    subtitle: "Technician Finder Platform",
    description:
      "A full-stack technician-finder platform using React, Node.js/Express, and MongoDB, enabling users to seamlessly locate and connect with verified service providers. Optimized authentication with JWT integration, reducing navigation and load times by 40%.",
    tech: "MERN app built on React, Node.js, JWT & MongoDB",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/FixEasy-nLgLT9QmlP7McEmEtWVGPsPDVCWntp.png",
    github: null,
    live: "https://projecttechfinder.vercel.app/",
  },
  {
    title: "VizNest",
    subtitle: "E-Commerce Platform",
    description:
      "A full-stack e-commerce web application with product listing, cart, and order management features. Designed an interactive product visualization feature allowing users to customize colors and materials in real time. Integrated Razorpay for payments and Google OAuth for authentication.",
    tech: "MERN app with Razorpay & Google OAuth integration",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/VizNest-UT1L9nhjzh8XdTK8byHf4ZPOwz4Mgz.png",
    github: null,
    live: "https://viznest.vercel.app/",
  },
  {
    title: "WanderLust",
    subtitle: "Travel Listing Platform",
    description:
      "A travel listing web application where users can explore, list, and manage vacation rentals and travel accommodations. Built with Node.js, Express, and MongoDB featuring user authentication, property listings, and responsive design for seamless browsing experience.",
    tech: "Full-stack app built with Node.js, Express & MongoDB",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Wanderlustt-frQAkTafeJLOY3GxWYEEmxzgidE4R0.png",
    github: "https://github.com/Nikhil0j/WanderLust",
    live: null,
  },
]

export function ProjectsSection({ isDark }: ProjectsSectionProps) {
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
      id="projects"
      className={cn(
        "min-h-screen py-20 px-6 transition-colors duration-300",
        isDark ? "bg-[#1a1a1a]" : "bg-[#f8f8f8]"
      )}
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <h2
          className={cn(
            "text-5xl md:text-8xl font-black text-center mb-16 transition-all duration-700",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
            isDark ? "text-white" : "text-gray-900"
          )}
        >
          Projects
        </h2>

        {/* Projects */}
        <div className="space-y-24">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={cn(
                "grid lg:grid-cols-2 gap-12 items-center transition-all duration-700",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20",
                index % 2 === 1 && "lg:flex-row-reverse"
              )}
              style={{ transitionDelay: `${200 + index * 200}ms` }}
            >
              {/* Project Image in Tablet Frame */}
              <div className={cn("relative", index % 2 === 1 && "lg:order-2")}>
                <div
                  className={cn(
                    "relative rounded-[2rem] p-3 transition-transform duration-300 hover:scale-[1.02]",
                    isDark
                      ? "bg-gradient-to-b from-gray-700 to-gray-900"
                      : "bg-gradient-to-b from-gray-200 to-gray-400"
                  )}
                  style={{
                    boxShadow: isDark
                      ? "0 25px 50px rgba(0,0,0,0.5)"
                      : "0 25px 50px rgba(0,0,0,0.2)",
                  }}
                >
                  {/* Screen */}
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-gray-900">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              </div>

              {/* Project Info */}
              <div className={cn(index % 2 === 1 && "lg:order-1")}>
                <p className="text-pink-500 font-medium mb-2">{project.tech}</p>
                <h3
                  className={cn(
                    "text-3xl md:text-4xl font-bold mb-4",
                    isDark ? "text-white" : "text-gray-900"
                  )}
                >
                  {project.title}
                </h3>
                <p className={cn("mb-6 leading-relaxed", isDark ? "text-gray-400" : "text-gray-600")}>
                  {project.description}
                </p>

                {/* Links */}
                <div className="flex items-center gap-4">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        "p-3 rounded-full transition-all duration-200",
                        isDark
                          ? "bg-gray-800 text-white hover:bg-gray-700"
                          : "bg-gray-900 text-white hover:bg-gray-800"
                      )}
                    >
                      <Github className="w-6 h-6" />
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        "flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-200",
                        isDark
                          ? "bg-white text-gray-900 hover:bg-gray-200"
                          : "bg-gray-900 text-white hover:bg-gray-800"
                      )}
                    >
                      Visit Project
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                  {!project.live && project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        "flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-200",
                        isDark
                          ? "bg-white text-gray-900 hover:bg-gray-200"
                          : "bg-gray-900 text-white hover:bg-gray-800"
                      )}
                    >
                      View on GitHub
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
