"use client"

import { 
  Bot, 
  Volume2, 
  Mic, 
  AudioWaveform, 
  GitBranch, 
  MessageSquare, 
  Play, 
  Sparkles 
} from "lucide-react"

const features = [
  {
    icon: Bot,
    title: "AI Generated Story",
    description: "Dynamic narrative created by artificial intelligence with branching storylines",
    color: "primary",
  },
  {
    icon: Volume2,
    title: "Voice Narration",
    description: "Visual indicators showing speaker icons and sound waves for immersive storytelling",
    color: "accent",
  },
  {
    icon: Mic,
    title: "Character Dialogue",
    description: "Rich character conversations with speech bubbles and voice activity indicators",
    color: "primary",
  },
  {
    icon: AudioWaveform,
    title: "Audio Waveforms",
    description: "Animated waveform bars that visually represent voice and sound activity",
    color: "accent",
  },
  {
    icon: GitBranch,
    title: "Choice Branches",
    description: "Interactive decision points that lead to different story outcomes",
    color: "primary",
  },
  {
    icon: MessageSquare,
    title: "Connected Scenes",
    description: "Visual flow with arrows connecting story panels from start to ending",
    color: "accent",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 border border-primary/20 px-4 py-2">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm text-primary font-medium">Storyboard Features</span>
          </div>
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl text-balance">
            Visual Voice & Story Elements
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground text-pretty">
            This storyboard demonstrates how voice and audio features can be 
            visually represented in a game UI without actual audio playback.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10"
            >
              {/* Icon */}
              <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${
                feature.color === "primary" 
                  ? "bg-primary/20 text-primary" 
                  : "bg-accent/20 text-accent"
              }`}>
                <feature.icon className="h-6 w-6" />
              </div>

              {/* Content */}
              <h3 className="mb-2 font-semibold text-foreground">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>

              {/* Hover Effect */}
              <div className={`absolute bottom-0 left-0 h-1 w-0 rounded-b-xl transition-all duration-300 group-hover:w-full ${
                feature.color === "primary" ? "bg-primary" : "bg-accent"
              }`} />
            </div>
          ))}
        </div>

        {/* Note Banner */}
        <div className="mt-12 rounded-xl border border-border bg-card/50 p-6">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
            <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-accent/20">
              <Play className="h-6 w-6 text-accent" />
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-1">Visual Demo Only</h4>
              <p className="text-sm text-muted-foreground">
                Note: Voice features are represented visually with icons, waveforms, and indicators. 
                No actual audio playback is implemented - this demonstrates how voice narration 
                would appear in a game interface.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
