"use client"

import { cn } from "@/lib/utils"
import { ArrowDown, ArrowRight } from "lucide-react"

interface ConnectorArrowProps {
  direction?: "down" | "right" | "split"
  animated?: boolean
  className?: string
}

export function ConnectorArrow({
  direction = "down",
  animated = true,
  className,
}: ConnectorArrowProps) {
  if (direction === "split") {
    return (
      <div className={cn("flex items-center justify-center py-4", className)}>
        <div className="relative flex items-center gap-8">
          {/* Left Branch */}
          <div className="flex flex-col items-center">
            <div className="h-8 w-0.5 bg-gradient-to-b from-primary to-accent" />
            <div className="h-0.5 w-16 bg-accent" />
          </div>
          
          {/* Center Arrow */}
          <div className={cn(
            "flex h-8 w-8 items-center justify-center rounded-full border-2 border-primary bg-card",
            animated && "animate-pulse"
          )}>
            <ArrowDown className="h-4 w-4 text-primary" />
          </div>
          
          {/* Right Branch */}
          <div className="flex flex-col items-center">
            <div className="h-8 w-0.5 bg-gradient-to-b from-primary to-destructive" />
            <div className="h-0.5 w-16 bg-destructive" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={cn(
      "flex items-center justify-center",
      direction === "down" ? "py-4" : "px-4",
      className
    )}>
      <div className="relative">
        {/* Glow Effect */}
        <div className="absolute inset-0 blur-md bg-primary/30 rounded-full" />
        
        {/* Arrow Container */}
        <div className={cn(
          "relative flex h-10 w-10 items-center justify-center rounded-full border-2 border-primary/50 bg-card/80 backdrop-blur-sm",
          animated && "animate-bounce"
        )}>
          {direction === "down" ? (
            <ArrowDown className="h-5 w-5 text-primary" />
          ) : (
            <ArrowRight className="h-5 w-5 text-primary" />
          )}
        </div>
        
        {/* Connection Line */}
        <div className={cn(
          "absolute bg-gradient-to-b from-primary/60 to-primary/20",
          direction === "down" 
            ? "left-1/2 -translate-x-1/2 -top-4 w-0.5 h-4" 
            : "top-1/2 -translate-y-1/2 -left-4 h-0.5 w-4"
        )} />
        <div className={cn(
          "absolute bg-gradient-to-b from-primary/20 to-primary/60",
          direction === "down" 
            ? "left-1/2 -translate-x-1/2 -bottom-4 w-0.5 h-4" 
            : "top-1/2 -translate-y-1/2 -right-4 h-0.5 w-4"
        )} />
      </div>
    </div>
  )
}
