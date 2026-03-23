"use client"

import { cn } from "@/lib/utils"
import { Volume2, Mic, Waves, Play, Pause } from "lucide-react"
import { useState } from "react"

interface VoiceIndicatorProps {
  type?: "speaker" | "mic" | "waveform"
  label?: string
  isAnimating?: boolean
  size?: "sm" | "md" | "lg"
}

export function VoiceIndicator({
  type = "speaker",
  label,
  isAnimating = false,
  size = "md",
}: VoiceIndicatorProps) {
  const [isPlaying, setIsPlaying] = useState(isAnimating)

  const sizeClasses = {
    sm: "h-6 w-6",
    md: "h-8 w-8",
    lg: "h-10 w-10",
  }

  const iconSizes = {
    sm: "h-3 w-3",
    md: "h-4 w-4",
    lg: "h-5 w-5",
  }

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => setIsPlaying(!isPlaying)}
        className={cn(
          "relative flex items-center justify-center rounded-full bg-secondary/80 border border-border transition-all hover:bg-secondary",
          sizeClasses[size],
          isPlaying && "ring-2 ring-primary/50"
        )}
      >
        {/* Icon */}
        {type === "speaker" && <Volume2 className={cn(iconSizes[size], "text-primary")} />}
        {type === "mic" && <Mic className={cn(iconSizes[size], "text-accent")} />}
        {type === "waveform" && <Waves className={cn(iconSizes[size], "text-primary")} />}

        {/* Pulse Ring */}
        {isPlaying && (
          <>
            <span className="absolute inset-0 animate-ping rounded-full bg-primary/20" />
            <span className="absolute inset-0 animate-pulse rounded-full bg-primary/10" />
          </>
        )}
      </button>

      {/* Sound Waves */}
      {isPlaying && (
        <div className="flex items-center gap-0.5">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="w-0.5 rounded-full bg-primary animate-pulse"
              style={{
                height: `${8 + Math.sin(i * 1.2) * 8}px`,
                animationDelay: `${i * 100}ms`,
              }}
            />
          ))}
        </div>
      )}

      {label && (
        <span className="text-xs text-muted-foreground">{label}</span>
      )}

      {/* Play/Pause mini button */}
      <button
        onClick={() => setIsPlaying(!isPlaying)}
        className="flex h-5 w-5 items-center justify-center rounded bg-muted hover:bg-muted-foreground/20 transition-colors"
      >
        {isPlaying ? (
          <Pause className="h-3 w-3 text-foreground" />
        ) : (
          <Play className="h-3 w-3 text-foreground" />
        )}
      </button>
    </div>
  )
}
