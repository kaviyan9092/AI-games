"use client"

import { cn } from "@/lib/utils"
import { Volume2, Mic, Play, Pause } from "lucide-react"
import { useState } from "react"

interface SceneCardProps {
  title: string
  sceneNumber: number
  children: React.ReactNode
  hasVoice?: boolean
  isActive?: boolean
  className?: string
}

export function SceneCard({
  title,
  sceneNumber,
  children,
  hasVoice = false,
  isActive = false,
  className,
}: SceneCardProps) {
  const [isPlaying, setIsPlaying] = useState(false)

  return (
    <div
      className={cn(
        "relative rounded-xl border border-border bg-card p-4 transition-all duration-300",
        isActive && "ring-2 ring-primary shadow-lg shadow-primary/20",
        className
      )}
    >
      {/* Scene Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
            {sceneNumber}
          </span>
          <h3 className="font-semibold text-foreground">{title}</h3>
        </div>
        
        {/* Voice Indicators */}
        {hasVoice && (
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center gap-1 rounded-full bg-secondary px-2 py-1 text-xs text-secondary-foreground hover:bg-secondary/80 transition-colors"
            >
              {isPlaying ? (
                <Pause className="h-3 w-3" />
              ) : (
                <Play className="h-3 w-3" />
              )}
              <Volume2 className="h-3 w-3" />
            </button>
            <div className="flex items-center gap-0.5">
              <Mic className="h-3 w-3 text-accent" />
              <div className="flex gap-0.5">
                {[...Array(4)].map((_, i) => (
                  <div
                    key={i}
                    className={cn(
                      "w-0.5 rounded-full bg-accent transition-all",
                      isPlaying ? "animate-pulse" : "",
                      i === 0 && "h-2",
                      i === 1 && "h-3",
                      i === 2 && "h-4",
                      i === 3 && "h-2"
                    )}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Scene Content */}
      <div className="relative overflow-hidden rounded-lg">
        {children}
      </div>
    </div>
  )
}
