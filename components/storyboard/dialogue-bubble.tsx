"use client"

import { cn } from "@/lib/utils"
import { Volume2, Mic } from "lucide-react"
import { useState } from "react"

interface DialogueBubbleProps {
  character: string
  text: string
  avatar: React.ReactNode
  side: "left" | "right"
  characterType: "hero" | "villain" | "npc"
}

export function DialogueBubble({
  character,
  text,
  avatar,
  side,
  characterType,
}: DialogueBubbleProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className={cn(
        "flex items-start gap-3",
        side === "right" && "flex-row-reverse"
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Avatar */}
      <div
        className={cn(
          "relative flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border-2",
          characterType === "hero" && "border-accent bg-accent/20",
          characterType === "villain" && "border-destructive bg-destructive/20",
          characterType === "npc" && "border-muted-foreground bg-muted"
        )}
      >
        {avatar}
        {/* Voice Indicator */}
        <div
          className={cn(
            "absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-card border border-border",
            isHovered && "animate-pulse"
          )}
        >
          <Volume2 className="h-3 w-3 text-primary" />
        </div>
      </div>

      {/* Dialogue */}
      <div
        className={cn(
          "relative max-w-xs rounded-2xl px-4 py-3",
          side === "left" && "rounded-tl-none",
          side === "right" && "rounded-tr-none",
          characterType === "hero" && "bg-accent/20 border border-accent/40",
          characterType === "villain" && "bg-destructive/20 border border-destructive/40",
          characterType === "npc" && "bg-muted border border-muted-foreground/40"
        )}
      >
        {/* Character Name */}
        <div className="flex items-center gap-2 mb-1">
          <span
            className={cn(
              "text-xs font-semibold",
              characterType === "hero" && "text-accent",
              characterType === "villain" && "text-destructive",
              characterType === "npc" && "text-muted-foreground"
            )}
          >
            {character}
          </span>
          <Mic className="h-3 w-3 text-muted-foreground" />
        </div>

        {/* Text */}
        <p className="text-sm text-foreground">{text}</p>

        {/* Sound Waves */}
        {isHovered && (
          <div className="absolute -right-6 top-1/2 -translate-y-1/2 flex gap-0.5">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className={cn(
                  "w-0.5 rounded-full bg-primary animate-pulse",
                  i === 0 && "h-3 animation-delay-100",
                  i === 1 && "h-5 animation-delay-200",
                  i === 2 && "h-2 animation-delay-300"
                )}
                style={{ animationDelay: `${i * 100}ms` }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
