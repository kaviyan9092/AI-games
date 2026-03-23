"use client"

import { Gamepad2, Volume2, Sparkles, Menu, X } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-lg">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20 border border-primary/30">
                <Gamepad2 className="h-5 w-5 text-primary" />
              </div>
              <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-accent animate-pulse" />
            </div>
            <div>
              <h1 className="font-bold text-foreground">Fantasy AI</h1>
              <p className="text-xs text-muted-foreground">Game Storyboard</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <a href="#storyboard" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Storyboard
            </a>
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#demo" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Demo
            </a>
          </nav>

          {/* Feature Badges */}
          <div className="hidden md:flex items-center gap-3">
            <div className="flex items-center gap-1.5 rounded-full bg-primary/10 border border-primary/20 px-3 py-1.5">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <span className="text-xs text-primary font-medium">AI Story</span>
            </div>
            <div className="flex items-center gap-1.5 rounded-full bg-accent/10 border border-accent/20 px-3 py-1.5">
              <Volume2 className="h-3.5 w-3.5 text-accent" />
              <span className="text-xs text-accent font-medium">Voice</span>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card"
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5 text-foreground" />
            ) : (
              <Menu className="h-5 w-5 text-foreground" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={cn(
          "md:hidden overflow-hidden transition-all duration-300",
          isMobileMenuOpen ? "max-h-48 pb-4" : "max-h-0"
        )}>
          <nav className="flex flex-col gap-2">
            <a href="#storyboard" className="rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground transition-colors">
              Storyboard
            </a>
            <a href="#features" className="rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#demo" className="rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground transition-colors">
              Demo
            </a>
          </nav>
          <div className="flex items-center gap-2 mt-3">
            <div className="flex items-center gap-1.5 rounded-full bg-primary/10 border border-primary/20 px-3 py-1.5">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <span className="text-xs text-primary font-medium">AI Story</span>
            </div>
            <div className="flex items-center gap-1.5 rounded-full bg-accent/10 border border-accent/20 px-3 py-1.5">
              <Volume2 className="h-3.5 w-3.5 text-accent" />
              <span className="text-xs text-accent font-medium">Voice</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
