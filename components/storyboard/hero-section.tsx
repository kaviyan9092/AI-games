"use client"

import { Play, Sparkles, Volume2, Bot, ArrowDown, Mic, AudioWaveform } from "lucide-react"
import { AIBadge } from "./ai-badge"

interface HeroSectionProps {
  onStartDemo: () => void
}

export function HeroSection({ onStartDemo }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-64 w-64 rounded-full bg-primary/5 blur-2xl" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 text-center">
        {/* Badge Row */}
        <div className="mb-6 flex flex-wrap items-center justify-center gap-3">
          <AIBadge type="ai" />
          <AIBadge type="story" />
          <AIBadge type="voice" />
        </div>

        {/* Main Title */}
        <h1 className="mb-4 text-4xl font-bold text-foreground md:text-5xl lg:text-6xl text-balance">
          <span className="bg-gradient-to-r from-primary via-foreground to-accent bg-clip-text text-transparent">
            Fantasy AI Game
          </span>
          <br />
          <span className="text-foreground">Storyboard</span>
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground text-pretty">
          Experience an interactive AI-powered fantasy adventure with connected scenes, 
          branching choices, character dialogue, and visual voice narration indicators.
        </p>

        {/* Feature Pills */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-4">
          <div className="flex items-center gap-2 rounded-full bg-card border border-border px-4 py-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/20">
              <Bot className="h-3.5 w-3.5 text-primary" />
            </div>
            <span className="text-sm text-foreground">AI Generated Story</span>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-card border border-border px-4 py-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-accent/20">
              <Volume2 className="h-3.5 w-3.5 text-accent" />
            </div>
            <span className="text-sm text-foreground">Voice Narration</span>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-card border border-border px-4 py-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/20">
              <Mic className="h-3.5 w-3.5 text-primary" />
            </div>
            <span className="text-sm text-foreground">Character Dialogue</span>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-card border border-border px-4 py-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-accent/20">
              <AudioWaveform className="h-3.5 w-3.5 text-accent" />
            </div>
            <span className="text-sm text-foreground">Audio Indicators</span>
          </div>
        </div>

        {/* CTA Button */}
        <button
          onClick={onStartDemo}
          className="group relative inline-flex items-center gap-3 rounded-xl border-2 border-primary bg-primary/10 px-8 py-4 font-bold text-primary transition-all hover:bg-primary hover:text-primary-foreground hover:scale-105 hover:shadow-xl hover:shadow-primary/30"
        >
          <Play className="h-6 w-6 transition-transform group-hover:scale-110" />
          <span className="text-lg">Explore the Storyboard</span>
          <Sparkles className="h-5 w-5 animate-pulse" />
        </button>

        {/* Scroll Indicator */}
        <div className="mt-12 flex flex-col items-center gap-2">
          <span className="text-xs text-muted-foreground">Scroll to explore</span>
          <ArrowDown className="h-5 w-5 text-primary animate-bounce" />
        </div>
      </div>
    </section>
  )
}
