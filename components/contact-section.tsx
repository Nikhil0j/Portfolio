"use client"

import { useEffect, useRef, useState } from "react"
import { Mail, Phone, MapPin, Github, Linkedin, Send } from "lucide-react"
import { cn } from "@/lib/utils"

interface ContactSectionProps {
  isDark: boolean
}

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "nikhiljha997@gmail.com",
    href: "mailto:nikhiljha997@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 8826986568",
    href: "tel:+918826986568",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Delhi, India",
    href: "#",
  },
]

const socialLinks = [
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/Nikhil0j",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/nikhil0j/",
  },
]

export function ContactSection({ isDark }: ContactSectionProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000))

    setIsSubmitting(false)
    setSubmitted(true)
    setFormData({ name: "", email: "", message: "" })

    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section
      ref={sectionRef}
      id="contact"
      className={cn(
        "min-h-screen py-20 px-6 transition-colors duration-300",
        isDark ? "bg-[#1a1a1a]" : "bg-[#f8f8f8]"
      )}
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <h2
          className={cn(
            "text-5xl md:text-7xl font-bold text-center mb-4 transition-all duration-700",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
            isDark ? "text-white" : "text-gray-900"
          )}
        >
          Get In Touch
        </h2>
        <p
          className={cn(
            "text-center mb-16 max-w-2xl mx-auto transition-all duration-700 delay-100",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
            isDark ? "text-gray-400" : "text-gray-600"
          )}
        >
          Have a project in mind or want to collaborate? Feel free to reach out!
        </p>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div
            className={cn(
              "transition-all duration-700 delay-200",
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            )}
          >
            <h3
              className={cn(
                "text-2xl font-bold mb-8",
                isDark ? "text-white" : "text-gray-900"
              )}
            >
              Contact Information
            </h3>

            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <a
                  key={info.label}
                  href={info.href}
                  className={cn(
                    "flex items-center gap-4 p-4 rounded-xl transition-all duration-300 hover:scale-[1.02]",
                    isDark
                      ? "bg-gray-800/50 hover:bg-gray-800"
                      : "bg-white hover:bg-gray-50 shadow-sm"
                  )}
                  style={{
                    transitionDelay: `${300 + index * 100}ms`,
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? "translateX(0)" : "translateX(-20px)",
                  }}
                >
                  <div
                    className={cn(
                      "w-12 h-12 rounded-full flex items-center justify-center",
                      isDark ? "bg-pink-500/20" : "bg-pink-500/10"
                    )}
                  >
                    <info.icon className="w-5 h-5 text-pink-500" />
                  </div>
                  <div>
                    <p className={cn("text-sm", isDark ? "text-gray-400" : "text-gray-500")}>
                      {info.label}
                    </p>
                    <p
                      className={cn(
                        "font-medium",
                        isDark ? "text-white" : "text-gray-900"
                      )}
                    >
                      {info.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            {/* Social Links */}
            <div className="mt-8">
              <h4
                className={cn(
                  "text-lg font-semibold mb-4",
                  isDark ? "text-white" : "text-gray-900"
                )}
              >
                Follow Me
              </h4>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110",
                      isDark
                        ? "bg-gray-800 text-white hover:bg-gray-700"
                        : "bg-gray-900 text-white hover:bg-gray-800"
                    )}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div
            className={cn(
              "transition-all duration-700 delay-300",
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            )}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className={cn(
                    "block text-sm font-medium mb-2",
                    isDark ? "text-gray-300" : "text-gray-700"
                  )}
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className={cn(
                    "w-full px-4 py-3 rounded-xl border transition-all duration-200 outline-none",
                    isDark
                      ? "bg-gray-800 border-gray-700 text-white focus:border-pink-500"
                      : "bg-white border-gray-200 text-gray-900 focus:border-pink-500"
                  )}
                  placeholder="Your name"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className={cn(
                    "block text-sm font-medium mb-2",
                    isDark ? "text-gray-300" : "text-gray-700"
                  )}
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className={cn(
                    "w-full px-4 py-3 rounded-xl border transition-all duration-200 outline-none",
                    isDark
                      ? "bg-gray-800 border-gray-700 text-white focus:border-pink-500"
                      : "bg-white border-gray-200 text-gray-900 focus:border-pink-500"
                  )}
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className={cn(
                    "block text-sm font-medium mb-2",
                    isDark ? "text-gray-300" : "text-gray-700"
                  )}
                >
                  Message
                </label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={5}
                  className={cn(
                    "w-full px-4 py-3 rounded-xl border transition-all duration-200 outline-none resize-none",
                    isDark
                      ? "bg-gray-800 border-gray-700 text-white focus:border-pink-500"
                      : "bg-white border-gray-200 text-gray-900 focus:border-pink-500"
                  )}
                  placeholder="Your message..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={cn(
                  "w-full py-4 rounded-xl font-medium flex items-center justify-center gap-2 transition-all duration-300",
                  isDark
                    ? "bg-pink-500 text-white hover:bg-pink-600 disabled:bg-pink-500/50"
                    : "bg-gray-900 text-white hover:bg-gray-800 disabled:bg-gray-400"
                )}
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : submitted ? (
                  "Message Sent!"
                ) : (
                  <>
                    Send Message
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Footer */}
        <div
          className={cn(
            "mt-20 pt-8 border-t text-center transition-all duration-700 delay-500",
            isVisible ? "opacity-100" : "opacity-0",
            isDark ? "border-gray-800" : "border-gray-200"
          )}
        >
          <p className={cn("text-sm", isDark ? "text-gray-500" : "text-gray-500")}>
            Designed & Built by Nikhil Kumar Jha
          </p>
          <p className={cn("text-sm mt-1", isDark ? "text-gray-600" : "text-gray-400")}>
            {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </div>
    </section>
  )
}
