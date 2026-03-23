"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"

interface RetroTerminalProps {
  isDark: boolean
}

interface TerminalLine {
  type: "text" | "command" | "response" | "error"
  content: string
  prefix?: string
}

const COMMANDS: Record<string, { description: string; action: string }> = {
  help: {
    description: "Show available commands",
    action: "help",
  },
  home: {
    description: "Navigate to Home section",
    action: "navigate",
  },
  about: {
    description: "Navigate to About section",
    action: "navigate",
  },
  projects: {
    description: "Navigate to Projects section",
    action: "navigate",
  },
  certificates: {
    description: "Navigate to Certificates section",
    action: "navigate",
  },
  education: {
    description: "Navigate to Education section",
    action: "navigate",
  },
  contact: {
    description: "Navigate to Contact section",
    action: "navigate",
  },
  clear: {
    description: "Clear the terminal",
    action: "clear",
  },
  whoami: {
    description: "Display user info",
    action: "whoami",
  },
  skills: {
    description: "List technical skills",
    action: "skills",
  },
  social: {
    description: "Show social links",
    action: "social",
  },
}

export function RetroTerminal({ isDark }: RetroTerminalProps) {
  const [lines, setLines] = useState<TerminalLine[]>([])
  const [currentInput, setCurrentInput] = useState("")
  const [isTypingComplete, setIsTypingComplete] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const terminalRef = useRef<HTMLDivElement>(null)

  const initialLines: TerminalLine[] = [
    { type: "text", content: "Hi there," },
    { type: "text", content: "I'm Nikhil K. Jha", prefix: "name" },
    { type: "text", content: "" },
    { type: "text", content: "> Full-Stack Developer" },
    { type: "text", content: "> Web Developer" },
    { type: "text", content: "" },
    { type: "text", content: "Welcome to NKJ-Linux 1.0 LTS" },
    { type: "text", content: '>> Scroll or type "help" to get started' },
  ]

  // Typewriter effect for initial lines
  useEffect(() => {
    let lineIndex = 0
    let isMounted = true
    
    const typeLines = () => {
      if (!isMounted) return
      
      if (lineIndex < initialLines.length) {
        const lineToAdd = initialLines[lineIndex]
        if (lineToAdd) {
          setLines((prev) => [...prev, lineToAdd])
        }
        lineIndex++
        setTimeout(typeLines, 150)
      } else {
        setIsTypingComplete(true)
      }
    }
    typeLines()
    
    return () => {
      isMounted = false
    }
  }, [])

  // Auto scroll to bottom
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight
    }
  }, [lines])

  const processCommand = useCallback((cmd: string) => {
    const trimmedCmd = cmd.trim().toLowerCase()
    const newLines: TerminalLine[] = [
      { type: "command", content: cmd },
    ]

    if (!trimmedCmd) {
      setLines((prev) => [...prev, ...newLines])
      return
    }

    if (COMMANDS[trimmedCmd]) {
      const command = COMMANDS[trimmedCmd]
      
      switch (command.action) {
        case "help":
          newLines.push({ type: "response", content: "" })
          newLines.push({ type: "response", content: "Available commands:" })
          newLines.push({ type: "response", content: "─".repeat(30) })
          Object.entries(COMMANDS).forEach(([key, val]) => {
            newLines.push({
              type: "response",
              content: `  ${key.padEnd(15)} - ${val.description}`,
            })
          })
          break

        case "navigate":
          const section = document.querySelector(`#${trimmedCmd}`)
          if (section) {
            newLines.push({
              type: "response",
              content: `Navigating to ${trimmedCmd}...`,
            })
            setTimeout(() => {
              section.scrollIntoView({ behavior: "smooth" })
            }, 300)
          } else {
            newLines.push({
              type: "response",
              content: `Section "${trimmedCmd}" will be available soon.`,
            })
          }
          break

        case "clear":
          setLines([])
          return

        case "whoami":
          newLines.push({ type: "response", content: "" })
          newLines.push({ type: "response", content: "Nikhil Kumar Jha" })
          newLines.push({ type: "response", content: "Full-Stack Developer | Web Developer" })
          newLines.push({ type: "response", content: "Location: India" })
          newLines.push({ type: "response", content: "Email: nikhiljha997@gmail.com" })
          break

        case "skills":
          newLines.push({ type: "response", content: "" })
          newLines.push({ type: "response", content: "Technical Skills:" })
          newLines.push({ type: "response", content: "─".repeat(30) })
          newLines.push({ type: "response", content: "Frontend: React.js, Next.js, HTML, CSS, JavaScript, TypeScript" })
          newLines.push({ type: "response", content: "Backend: Node.js, Express.js, MongoDB" })
          newLines.push({ type: "response", content: "Tools: Git, GitHub, VS Code, Postman" })
          newLines.push({ type: "response", content: "Languages: C, C++, Java, Python" })
          break

        case "social":
          newLines.push({ type: "response", content: "" })
          newLines.push({ type: "response", content: "Social Links:" })
          newLines.push({ type: "response", content: "─".repeat(30) })
          newLines.push({ type: "response", content: "GitHub:   github.com/Nikhil0j" })
          newLines.push({ type: "response", content: "LinkedIn: linkedin.com/in/nikhil0j" })
          break
      }
    } else {
      newLines.push({
        type: "error",
        content: `Command not found: ${trimmedCmd}. Type "help" for available commands.`,
      })
    }

    setLines((prev) => [...prev, ...newLines])
  }, [])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      processCommand(currentInput)
      setCurrentInput("")
    }
  }

  const focusInput = () => {
    if (inputRef.current && isTypingComplete) {
      inputRef.current.focus()
    }
  }

  return (
    <div className="relative w-full max-w-4xl mx-auto">
      {/* CRT Monitor Frame */}
      <div
        className={cn(
          "relative rounded-[2rem] p-6 shadow-2xl",
          isDark
            ? "bg-gradient-to-b from-[#3d3d3d] to-[#2a2a2a]"
            : "bg-gradient-to-b from-[#e8e0d8] to-[#d4ccc4]"
        )}
        style={{
          boxShadow: isDark
            ? "inset 0 2px 4px rgba(255,255,255,0.1), 0 20px 60px rgba(0,0,0,0.5)"
            : "inset 0 2px 4px rgba(255,255,255,0.5), 0 20px 60px rgba(0,0,0,0.2)",
        }}
      >
        {/* Inner bezel */}
        <div
          className={cn(
            "rounded-[1.5rem] p-4",
            isDark
              ? "bg-gradient-to-b from-[#1a1a1a] to-[#0d0d0d]"
              : "bg-gradient-to-b from-[#4a3f35] to-[#2d2520]"
          )}
        >
          {/* Screen */}
          <div
            ref={terminalRef}
            onClick={focusInput}
            className="relative bg-[#0a0a0a] rounded-xl min-h-[400px] max-h-[450px] overflow-y-auto p-6 cursor-text"
            style={{
              boxShadow: "inset 0 0 50px rgba(0,0,0,0.8)",
            }}
          >
            {/* Scanlines overlay */}
            <div
              className="absolute inset-0 pointer-events-none opacity-10 rounded-xl"
              style={{
                background:
                  "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0, 0, 0, 0.3) 2px, rgba(0, 0, 0, 0.3) 4px)",
              }}
            />

            {/* Screen glow */}
            <div
              className="absolute inset-0 pointer-events-none rounded-xl"
              style={{
                boxShadow: "inset 0 0 100px rgba(255, 176, 0, 0.05)",
              }}
            />

            {/* Terminal content */}
            <div className="relative z-10 flex gap-6">
              {/* Left side - Text content */}
              <div className="flex-1 font-mono text-sm">
                {lines.filter(Boolean).map((line, index) => (
                  <div key={index} className="leading-relaxed">
                    {line?.type === "command" ? (
                      <div className="flex items-center gap-2">
                        <span className="text-amber-500">user:~$</span>
                        <span className="text-amber-400">{line.content}</span>
                      </div>
                    ) : line.type === "error" ? (
                      <span className="text-red-400">{line.content}</span>
                    ) : line.type === "response" ? (
                      <span className="text-amber-400/80">{line.content}</span>
                    ) : line.prefix === "name" ? (
                      <span className="inline-block bg-amber-500 text-black px-3 py-1 font-bold text-lg">
                        {line.content}
                      </span>
                    ) : line.content.startsWith(">") ? (
                      <span className="text-amber-400">{line.content}</span>
                    ) : (
                      <span className="text-amber-500">{line.content}</span>
                    )}
                  </div>
                ))}

                {/* Input line */}
                {isTypingComplete && (
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-amber-500">user:~$</span>
                    <div className="flex-1 flex items-center">
                      <input
                        ref={inputRef}
                        type="text"
                        value={currentInput}
                        onChange={(e) => setCurrentInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        className="bg-transparent border-none outline-none text-amber-400 font-mono flex-1 caret-transparent"
                        autoFocus
                      />
                      <span className="w-2.5 h-5 bg-amber-500 animate-pulse ml-0.5" />
                    </div>
                  </div>
                )}
              </div>

              {/* Right side - Profile image with halftone effect */}
              <div className="hidden sm:block w-40 h-48 flex-shrink-0 relative overflow-hidden rounded-lg">
                <div
                  className="absolute inset-0 z-10"
                  style={{
                    background:
                      "radial-gradient(circle at 2px 2px, rgba(255,176,0,0.8) 1px, transparent 1px)",
                    backgroundSize: "4px 4px",
                    mixBlendMode: "multiply",
                  }}
                />
                <Image
                  src="/images/profile.jpeg"
                  alt="Nikhil Kumar Jha"
                  fill
                  loading="eager"
                  priority
                  className="object-cover"
                  style={{
                    filter: "sepia(100%) saturate(300%) brightness(0.8) hue-rotate(-10deg)",
                  }}
                />
                <div
                  className="absolute inset-0 z-20"
                  style={{
                    background:
                      "linear-gradient(to bottom, transparent 0%, rgba(255,140,0,0.3) 100%)",
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Monitor stand neck */}
        <div className="flex justify-center mt-2">
          <div
            className={cn(
              "w-20 h-8 rounded-b-lg",
              isDark
                ? "bg-gradient-to-b from-[#2a2a2a] to-[#1a1a1a]"
                : "bg-gradient-to-b from-[#d4ccc4] to-[#c4bbb3]"
            )}
          />
        </div>
      </div>

      {/* Keyboard */}
      <div
        className={cn(
          "relative mx-auto -mt-2 rounded-xl p-4 max-w-2xl",
          isDark
            ? "bg-gradient-to-b from-[#e8e0d8] to-[#d4ccc4]"
            : "bg-gradient-to-b from-[#f5f0eb] to-[#e8e0d8]"
        )}
        style={{
          boxShadow: isDark
            ? "0 10px 40px rgba(0,0,0,0.4)"
            : "0 10px 40px rgba(0,0,0,0.15)",
        }}
      >
        {/* Keyboard rows */}
        <div className="space-y-1.5">
          {/* Row 1 */}
          <div className="flex gap-1 justify-center">
            {Array.from({ length: 14 }).map((_, i) => (
              <div
                key={i}
                className={cn(
                  "h-6 rounded-sm",
                  i === 13 ? "w-12" : "w-6",
                  isDark ? "bg-[#3d3d3d]" : "bg-[#4a4a4a]"
                )}
              />
            ))}
          </div>
          {/* Row 2 */}
          <div className="flex gap-1 justify-center">
            <div className={cn("w-9 h-6 rounded-sm", isDark ? "bg-[#3d3d3d]" : "bg-[#4a4a4a]")} />
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className={cn("w-6 h-6 rounded-sm", isDark ? "bg-[#3d3d3d]" : "bg-[#4a4a4a]")}
              />
            ))}
            <div className={cn("w-9 h-6 rounded-sm", isDark ? "bg-[#3d3d3d]" : "bg-[#4a4a4a]")} />
          </div>
          {/* Row 3 */}
          <div className="flex gap-1 justify-center">
            <div className={cn("w-11 h-6 rounded-sm", isDark ? "bg-[#3d3d3d]" : "bg-[#4a4a4a]")} />
            {Array.from({ length: 11 }).map((_, i) => (
              <div
                key={i}
                className={cn("w-6 h-6 rounded-sm", isDark ? "bg-[#3d3d3d]" : "bg-[#4a4a4a]")}
              />
            ))}
            <div className={cn("w-11 h-6 rounded-sm", isDark ? "bg-[#3d3d3d]" : "bg-[#4a4a4a]")} />
          </div>
          {/* Row 4 - Space bar row */}
          <div className="flex gap-1 justify-center items-center">
            <div className={cn("w-14 h-6 rounded-sm", isDark ? "bg-[#3d3d3d]" : "bg-[#4a4a4a]")} />
            <div className={cn("w-8 h-6 rounded-sm", isDark ? "bg-[#3d3d3d]" : "bg-[#4a4a4a]")} />
            <div className={cn("flex-1 max-w-[200px] h-6 rounded-sm", isDark ? "bg-[#3d3d3d]" : "bg-[#4a4a4a]")} />
            <div className={cn("w-8 h-6 rounded-sm", isDark ? "bg-[#3d3d3d]" : "bg-[#4a4a4a]")} />
            <div className={cn("w-14 h-6 rounded-sm", isDark ? "bg-[#3d3d3d]" : "bg-[#4a4a4a]")} />
          </div>
        </div>
      </div>
    </div>
  )
}
