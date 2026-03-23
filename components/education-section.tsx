"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

interface EducationSectionProps {
  isDark: boolean
}

const education = [
  {
    degree: "Bachelor of Technology",
    field: "Computer Science and Engineering",
    institution: "Lovely Professional University",
    location: "Phagwara, Punjab",
    period: "Aug 2023 - Present",
    description: "CGPA: 7.64. Relevant courses include Data Structures and Algorithms, Computer Systems Engineering, and Artificial Intelligence.",
    current: true,
  },
  {
    degree: "Intermediate (12th)",
    field: "Science Stream",
    institution: "GBSSS, No.1 Shakti Nagar",
    location: "Delhi, India",
    period: "Mar 2020 - May 2022",
    description: "",
    current: false,
  },
  {
    degree: "Matriculation (10th)",
    field: "General Studies",
    institution: "Sidhartha Public School",
    location: "Delhi, India",
    period: "Mar 2019 - May 2020",
    description: "",
    current: false,
  },
]

const experience = [
  {
    role: "Full Stack Development Training",
    company: "Lovely Professional University - Centre for Professional Enhancement",
    period: "Jun 2025 - Jul 2025",
    description: "Completed hands-on training focused on full-stack development using React.js, Node.js, Express.js, and MongoDB. Gained practical experience in building responsive UIs, REST APIs, authentication, and database integration.",
  },
]

export function EducationSection({ isDark }: EducationSectionProps) {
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
      id="education"
      className={cn(
        "min-h-screen py-20 px-6 transition-colors duration-300",
        isDark ? "bg-[#1a1a1a]" : "bg-[#f8f8f8]"
      )}
    >
      <div className="max-w-4xl mx-auto">
        {/* Education */}
        <h2
          className={cn(
            "text-5xl md:text-7xl font-bold text-center mb-16 transition-all duration-700",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
            isDark ? "text-white" : "text-gray-900"
          )}
        >
          Education
        </h2>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div
            className={cn(
              "absolute left-8 top-0 bottom-0 w-0.5 transition-all duration-1000",
              isVisible ? "opacity-100" : "opacity-0",
              isDark ? "bg-gray-700" : "bg-gray-300"
            )}
          />

          {/* Education items */}
          <div className="space-y-12">
            {education.map((item, index) => (
              <div
                key={item.degree}
                className={cn(
                  "relative pl-20 transition-all duration-700",
                  isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
                )}
                style={{ transitionDelay: `${200 + index * 150}ms` }}
              >
                {/* Timeline dot */}
                <div
                  className={cn(
                    "absolute left-6 top-1 w-5 h-5 rounded-full border-4 transition-all duration-500",
                    item.current
                      ? "bg-pink-500 border-pink-500"
                      : isDark
                      ? "bg-gray-800 border-gray-600"
                      : "bg-white border-gray-400",
                    isVisible ? "scale-100" : "scale-0"
                  )}
                  style={{ transitionDelay: `${300 + index * 150}ms` }}
                />

                {/* Content */}
                <div>
                  <h3
                    className={cn(
                      "text-xl md:text-2xl font-bold",
                      isDark ? "text-white" : "text-gray-900"
                    )}
                  >
                    {item.degree}
                  </h3>
                  <p className={cn("font-medium", isDark ? "text-gray-300" : "text-gray-700")}>
                    {item.field}
                  </p>
                  <p className={cn("text-sm mt-1", isDark ? "text-pink-400" : "text-pink-600")}>
                    {item.period} | {item.institution}
                  </p>
                  {item.description && (
                    <p className={cn("mt-2", isDark ? "text-gray-400" : "text-gray-600")}>
                      {item.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Experience/Training */}
        <h2
          className={cn(
            "text-5xl md:text-7xl font-bold text-center mt-24 mb-16 transition-all duration-700",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
            isDark ? "text-white" : "text-gray-900"
          )}
        >
          Experience
        </h2>

        {/* Experience Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div
            className={cn(
              "absolute left-8 top-0 bottom-0 w-0.5 transition-all duration-1000",
              isVisible ? "opacity-100" : "opacity-0",
              isDark ? "bg-gray-700" : "bg-gray-300"
            )}
          />

          {/* Experience items */}
          <div className="space-y-12">
            {experience.map((item, index) => (
              <div
                key={item.role}
                className={cn(
                  "relative pl-20 transition-all duration-700",
                  isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
                )}
                style={{ transitionDelay: `${600 + index * 150}ms` }}
              >
                {/* Timeline dot */}
                <div
                  className={cn(
                    "absolute left-6 top-1 w-5 h-5 rounded-full border-4 bg-pink-500 border-pink-500 transition-all duration-500",
                    isVisible ? "scale-100" : "scale-0"
                  )}
                  style={{ transitionDelay: `${700 + index * 150}ms` }}
                />

                {/* Content */}
                <div>
                  <h3
                    className={cn(
                      "text-xl md:text-2xl font-bold",
                      isDark ? "text-white" : "text-gray-900"
                    )}
                  >
                    {item.role}
                  </h3>
                  <p className={cn("text-sm mt-1", isDark ? "text-pink-400" : "text-pink-600")}>
                    {item.period} | {item.company}
                  </p>
                  <p className={cn("mt-2", isDark ? "text-gray-400" : "text-gray-600")}>
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
