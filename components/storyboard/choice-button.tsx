"use client"

import { cn } from "@/lib/utils"
import { ChevronRight } from "lucide-react"

interface ChoiceButtonProps {
  label: string
  description?: string
  variant?: "primary" | "danger" | "secondary"
  icon?: React.ReactNode
  isSelected?: boolean
  onClick?: () => void
}

export function ChoiceButton({
  label,
  description,
  variant = "primary",
  icon,
  isSelected = false,
  onClick,
}: ChoiceButtonProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "group relative w-full rounded-lg border-2 p-4 text-left transition-all duration-300",
        "hover:scale-[1.02] hover:shadow-lg",
        variant === "primary" && [
          "border-accent/50 bg-accent/10",
          "hover:border-accent hover:bg-accent/20 hover:shadow-accent/20",
          isSelected && "border-accent bg-accent/30 ring-2 ring-accent/50",
        ],
        variant === "danger" && [
          "border-destructive/50 bg-destructive/10",
          "hover:border-destructive hover:bg-destructive/20 hover:shadow-destructive/20",
          isSelected && "border-destructive bg-destructive/30 ring-2 ring-destructive/50",
        ],
        variant === "secondary" && [
          "border-muted-foreground/50 bg-muted/50",
          "hover:border-muted-foreground hover:bg-muted hover:shadow-muted-foreground/20",
          isSelected && "border-muted-foreground bg-muted ring-2 ring-muted-foreground/50",
        ]
      )}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {icon && (
            <div
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-full",
                variant === "primary" && "bg-accent/30 text-accent",
                variant === "danger" && "bg-destructive/30 text-destructive",
                variant === "secondary" && "bg-muted text-muted-foreground"
              )}
            >
              {icon}
            </div>
          )}
          <div>
            <div
              className={cn(
                "font-semibold",
                variant === "primary" && "text-accent",
                variant === "danger" && "text-destructive",
                variant === "secondary" && "text-foreground"
              )}
            >
              {label}
            </div>
            {description && (
              <div className="text-xs text-muted-foreground">{description}</div>
            )}
          </div>
        </div>
        <ChevronRight
          className={cn(
            "h-5 w-5 transition-transform group-hover:translate-x-1",
            variant === "primary" && "text-accent",
            variant === "danger" && "text-destructive",
            variant === "secondary" && "text-muted-foreground"
          )}
        />
      </div>

      {/* Hover Effect Line */}
      <div
        className={cn(
          "absolute bottom-0 left-0 h-0.5 w-0 transition-all duration-300 group-hover:w-full",
          variant === "primary" && "bg-accent",
          variant === "danger" && "bg-destructive",
          variant === "secondary" && "bg-muted-foreground"
        )}
      />
    </button>
  )
}
