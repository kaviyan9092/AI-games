"use client"

import { Gamepad2, Sparkles, Volume2, Github, Twitter, Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/50">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20 border border-primary/30">
                <Gamepad2 className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-foreground">Fantasy AI</h3>
                <p className="text-xs text-muted-foreground">Game Storyboard</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              An interactive AI-powered fantasy game storyboard demonstrating 
              visual voice narration and branching story elements.
            </p>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5">
                <Sparkles className="h-3 w-3 text-primary" />
                <span className="text-xs text-primary">AI Powered</span>
              </div>
              <div className="flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1.5">
                <Volume2 className="h-3 w-3 text-accent" />
                <span className="text-xs text-accent">Voice UI</span>
              </div>
            </div>
          </div>

          {/* Features */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Storyboard Features</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>7 Connected Game Scenes</li>
              <li>Interactive Choice System</li>
              <li>Character Dialogue with Speech Bubbles</li>
              <li>Visual Voice/Audio Indicators</li>
              <li>Multiple Story Endings</li>
              <li>Cinematic Dark Fantasy UI</li>
            </ul>
          </div>

          {/* Visual Elements */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Voice Visual Elements</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Speaker Icons</li>
              <li>Microphone Indicators</li>
              <li>Sound Wave Animations</li>
              <li>Waveform Bars</li>
              <li>Play/Pause Controls</li>
              <li>Narration Banners</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground flex items-center gap-1">
              Made with <Heart className="h-4 w-4 text-destructive" /> for Fantasy Game Lovers
            </p>
            <div className="flex items-center gap-4">
              <a 
                href="#" 
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted hover:bg-muted-foreground/20 transition-colors"
                aria-label="GitHub"
              >
                <Github className="h-4 w-4 text-foreground" />
              </a>
              <a 
                href="#" 
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted hover:bg-muted-foreground/20 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-4 w-4 text-foreground" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
