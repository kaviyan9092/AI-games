"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { 
  Swords, Shield, Skull, Heart, Zap, Volume2, VolumeX, Mic, Play, Pause, 
  RotateCcw, Crown, Sparkles, Eye, Moon, TreesIcon, CloudFog,
  Footprints, Trophy, Home, Star, Flame, ChevronRight, MessageSquare, Settings2
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { useSpeech } from "@/hooks/use-speech"
import ThreeHeroEnemyScene from "./ThreeHeroEnemyScene"
import CartoonHeroImage from "./CartoonHeroImage"

// Game Types
type GameScene = "title" | "intro" | "forest" | "encounter" | "choice" | "battle" | "dialogue" | "victory" | "escape" | "gameover"
type BattleAction = "attack" | "defend" | "special" | null

interface Character {
  name: string
  hp: number
  maxHp: number
  attack: number
  defense: number
  special: number
  avatar: "hero" | "enemy"
}

// Voice Waveform Component with dynamic animation
function VoiceWaveform({ isActive, size = "md" }: { isActive: boolean; size?: "sm" | "md" | "lg" }) {
  const heights = size === "sm" ? [4, 8, 6, 10, 4] : size === "lg" ? [8, 16, 12, 20, 8] : [6, 12, 9, 15, 6]
  const [animatedHeights, setAnimatedHeights] = useState(heights.map(h => h / 2))

  useEffect(() => {
    if (!isActive) {
      setAnimatedHeights(heights.map(h => h / 2))
      return
    }

    const interval = setInterval(() => {
      setAnimatedHeights(heights.map(h => {
        const variation = Math.random() * 0.6 + 0.4
        return Math.round(h * variation)
      }))
    }, 100)

    return () => clearInterval(interval)
  }, [isActive])

  return (
    <div className="flex items-end gap-0.5">
      {animatedHeights.map((h, i) => (
        <div
          key={i}
          className={cn(
            "w-1 rounded-full bg-primary transition-all duration-100",
            !isActive && "opacity-40"
          )}
          style={{ height: `${h}px` }}
        />
      ))}
    </div>
  )
}

// Voice Indicator Badge
function VoiceBadge({ type, label, isActive = true }: { type: "speaker" | "mic"; label?: string; isActive?: boolean }) {
  return (
    <div className={cn(
      "inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium border transition-all",
      isActive 
        ? "bg-primary/20 border-primary/40 text-primary" 
        : "bg-muted border-border text-muted-foreground"
    )}>
      {type === "speaker" ? (
        <Volume2 className={cn("h-4 w-4", isActive && "animate-pulse")} />
      ) : (
        <Mic className={cn("h-4 w-4", isActive && "animate-pulse")} />
      )}
      {label && <span>{label}</span>}
      <VoiceWaveform isActive={isActive} size="sm" />
    </div>
  )
}

// Dialogue Box Component with Text-to-Speech
function DialogueBox({ 
  speaker, 
  text, 
  isHero,
  onContinue,
  showContinue = true,
  voiceEnabled = true,
  isSpeaking = false,
  onSpeak
}: { 
  speaker: string
  text: string
  isHero: boolean
  onContinue?: () => void
  showContinue?: boolean
  voiceEnabled?: boolean
  isSpeaking?: boolean
  onSpeak?: (text: string) => void
}) {
  const [displayedText, setDisplayedText] = useState("")
  const [isTyping, setIsTyping] = useState(true)
  const hasSpoken = useRef(false)

  useEffect(() => {
    setDisplayedText("")
    setIsTyping(true)
    hasSpoken.current = false
    let i = 0
    const interval = setInterval(() => {
      if (i < text.length) {
        setDisplayedText(text.slice(0, i + 1))
        i++
      } else {
        setIsTyping(false)
        clearInterval(interval)
      }
    }, 30)
    return () => clearInterval(interval)
  }, [text])

  // Trigger speech when text starts
  useEffect(() => {
    if (voiceEnabled && onSpeak && !hasSpoken.current && text) {
      hasSpoken.current = true
      onSpeak(text)
    }
  }, [text, voiceEnabled, onSpeak])

  return (
    <div className={cn(
      "relative rounded-xl border-2 p-4 backdrop-blur-sm",
      isHero 
        ? "bg-accent/10 border-accent/40" 
        : "bg-destructive/10 border-destructive/40"
    )}>
      {/* Speaker Header */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className={cn(
            "flex h-8 w-8 items-center justify-center rounded-full",
            isHero ? "bg-accent/30" : "bg-destructive/30"
          )}>
            {isHero ? (
              <Shield className="h-4 w-4 text-accent" />
            ) : (
              <Skull className="h-4 w-4 text-destructive" />
            )}
          </div>
          <span className={cn(
            "font-bold text-sm",
            isHero ? "text-accent" : "text-destructive"
          )}>{speaker}</span>
        </div>
        <VoiceBadge type="speaker" isActive={isSpeaking || isTyping} />
      </div>
      
      {/* Dialogue Text */}
      <p className="text-foreground leading-relaxed min-h-[3rem]">
        {displayedText}
        {isTyping && <span className="animate-pulse">|</span>}
      </p>

      {/* Continue Button */}
      {showContinue && !isTyping && onContinue && (
        <button 
          onClick={onContinue}
          className="mt-3 flex items-center gap-1 text-sm text-primary hover:text-primary/80 transition-colors"
        >
          <span>Continue</span>
          <ChevronRight className="h-4 w-4 animate-pulse" />
        </button>
      )}
    </div>
  )
}

// Health Bar Component
function HealthBar({ current, max, label, color }: { current: number; max: number; label: string; color: "hero" | "enemy" }) {
  const percentage = Math.max(0, (current / max) * 100)
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-xs">
        <span className={cn(
          "font-bold",
          color === "hero" ? "text-accent" : "text-destructive"
        )}>{label}</span>
        <span className="text-muted-foreground">{current}/{max}</span>
      </div>
      <div className="h-3 w-full rounded-full bg-muted overflow-hidden border border-border">
        <div 
          className={cn(
            "h-full rounded-full transition-all duration-500",
            color === "hero" ? "bg-accent" : "bg-destructive",
            percentage < 30 && "animate-pulse"
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

// Scene Connector Arrow
function SceneConnector() {
  return (
    <div className="flex flex-col items-center py-4">
      <div className="h-8 w-0.5 bg-gradient-to-b from-primary to-primary/50" />
      <div className="flex h-6 w-6 items-center justify-center rounded-full border border-primary bg-card">
        <ChevronRight className="h-3 w-3 text-primary rotate-90" />
      </div>
      <div className="h-8 w-0.5 bg-gradient-to-b from-primary/50 to-primary/20" />
    </div>
  )
}

// Main Game Component
export function GameEngine() {
  const [scene, setScene] = useState<GameScene>("title")
  const [dialogueIndex, setDialogueIndex] = useState(0)
  const [isVoiceActive, setIsVoiceActive] = useState(true)
  const [battleAction, setBattleAction] = useState<BattleAction>(null)
  const [battleTurn, setBattleTurn] = useState(0)
  const [showBattleResult, setShowBattleResult] = useState(false)
  const [showVoiceSettings, setShowVoiceSettings] = useState(false)
  
  // Text-to-Speech hook
  const { 
    speak, 
    stop, 
    pause, 
    resume, 
    isSpeaking, 
    isPaused, 
    isSupported, 
    voices, 
    setVoice, 
    currentVoice 
  } = useSpeech({ rate: 0.9, pitch: 1.0 })

  // Speak text when voice is active
  const handleSpeak = useCallback((text: string) => {
    if (isVoiceActive && isSupported) {
      speak(text)
    }
  }, [isVoiceActive, isSupported, speak])

  // Toggle voice on/off
  const toggleVoice = useCallback(() => {
    if (isVoiceActive) {
      stop()
    }
    setIsVoiceActive(!isVoiceActive)
  }, [isVoiceActive, stop])
  
  const [hero, setHero] = useState<Character>({
    name: "Aethon",
    hp: 100,
    maxHp: 100,
    attack: 25,
    defense: 15,
    special: 40,
    avatar: "hero"
  })

  const [enemy, setEnemy] = useState<Character>({
    name: "Shadow Beast",
    hp: 80,
    maxHp: 80,
    attack: 20,
    defense: 10,
    special: 35,
    avatar: "enemy"
  })

  const introDialogues = [
    { speaker: "Narrator", text: "In the realm of Eldoria, darkness has spread across the ancient forests. A lone hero rises to face the evil that lurks within...", isHero: true },
    { speaker: "Aethon", text: "I've traveled far to reach this cursed place. The villagers spoke of a terrible creature that haunts these woods.", isHero: true },
    { speaker: "Narrator", text: "As you venture deeper into the forest, the trees grow twisted and the air becomes cold. Something watches from the shadows...", isHero: true }
  ]

  const encounterDialogues = [
    { speaker: "Shadow Beast", text: "WHO DARES ENTER MY DOMAIN? Another foolish mortal seeking glory?", isHero: false },
    { speaker: "Aethon", text: "I am Aethon, protector of Eldoria! Your reign of terror ends tonight, creature!", isHero: true },
    { speaker: "Shadow Beast", text: "Brave words... but words alone cannot defeat me. Prepare yourself!", isHero: false }
  ]

  const victoryDialogues = [
    { speaker: "Shadow Beast", text: "Impossible... How could a mere mortal possess such power?", isHero: false },
    { speaker: "Aethon", text: "It is not power alone that defines a hero, but the courage to face darkness!", isHero: true },
    { speaker: "Narrator", text: "With the Shadow Beast defeated, light returns to the forest. The people of Eldoria are saved. Your legend will be sung for generations.", isHero: true }
  ]

  const handleBattleAction = useCallback((action: BattleAction) => {
    if (!action || showBattleResult) return
    setBattleAction(action)
    
    let damage = 0
    switch (action) {
      case "attack":
        damage = hero.attack - enemy.defense / 2
        break
      case "special":
        damage = hero.special
        break
      case "defend":
        damage = hero.attack / 2
        break
    }

    // Apply damage to enemy
    setEnemy(prev => ({
      ...prev,
      hp: Math.max(0, prev.hp - damage)
    }))

    // Enemy counter-attack after delay
    setTimeout(() => {
      if (action !== "defend") {
        const enemyDamage = Math.max(5, enemy.attack - hero.defense / 2)
        setHero(prev => ({
          ...prev,
          hp: Math.max(0, prev.hp - enemyDamage)
        }))
      }
      setBattleTurn(prev => prev + 1)
      setBattleAction(null)
    }, 1000)
  }, [hero, enemy, showBattleResult])

  // Check battle end conditions
  useEffect(() => {
    if (scene === "battle") {
      if (enemy.hp <= 0) {
        setShowBattleResult(true)
        setTimeout(() => {
          setScene("victory")
          setDialogueIndex(0)
        }, 2000)
      } else if (hero.hp <= 0) {
        setShowBattleResult(true)
        setTimeout(() => setScene("gameover"), 2000)
      }
    }
  }, [hero.hp, enemy.hp, scene])

  const resetGame = () => {
    stop() // Stop any ongoing speech
    setScene("title")
    setDialogueIndex(0)
    setBattleTurn(0)
    setShowBattleResult(false)
    setBattleAction(null)
    setHero(prev => ({ ...prev, hp: prev.maxHp }))
    setEnemy(prev => ({ ...prev, hp: prev.maxHp }))
  }

  const nextDialogue = () => {
    stop() // Stop current speech before moving to next
    if (scene === "intro") {
      if (dialogueIndex < introDialogues.length - 1) {
        setDialogueIndex(prev => prev + 1)
      } else {
        setScene("encounter")
        setDialogueIndex(0)
      }
    } else if (scene === "encounter") {
      if (dialogueIndex < encounterDialogues.length - 1) {
        setDialogueIndex(prev => prev + 1)
      } else {
        setScene("choice")
      }
    } else if (scene === "victory") {
      if (dialogueIndex < victoryDialogues.length - 1) {
        setDialogueIndex(prev => prev + 1)
      }
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Game Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20 border border-primary/40">
              <Sparkles className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="font-bold text-foreground">Shadow Quest</h1>
              <p className="text-xs text-muted-foreground">AI Fantasy Adventure</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            {/* Voice Toggle */}
            <button
              onClick={toggleVoice}
              className={cn(
                "flex items-center gap-2 rounded-full px-3 py-1.5 text-sm border transition-all",
                isVoiceActive 
                  ? "bg-primary/20 border-primary/40 text-primary" 
                  : "bg-muted border-border text-muted-foreground"
              )}
            >
              {isVoiceActive ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4 opacity-50" />}
              <span className="hidden sm:inline">{isVoiceActive ? "Voice On" : "Voice Off"}</span>
              <VoiceWaveform isActive={isVoiceActive && isSpeaking} size="sm" />
            </button>

            {/* Play/Pause Button (when speaking) */}
            {isVoiceActive && isSpeaking && (
              <button
                onClick={isPaused ? resume : pause}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-primary/40 bg-primary/20 text-primary transition-all hover:bg-primary/30"
              >
                {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              </button>
            )}

            {/* Voice Settings */}
            <div className="relative">
              <button
                onClick={() => setShowVoiceSettings(!showVoiceSettings)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-all hover:text-foreground hover:border-primary/40"
              >
                <Settings2 className="h-4 w-4" />
              </button>
              
              {showVoiceSettings && (
                <div className="absolute right-0 top-10 z-50 w-64 rounded-lg border border-border bg-card p-4 shadow-xl">
                  <h4 className="text-sm font-medium text-foreground mb-3">Voice Settings</h4>
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs text-muted-foreground mb-1 block">Select Voice</label>
                      <select
                        value={currentVoice?.name || ""}
                        onChange={(e) => setVoice(e.target.value)}
                        className="w-full rounded-md border border-border bg-input px-2 py-1.5 text-sm text-foreground"
                      >
                        {voices.filter(v => v.lang.startsWith("en")).map((voice) => (
                          <option key={voice.name} value={voice.name}>
                            {voice.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Status:</span>
                      <span className={cn(
                        "font-medium",
                        isSupported ? "text-accent" : "text-destructive"
                      )}>
                        {isSupported ? "Supported" : "Not Supported"}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            <Button variant="outline" size="sm" onClick={resetGame}>
              <RotateCcw className="h-4 w-4 mr-1" />
              <span className="hidden sm:inline">Restart</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-8">
        {/* Scene: Title */}
        {scene === "title" && (
          <div className="space-y-6">
            <div className="relative aspect-video rounded-2xl border-2 border-primary/30 bg-gradient-to-br from-secondary via-muted to-card overflow-hidden">
              {/* Stars */}
              <div className="absolute inset-0">
                {[12, 25, 8, 42, 67, 15, 88, 33, 55, 78, 5, 92].map((pos, i) => (
                  <div
                    key={i}
                    className="absolute h-1 w-1 rounded-full bg-foreground/40 animate-pulse"
                    style={{
                      top: `${(pos * 0.5) % 50}%`,
                      left: `${pos}%`,
                      animationDelay: `${(i * 0.25)}s`,
                    }}
                  />
                ))}
              </div>
              
              {/* Moon */}
              <div className="absolute top-8 right-12">
                <Moon className="h-16 w-16 text-foreground/20" />
              </div>
              
              {/* Forest */}
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-center pb-2">
                <div className="flex gap-3">
                  {[55, 70, 60, 80, 65, 75, 58, 72, 62].map((size, i) => (
                    <TreesIcon 
                      key={i} 
                      className="text-accent/50"
                      style={{ 
                        height: `${size}px`,
                        width: `${size}px`,
                      }}
                    />
                  ))}
                </div>
              </div>
              
              {/* Fog */}
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-card via-card/50 to-transparent" />
              
              {/* Title Glow */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-64 w-64 rounded-full bg-primary/20 blur-3xl animate-pulse" />
              </div>
              
              {/* Title Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                <div className="mb-4 flex items-center gap-2">
                  <Sparkles className="h-6 w-6 text-primary animate-pulse" />
                  <span className="text-sm text-primary font-medium">AI-Powered Fantasy Game</span>
                  <Sparkles className="h-6 w-6 text-primary animate-pulse" />
                </div>
                
                <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-2 tracking-tight">
                  SHADOW QUEST
                </h1>
                <p className="text-muted-foreground mb-8 max-w-md">
                  An epic adventure awaits. Face the darkness and become a legend.
                </p>
                
                <Button 
                  size="lg"
                  onClick={() => setScene("intro")}
                  className="group relative px-8 py-6 text-lg font-bold shadow-xl shadow-primary/30"
                >
                  <Play className="h-6 w-6 mr-2 transition-transform group-hover:scale-110" />
                  START ADVENTURE
                  <Sparkles className="h-5 w-5 ml-2 animate-pulse" />
                </Button>
              </div>
              
              {/* Voice Indicator */}
              <div className="absolute bottom-4 right-4">
                <VoiceBadge type="speaker" label="Narration Ready" isActive={isVoiceActive} />
              </div>
              
              {/* Scene Label */}
              <div className="absolute top-4 left-4 flex items-center gap-2 rounded-lg bg-card/80 backdrop-blur-sm border border-border px-3 py-1.5">
                <div className="flex h-5 w-5 items-center justify-center rounded bg-primary text-xs font-bold text-primary-foreground">1</div>
                <span className="text-sm font-medium text-foreground">TITLE SCREEN</span>
              </div>
            </div>
          </div>
        )}

        {/* Scene: Intro */}
        {scene === "intro" && (
          <div className="space-y-6">
            <div className="relative aspect-video rounded-2xl border-2 border-accent/30 bg-gradient-to-br from-accent/10 via-muted to-secondary overflow-hidden">
              {/* Scene Visual */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  <Shield className="h-32 w-32 text-accent/30" />
                  <Sparkles className="absolute top-0 right-0 h-8 w-8 text-primary animate-pulse" />
                </div>
              </div>
              
              {/* Scene Label */}
              <div className="absolute top-4 left-4 flex items-center gap-2 rounded-lg bg-card/80 backdrop-blur-sm border border-border px-3 py-1.5">
                <div className="flex h-5 w-5 items-center justify-center rounded bg-accent text-xs font-bold text-accent-foreground">2</div>
                <span className="text-sm font-medium text-foreground">STORY INTRO</span>
              </div>
              
              {/* Voice Active */}
              <div className="absolute top-4 right-4">
                <VoiceBadge type="speaker" isActive={isVoiceActive} />
              </div>
            </div>

            <DialogueBox 
              speaker={introDialogues[dialogueIndex].speaker}
              text={introDialogues[dialogueIndex].text}
              isHero={introDialogues[dialogueIndex].isHero}
              onContinue={nextDialogue}
              voiceEnabled={isVoiceActive}
              isSpeaking={isSpeaking}
              onSpeak={handleSpeak}
            />

            <SceneConnector />
          </div>
        )}

        {/* Scene: Encounter */}
        {scene === "encounter" && (
          <div className="space-y-6">
            <div className="relative aspect-video rounded-2xl border-2 border-destructive/30 bg-gradient-to-br from-destructive/10 via-muted to-card overflow-hidden">
              {/* Dark Atmosphere */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-card/30 to-card/60" />
              
              {/* Fog */}
              <CloudFog className="absolute top-6 left-1/4 h-10 w-10 text-muted-foreground/20 animate-pulse" />
              <CloudFog className="absolute top-10 right-1/3 h-8 w-8 text-muted-foreground/15 animate-pulse" style={{ animationDelay: '0.5s' }} />
              
              {/* Monster */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  <Skull className="h-36 w-36 text-destructive/60 animate-pulse" />
                  <Eye className="absolute top-8 left-8 h-5 w-5 text-destructive animate-ping" />
                  <Eye className="absolute top-8 right-8 h-5 w-5 text-destructive animate-ping" style={{ animationDelay: '0.2s' }} />
                  <div className="absolute inset-0 -z-10 rounded-full bg-destructive/20 blur-3xl scale-150" />
                </div>
              </div>
              
              {/* Scene Label */}
              <div className="absolute top-4 left-4 flex items-center gap-2 rounded-lg bg-card/80 backdrop-blur-sm border border-border px-3 py-1.5">
                <div className="flex h-5 w-5 items-center justify-center rounded bg-destructive text-xs font-bold text-destructive-foreground">3</div>
                <span className="text-sm font-medium text-foreground">ENEMY ENCOUNTER</span>
              </div>
              
              <div className="absolute top-4 right-4">
                <VoiceBadge type="speaker" isActive={isVoiceActive && isSpeaking} />
              </div>
            </div>

            <DialogueBox 
              speaker={encounterDialogues[dialogueIndex].speaker}
              text={encounterDialogues[dialogueIndex].text}
              isHero={encounterDialogues[dialogueIndex].isHero}
              onContinue={nextDialogue}
              voiceEnabled={isVoiceActive}
              isSpeaking={isSpeaking}
              onSpeak={handleSpeak}
            />

            <SceneConnector />
          </div>
        )}

        {/* Scene: Choice */}
        {scene === "choice" && (
          <div className="space-y-6">
            <div className="rounded-2xl border-2 border-primary/30 bg-gradient-to-br from-muted to-secondary p-6">
              {/* Scene Label */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2 rounded-lg bg-card/80 border border-border px-3 py-1.5">
                  <div className="flex h-5 w-5 items-center justify-center rounded bg-primary text-xs font-bold text-primary-foreground">4</div>
                  <span className="text-sm font-medium text-foreground">CHOICE SCREEN</span>
                </div>
                <VoiceBadge type="mic" label="Choose" isActive={isVoiceActive} />
              </div>

              <div className="text-center mb-6">
                <h3 className="text-xl font-bold text-foreground mb-2">What will you do?</h3>
                <p className="text-muted-foreground">The Shadow Beast blocks your path. Make your choice wisely...</p>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <button 
                  onClick={() => setScene("battle")}
                  className="group relative flex flex-col items-center gap-3 rounded-xl border-2 border-accent bg-accent/10 p-6 transition-all hover:scale-105 hover:bg-accent/20 hover:border-accent/80"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/30 group-hover:bg-accent/40 transition-colors">
                    <Swords className="h-8 w-8 text-accent" />
                  </div>
                  <span className="text-lg font-bold text-accent">FIGHT</span>
                  <span className="text-sm text-muted-foreground text-center">Face the creature with courage and steel</span>
                  <Volume2 className="absolute top-3 right-3 h-4 w-4 text-accent/60" />
                </button>

                <button 
                  onClick={() => setScene("escape")}
                  className="group relative flex flex-col items-center gap-3 rounded-xl border-2 border-destructive bg-destructive/10 p-6 transition-all hover:scale-105 hover:bg-destructive/20 hover:border-destructive/80"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-destructive/30 group-hover:bg-destructive/40 transition-colors">
                    <Footprints className="h-8 w-8 text-destructive" />
                  </div>
                  <span className="text-lg font-bold text-destructive">RUN AWAY</span>
                  <span className="text-sm text-muted-foreground text-center">Escape while you still have the chance</span>
                  <Volume2 className="absolute top-3 right-3 h-4 w-4 text-destructive/60" />
                </button>
              </div>
            </div>

            <SceneConnector />
          </div>
        )}

        {/* Scene: Battle */}
        {scene === "battle" && (
          <div className="space-y-6">
            <div className="rounded-2xl border-2 border-primary/30 bg-gradient-to-br from-destructive/5 via-muted to-accent/5 p-6">
              {/* Battle Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2 rounded-lg bg-card/80 border border-border px-3 py-1.5">
                  <div className="flex h-5 w-5 items-center justify-center rounded bg-destructive text-xs font-bold text-destructive-foreground">5</div>
                  <span className="text-sm font-medium text-foreground">BATTLE SCENE</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Turn {battleTurn + 1}</span>
                  <VoiceBadge type="speaker" isActive={isVoiceActive && battleAction !== null} />
                </div>
              </div>

              {/* Battle Arena */}
              <div className="relative rounded-xl bg-gradient-to-br from-secondary to-muted p-6 mb-6 overflow-hidden">
                {/* Battle Effects */}
                {battleAction && (
                  <div className="absolute inset-0 pointer-events-none">
                    <Zap className="absolute top-1/4 left-1/3 h-8 w-8 text-primary animate-ping" />
                    <Star className="absolute bottom-1/3 right-1/4 h-6 w-6 text-accent animate-pulse" />
                  </div>
                )}

                <div className="flex items-center justify-around">
                  {/* Hero */}
                  <div className="flex flex-col items-center space-y-3">
                    <div className={cn(
                      "relative flex h-24 w-24 items-center justify-center rounded-full border-4 transition-all",
                      "bg-accent/20 border-accent",
                      battleAction === "attack" && "scale-110 animate-pulse",
                      battleAction === "defend" && "ring-4 ring-accent/50"
                    )}>
                      <Shield className="h-12 w-12 text-accent" />
                      {battleAction === "attack" && (
                        <Swords className="absolute -top-2 -right-2 h-8 w-8 text-primary animate-bounce" />
                      )}
                      {battleAction === "special" && (
                        <Sparkles className="absolute -top-2 -right-2 h-8 w-8 text-primary animate-spin" />
                      )}
                    </div>
                    <span className="font-bold text-accent">{hero.name}</span>
                    <div className="w-32">
                      <HealthBar current={hero.hp} max={hero.maxHp} label="HP" color="hero" />
                    </div>
                  </div>

                  {/* VS */}
                  <div className="flex flex-col items-center">
                    <Flame className="h-10 w-10 text-destructive animate-pulse" />
                    <span className="text-2xl font-bold text-foreground mt-2">VS</span>
                  </div>

                  {/* Enemy */}
                  <div className="flex flex-col items-center space-y-3">
                    <div className={cn(
                      "relative flex h-24 w-24 items-center justify-center rounded-full border-4 transition-all",
                      "bg-destructive/20 border-destructive",
                      battleAction && "animate-pulse"
                    )}>
                      <Skull className="h-12 w-12 text-destructive" />
                    </div>
                    <span className="font-bold text-destructive">{enemy.name}</span>
                    <div className="w-32">
                      <HealthBar current={enemy.hp} max={enemy.maxHp} label="HP" color="enemy" />
                    </div>
                  </div>
                </div>

                {/* Battle Result Overlay */}
                {showBattleResult && (
                  <div className="absolute inset-0 flex items-center justify-center bg-card/80 backdrop-blur-sm">
                    <div className="text-center">
                      {enemy.hp <= 0 ? (
                        <>
                          <Trophy className="h-16 w-16 text-primary mx-auto mb-2 animate-bounce" />
                          <span className="text-2xl font-bold text-primary">VICTORY!</span>
                        </>
                      ) : (
                        <>
                          <Skull className="h-16 w-16 text-destructive mx-auto mb-2" />
                          <span className="text-2xl font-bold text-destructive">DEFEATED</span>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Battle Actions */}
              {!showBattleResult && (
                <div className="grid grid-cols-3 gap-3">
                  <button
                    onClick={() => handleBattleAction("attack")}
                    disabled={battleAction !== null}
                    className={cn(
                      "flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition-all",
                      "border-accent bg-accent/10 hover:bg-accent/20 disabled:opacity-50"
                    )}
                  >
                    <Swords className="h-6 w-6 text-accent" />
                    <span className="font-bold text-accent">Attack</span>
                    <span className="text-xs text-muted-foreground">{hero.attack} DMG</span>
                  </button>

                  <button
                    onClick={() => handleBattleAction("defend")}
                    disabled={battleAction !== null}
                    className={cn(
                      "flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition-all",
                      "border-primary bg-primary/10 hover:bg-primary/20 disabled:opacity-50"
                    )}
                  >
                    <Shield className="h-6 w-6 text-primary" />
                    <span className="font-bold text-primary">Defend</span>
                    <span className="text-xs text-muted-foreground">Block</span>
                  </button>

                  <button
                    onClick={() => handleBattleAction("special")}
                    disabled={battleAction !== null}
                    className={cn(
                      "flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition-all",
                      "border-chart-4 bg-chart-4/10 hover:bg-chart-4/20 disabled:opacity-50"
                    )}
                  >
                    <Zap className="h-6 w-6 text-chart-4" />
                    <span className="font-bold text-chart-4">Special</span>
                    <span className="text-xs text-muted-foreground">{hero.special} DMG</span>
                  </button>
                </div>
              )}
            </div>

            <SceneConnector />
          </div>
        )}

        {/* Scene: Victory */}
        {scene === "victory" && (
          <div className="space-y-6">
            <div className="relative aspect-video rounded-2xl border-2 border-primary/50 bg-gradient-to-br from-primary/20 via-accent/10 to-muted overflow-hidden">
              {/* Celebration Effects */}
              <div className="absolute inset-0">
                {[10, 25, 45, 65, 80, 15, 35, 55, 75, 90, 5, 50, 70, 30, 85].map((pos, i) => (
                  <Sparkles
                    key={i}
                    className="absolute h-4 w-4 text-primary animate-pulse"
                    style={{
                      top: `${(pos + i * 3) % 100}%`,
                      left: `${pos}%`,
                      animationDelay: `${i * 0.15}s`,
                    }}
                  />
                ))}
              </div>

              {/* Victory Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <Crown className="h-20 w-20 text-primary mb-4 animate-bounce" />
                <h2 className="text-4xl font-bold text-primary mb-2">VICTORY!</h2>
                <p className="text-muted-foreground">The Shadow Beast has been defeated!</p>
              </div>

              {/* Scene Label */}
              <div className="absolute top-4 left-4 flex items-center gap-2 rounded-lg bg-card/80 backdrop-blur-sm border border-border px-3 py-1.5">
                <div className="flex h-5 w-5 items-center justify-center rounded bg-primary text-xs font-bold text-primary-foreground">6</div>
                <span className="text-sm font-medium text-foreground">VICTORY SCENE</span>
              </div>

              <div className="absolute top-4 right-4">
                <VoiceBadge type="speaker" isActive={isVoiceActive && isSpeaking} />
              </div>
            </div>

            <DialogueBox 
              speaker={victoryDialogues[dialogueIndex].speaker}
              text={victoryDialogues[dialogueIndex].text}
              isHero={victoryDialogues[dialogueIndex].isHero}
              onContinue={dialogueIndex < victoryDialogues.length - 1 ? nextDialogue : undefined}
              showContinue={dialogueIndex < victoryDialogues.length - 1}
              voiceEnabled={isVoiceActive}
              isSpeaking={isSpeaking}
              onSpeak={handleSpeak}
            />

            {dialogueIndex === victoryDialogues.length - 1 && (
              <div className="flex justify-center">
                <Button size="lg" onClick={resetGame} className="gap-2">
                  <RotateCcw className="h-5 w-5" />
                  Play Again
                </Button>
              </div>
            )}
          </div>
        )}

        {/* Scene: Escape */}
        {scene === "escape" && (
          <div className="space-y-6">
            <div className="relative aspect-video rounded-2xl border-2 border-accent/30 bg-gradient-to-br from-muted via-secondary to-card overflow-hidden">
              {/* Running Effect */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  <Home className="h-32 w-32 text-accent/40" />
                  <Footprints className="absolute -bottom-4 left-1/2 -translate-x-1/2 h-10 w-10 text-accent animate-bounce" />
                </div>
              </div>

              {/* Scene Label */}
              <div className="absolute top-4 left-4 flex items-center gap-2 rounded-lg bg-card/80 backdrop-blur-sm border border-border px-3 py-1.5">
                <div className="flex h-5 w-5 items-center justify-center rounded bg-accent text-xs font-bold text-accent-foreground">6</div>
                <span className="text-sm font-medium text-foreground">ESCAPE SCENE</span>
              </div>

              <div className="absolute top-4 right-4">
                <VoiceBadge type="speaker" isActive={isVoiceActive && isSpeaking} />
              </div>
            </div>

            <DialogueBox 
              speaker="Narrator"
              text="You flee through the forest, heart pounding. The creature's roar echoes behind you, but you don't look back. You've survived... for now. But the Shadow Beast still haunts the forest, waiting for another challenger."
              isHero={true}
              showContinue={false}
              voiceEnabled={isVoiceActive}
              isSpeaking={isSpeaking}
              onSpeak={handleSpeak}
            />

            <div className="flex justify-center">
              <Button size="lg" onClick={resetGame} className="gap-2">
                <RotateCcw className="h-5 w-5" />
                Try Again (Fight Path)
              </Button>
            </div>
          </div>
        )}

        {/* Scene: Game Over */}
        {scene === "gameover" && (
          <div className="space-y-6">
            <div className="relative aspect-video rounded-2xl border-2 border-destructive/50 bg-gradient-to-br from-destructive/20 via-muted to-card overflow-hidden">
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <Skull className="h-20 w-20 text-destructive mb-4" />
                <h2 className="text-4xl font-bold text-destructive mb-2">GAME OVER</h2>
                <p className="text-muted-foreground">The Shadow Beast was too powerful...</p>
              </div>

              <div className="absolute top-4 left-4 flex items-center gap-2 rounded-lg bg-card/80 backdrop-blur-sm border border-border px-3 py-1.5">
                <div className="flex h-5 w-5 items-center justify-center rounded bg-destructive text-xs font-bold text-destructive-foreground">X</div>
                <span className="text-sm font-medium text-foreground">GAME OVER</span>
              </div>
            </div>

            <div className="flex justify-center">
              <Button size="lg" onClick={resetGame} className="gap-2">
                <RotateCcw className="h-5 w-5" />
                Try Again
              </Button>
            </div>
          </div>
        )}

        {/* Feature Legend */}
        <div className="mt-12 rounded-xl border border-border bg-card p-6">
          <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-primary" />
            Game Features
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex items-start gap-3">
              <Volume2 className="h-5 w-5 text-primary mt-0.5" />
              <div>
                <p className="font-medium text-foreground text-sm">Voice Narration</p>
                <p className="text-xs text-muted-foreground">Speaker icons indicate narrated content</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mic className="h-5 w-5 text-accent mt-0.5" />
              <div>
                <p className="font-medium text-foreground text-sm">Voice Input</p>
                <p className="text-xs text-muted-foreground">Mic icons show voice-enabled choices</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Sparkles className="h-5 w-5 text-chart-4 mt-0.5" />
              <div>
                <p className="font-medium text-foreground text-sm">AI Generated</p>
                <p className="text-xs text-muted-foreground">Story and dialogue powered by AI</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

{/* 3D Cartoon Hero & Enemy (Three.js) */}
        <div className="flex justify-center my-8">
          <div className="rounded-xl border-2 border-primary/30 bg-card p-2 shadow-lg">
            <ThreeHeroEnemyScene />
          </div>
        </div>
