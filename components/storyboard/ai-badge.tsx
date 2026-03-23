"use client"

import { cn } from "@/lib/utils"
import { Sparkles, Volume2, Bot } from "lucide-react"

interface AIBadgeProps {
  type: "story" | "voice" | "ai"
  className?: string
}

export function AIBadge({ type, className }: AIBadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium",
        "bg-primary/20 text-primary border border-primary/30",
        "animate-pulse",
        className
      )}
    >
      {type === "story" && (
        <>
          <Sparkles className="h-3 w-3" />
          <span>AI Generated Story</span>
        </>
      )}
      {type === "voice" && (
        <>
          <Volume2 className="h-3 w-3" />
          <span>Voice Narration</span>
        </>
      )}
      {type === "ai" && (
        <>
          <Bot className="h-3 w-3" />
          <span>AI Powered</span>
        </>
      )}
    </div>
  )
}
