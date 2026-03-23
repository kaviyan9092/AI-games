"use client"

import { useState, useCallback, useRef } from "react"
import { SceneCard } from "./scene-card"
import { ConnectorArrow } from "./connector-arrow"
import { DialogueBubble } from "./dialogue-bubble"
import { ChoiceButton } from "./choice-button"
import { VoiceIndicator } from "./voice-indicator"
import { AIBadge } from "./ai-badge"
import { 
  Swords, 
  Footprints, 
  Skull, 
  Shield, 
  Crown, 
  Sparkles,
  Volume2,
  Play,
  TreesIcon,
  Home,
  Trophy,
  Flame,
  Eye,
  Moon,
  CloudFog,
  Zap,
  Heart,
  Star
} from "lucide-react"
import { HeroCartoon, VillainCartoon } from "../game/CartoonAvatars"
import { useSpeechToText } from "@/hooks/use-speech-to-text"

type GamePath = "none" | "fight" | "run"
type GameEnding = "none" | "victory" | "escape"


  const [selectedPath, setSelectedPath] = useState<GamePath>("none")
  const [gameEnding, setGameEnding] = useState<GameEnding>("none")
  const [isListening, setIsListening] = useState(false)
  const [typedCommand, setTypedCommand] = useState("")
  const lastCommandRef = useRef("")

  const handleChoice = useCallback((choice: GamePath) => {
    setSelectedPath(choice)
    setGameEnding(choice === "fight" ? "victory" : "escape")
  }, [])

  const resetGame = () => {
    setSelectedPath("none")
    setGameEnding("none")
  }

  // Voice command handler
  // Accept both voice and typed input
  const processCommand = useCallback((text: string) => {
    lastCommandRef.current = text.toLowerCase()
    if (text.toLowerCase().includes("confront") || text.toLowerCase().includes("fight")) {
      handleChoice("fight")
      setIsListening(false)
      setTypedCommand("")
    } else if (text.toLowerCase().includes("run") || text.toLowerCase().includes("escape")) {
      handleChoice("run")
      setIsListening(false)
      setTypedCommand("")
    }
  }, [handleChoice])

  const onVoiceResult = useCallback((text: string) => {
    processCommand(text)
  }, [processCommand])

  const { start, stop } = useSpeechToText(onVoiceResult, isListening)

  return (
    <section id="storyboard" className="relative py-16 px-4">
      {/* Background Effects */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-4xl">
        {/* Section Header */}
        <div className="mb-12 text-center" id="demo">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-card border border-border px-4 py-2">
            <Sparkles className="h-4 w-4 text-primary animate-pulse" />
            <span className="text-sm text-muted-foreground">Interactive Demo</span>
          </div>
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl text-balance">
            Complete Story Flow
          </h2>
          <p className="text-muted-foreground mb-6">
            Click on choices to see different story paths and endings
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <AIBadge type="story" />
            <AIBadge type="voice" />
            <AIBadge type="ai" />
          </div>
        </div>

        {/* Voice Command Button and Text Input */}
        <div className="flex flex-col items-center gap-2 mb-4">
          <button
            className={`px-4 py-2 rounded-lg font-semibold border ${isListening ? "bg-primary text-white" : "bg-card text-primary border-primary"}`}
            onClick={() => {
              if (!isListening) {
                setIsListening(true); start();
              } else {
                setIsListening(false); stop();
              }
            }}
          >
            {isListening ? "Listening... (Say 'Confront' or 'Run Away')" : "🎤 Voice Command"}
          </button>
          <form
            className="flex gap-2"
            onSubmit={e => {
              e.preventDefault();
              if (typedCommand.trim()) processCommand(typedCommand.trim())
            }}
          >
            <input
              type="text"
              className="px-3 py-2 rounded border border-border bg-card text-foreground"
              placeholder="Type your choice (confront/run away)"
              value={typedCommand}
              onChange={e => setTypedCommand(e.target.value)}
            />
            <button
              type="submit"
              className="px-3 py-2 rounded bg-primary text-white font-semibold"
            >Submit</button>
          </form>
        </div>

        {/* Storyboard Flow */}
        <div className="space-y-2">
          
          {/* Scene 1: Start Game */}
          <SceneCard title="START GAME" sceneNumber={1} hasVoice isActive={selectedPath === "none"}>
            <div className="relative aspect-video rounded-lg bg-gradient-to-br from-secondary via-muted to-secondary overflow-hidden">
              {/* Starry Background */}
              <div className="absolute inset-0">
                {[...Array(20)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute h-1 w-1 rounded-full bg-foreground/30 animate-pulse"
                    style={{
                      top: `${Math.random() * 60}%`,
                      left: `${Math.random() * 100}%`,
                      animationDelay: `${Math.random() * 2}s`,
                    }}
                  />
                ))}
              </div>
              
              {/* Moon */}
              <div className="absolute top-6 right-8">
                <Moon className="h-10 w-10 text-foreground/20" />
              </div>
              
              {/* Forest Scene */}
              <div className="absolute inset-0 flex items-end justify-center pb-4">
                <div className="flex gap-2 md:gap-4">
                  {[...Array(7)].map((_, i) => (
                    <TreesIcon 
                      key={i} 
                      className="text-accent/60" 
                      style={{ 
                        height: `${40 + Math.random() * 40}px`,
                        width: `${40 + Math.random() * 40}px`,
                      }}
                    />
                  ))}
                </div>
              </div>
              
              {/* Fog */}
              <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-muted/80 to-transparent" />
              
              {/* Central Glow */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-40 w-40 rounded-full bg-primary/20 blur-3xl animate-pulse" />
              </div>
              
              {/* Start Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <button 
                  onClick={resetGame}
                  className="group relative flex items-center gap-3 rounded-xl border-2 border-primary bg-card/90 px-8 py-4 font-bold text-primary shadow-xl shadow-primary/30 transition-all hover:scale-105 hover:bg-primary hover:text-primary-foreground backdrop-blur-sm"
                >
                  <Play className="h-6 w-6 transition-transform group-hover:scale-110" />
                  <span className="text-xl">START GAME</span>
                  <Sparkles className="h-5 w-5 animate-pulse" />
                </button>
              </div>
              
              {/* Voice Indicator */}
              <div className="absolute bottom-3 right-3">
                <VoiceIndicator type="speaker" label="Narration" size="sm" />
              </div>
              
              {/* Game Title */}
              <div className="absolute top-4 left-4 flex items-center gap-2 rounded-lg bg-card/80 backdrop-blur-sm border border-border px-3 py-1.5">
                <Sparkles className="h-4 w-4 text-primary" />
                <span className="text-sm font-semibold text-foreground">Shadow Quest</span>
              </div>
            </div>
          </SceneCard>

          <ConnectorArrow direction="down" />

          {/* Scene 2: Story Scene */}
          <SceneCard title="STORY SCENE" sceneNumber={2} hasVoice>
            <div className="relative aspect-video rounded-lg bg-gradient-to-br from-secondary via-muted to-card overflow-hidden">
              {/* Dark Atmosphere */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-card/20 to-card/60" />
              
              {/* Fog Effect */}
              <div className="absolute top-0 inset-x-0 h-20">
                <CloudFog className="absolute top-2 left-1/4 h-8 w-8 text-muted-foreground/30 animate-pulse" />
                <CloudFog className="absolute top-4 right-1/4 h-6 w-6 text-muted-foreground/20 animate-pulse" style={{ animationDelay: '0.5s' }} />
              </div>
              
              {/* Monster Silhouette */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  <Skull className="h-28 w-28 text-destructive/70 animate-pulse" />
                  {/* Glowing Eyes */}
                  <div className="absolute top-7 left-6 flex items-center justify-center">
                    <Eye className="h-4 w-4 text-destructive animate-ping" />
                  </div>
                  <div className="absolute top-7 right-6 flex items-center justify-center">
                    <Eye className="h-4 w-4 text-destructive animate-ping" style={{ animationDelay: '0.2s' }} />
                  </div>
                  {/* Shadow Aura */}
                  <div className="absolute inset-0 -z-10 rounded-full bg-destructive/20 blur-2xl scale-150" />
                </div>
              </div>
              
              {/* Story Text Box */}
              <div className="absolute bottom-0 left-0 right-0 bg-card/95 backdrop-blur-sm border-t border-border p-4">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-0.5">
                    <div className="flex items-center gap-1">
                      <Volume2 className="h-5 w-5 text-primary animate-pulse" />
                      <div className="flex gap-0.5">
                        {[...Array(4)].map((_, i) => (
                          <div 
                            key={i} 
                            className="w-0.5 bg-primary rounded-full animate-pulse"
                            style={{ 
                              height: `${6 + i * 3}px`,
                              animationDelay: `${i * 100}ms`
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-foreground italic leading-relaxed">
                      {'"You enter a dark forest. The trees tower above, blocking the moonlight. A mysterious creature emerges from the shadows, its glowing crimson eyes fixed upon you..."'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </SceneCard>

          <ConnectorArrow direction="down" />

          {/* Scene 3: Choice Screen */}
          <SceneCard title="CHOICE SCREEN" sceneNumber={3} hasVoice isActive={selectedPath === "none"}>
            <div className="rounded-lg bg-gradient-to-br from-muted to-secondary p-6">
              {/* Choice Header */}
              <div className="mb-6 text-center">
                <p className="text-lg text-foreground font-semibold mb-2">What will you do?</p>
                <p className="text-sm text-muted-foreground mb-3">The creature blocks your path forward...</p>
                <div className="flex justify-center">
                  <VoiceIndicator type="mic" label="Choose your path" size="sm" isAnimating />
                </div>
              </div>
              
              {/* Choice Buttons */}
              <div className="grid gap-4 md:grid-cols-2">
                <ChoiceButton
                  label="Fight"
                  description="Face the creature head-on with courage"
                  variant="primary"
                  icon={<Swords className="h-5 w-5" />}
                  isSelected={selectedPath === "fight"}
                  onClick={() => handleChoice("fight")}
                />
                <ChoiceButton
                  label="Run Away"
                  description="Escape while you still have the chance"
                  variant="danger"
                  icon={<Footprints className="h-5 w-5" />}
                  isSelected={selectedPath === "run"}
                  onClick={() => handleChoice("run")}
                />
              </div>
              
              {/* Choice Indicator */}
              {selectedPath !== "none" && (
                <div className="mt-4 text-center">
                  <span className="inline-flex items-center gap-2 rounded-full bg-card border border-border px-3 py-1.5 text-sm text-foreground">
                    <Sparkles className="h-4 w-4 text-primary" />
                    You chose: <strong>{selectedPath === "fight" ? "Fight" : "Run Away"}</strong>
                  </span>
                </div>
              )}
            </div>
          </SceneCard>

          {/* Branch Arrow */}
          <div className="flex items-center justify-center py-6">
            <div className="relative flex items-center">
              {/* Fight Path */}
              <div className={`flex flex-col items-center transition-all duration-500 ${selectedPath === "fight" ? "opacity-100" : "opacity-40"}`}>
                <div className="h-8 w-0.5 bg-gradient-to-b from-primary to-accent" />
                <Swords className="h-5 w-5 text-accent my-2" />
                <div className="h-0.5 w-20 bg-accent" />
              </div>
              
              {/* Center Divider */}
              <div className="mx-4 flex flex-col items-center">
                <div className="h-8 w-0.5 bg-primary" />
                <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-primary bg-card">
                  <Zap className="h-4 w-4 text-primary" />
                </div>
                <div className="h-8 w-0.5 bg-primary" />
              </div>
              
              {/* Run Path */}
              <div className={`flex flex-col items-center transition-all duration-500 ${selectedPath === "run" ? "opacity-100" : "opacity-40"}`}>
                <div className="h-8 w-0.5 bg-gradient-to-b from-primary to-destructive" />
                <Footprints className="h-5 w-5 text-destructive my-2" />
                <div className="h-0.5 w-20 bg-destructive" />
              </div>
            </div>
          </div>

          {/* Scene 4: Battle Scene (Fight Path) */}
          <div className={`transition-all duration-500 ${selectedPath === "fight" ? "opacity-100 scale-100" : "opacity-40 scale-95"}`}>
            <SceneCard title="BATTLE SCENE" sceneNumber={4} hasVoice isActive={selectedPath === "fight"}>
              <div className="relative aspect-video rounded-lg bg-gradient-to-br from-destructive/20 via-secondary to-accent/20 overflow-hidden">
                {/* Battle Atmosphere */}
                <div className="absolute inset-0 bg-gradient-radial from-transparent to-card/40" />
                
                {/* Battle Effects */}
                <div className="absolute inset-0">
                  {selectedPath === "fight" && (
                    <>
                      <Zap className="absolute top-8 left-1/3 h-6 w-6 text-primary animate-ping" />
                      <Zap className="absolute top-12 right-1/3 h-4 w-4 text-accent animate-ping" style={{ animationDelay: '0.3s' }} />
                      <Star className="absolute bottom-16 left-1/4 h-5 w-5 text-primary animate-pulse" />
                    </>
                  )}
                </div>
                
                {/* Battle Scene */}
                <div className="absolute inset-0 flex items-center justify-around px-8">
                  {/* Hero */}
                  <div className="flex flex-col items-center">
                    <div className="relative">
                      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-accent/30 border-2 border-accent">
                        <Shield className="h-10 w-10 text-accent" />
                      </div>
                      <Swords className="absolute -top-3 -right-3 h-8 w-8 text-primary animate-bounce" />
                      {/* Health Bar */}
                      <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1">
                        <Heart className="h-3 w-3 text-accent" />
                        <div className="h-1.5 w-12 rounded-full bg-muted overflow-hidden">
                          <div className="h-full w-3/4 bg-accent rounded-full" />
                        </div>
                      </div>
                    </div>
                    <span className="mt-6 text-sm text-accent font-bold">HERO</span>
                  </div>
                  
                  {/* VS */}
                  <div className="flex flex-col items-center">
                    <div className="relative">
                      <Flame className="h-10 w-10 text-destructive animate-pulse" />
                      <Flame className="absolute top-0 left-1/2 -translate-x-1/2 h-6 w-6 text-primary animate-pulse" style={{ animationDelay: '0.2s' }} />
                    </div>
                    <span className="text-2xl font-bold text-foreground mt-2">VS</span>
                  </div>
                  
                  {/* Monster */}
                  <div className="flex flex-col items-center">
                    <div className="relative">
                      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-destructive/30 border-2 border-destructive">
                        <Skull className="h-10 w-10 text-destructive" />
                      </div>
                      {/* Health Bar */}
                      <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1">
                        <Heart className="h-3 w-3 text-destructive" />
                        <div className="h-1.5 w-12 rounded-full bg-muted overflow-hidden">
                          <div className="h-full w-1/4 bg-destructive rounded-full" />
                        </div>
                      </div>
                    </div>
                    <span className="mt-6 text-sm text-destructive font-bold">SHADOW BEAST</span>
                  </div>
                </div>
                
                {/* Battle Voice */}
                <div className="absolute top-4 right-4">
                  <VoiceIndicator type="speaker" size="sm" isAnimating={selectedPath === "fight"} />
                </div>
                
                {/* Battle Status */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center justify-center gap-2 rounded-lg bg-card/80 backdrop-blur-sm border border-border px-3 py-2">
                    <Swords className="h-4 w-4 text-primary animate-pulse" />
                    <span className="text-sm text-foreground font-medium">Battle in Progress...</span>
                  </div>
                </div>
              </div>
            </SceneCard>
          </div>

          <ConnectorArrow direction="down" />

          {/* Scene 5: Dialogue Scene */}
          <SceneCard title="CHARACTER DIALOGUE" sceneNumber={5} hasVoice>
            <div className="rounded-lg bg-gradient-to-br from-muted to-secondary p-5 space-y-4">
              {/* Voice Narration Banner */}
              <div className="flex items-center justify-center gap-3 rounded-lg bg-card/70 backdrop-blur-sm border border-border px-4 py-2.5">
                <Volume2 className="h-5 w-5 text-primary animate-pulse" />
                <span className="text-sm text-foreground font-medium">Voice Narration Active</span>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <div 
                      key={i} 
                      className="w-0.5 bg-primary rounded-full animate-pulse"
                      style={{ 
                        height: `${6 + Math.sin(i * 1.2) * 8}px`,
                        animationDelay: `${i * 100}ms`
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Dialogues */}
              <DialogueBubble
                character="HERO"
                text="I will defeat you! This forest will be free from your darkness forever!"
                avatar={<HeroCartoon />}
                side="left"
                characterType="hero"
              />
              <DialogueBubble
                character="SHADOW BEAST"
                text="Foolish mortal... You cannot escape your fate! The darkness consumes all who dare challenge it!"
                avatar={<VillainCartoon />}
                side="right"
                characterType="villain"
              />
              <DialogueBubble
                character="HERO"
                text="Light always finds a way. Your reign of terror ends now!"
                avatar={<HeroCartoon />}
                side="left"
                characterType="hero"
              />
            </div>
          </SceneCard>

          <ConnectorArrow direction="down" />

          {/* Scene 6: Result Scene */}
          <SceneCard title="RESULT SCENE" sceneNumber={6} hasVoice isActive={gameEnding !== "none"}>
            <div className="grid gap-4 md:grid-cols-2">
              {/* Victory Path */}
              <div className={`relative rounded-xl border-2 p-5 transition-all duration-500 overflow-hidden ${
                gameEnding === "victory" 
                  ? "border-accent bg-accent/20 ring-2 ring-accent/50 scale-105" 
                  : "border-border bg-muted/50 opacity-50"
              }`}>
                {/* Background Glow */}
                {gameEnding === "victory" && (
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-primary/10" />
                )}
                
                <div className="relative flex flex-col items-center text-center">
                  <div className="relative mb-3">
                    <Trophy className="h-14 w-14 text-primary" />
                    {gameEnding === "victory" && (
                      <>
                        <Sparkles className="absolute -top-2 -right-2 h-5 w-5 text-accent animate-pulse" />
                        <Star className="absolute -top-1 -left-1 h-4 w-4 text-primary animate-bounce" />
                      </>
                    )}
                  </div>
                  <h4 className="text-lg font-bold text-foreground">Victory!</h4>
                  <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                    You defeated the Shadow Beast! The forest is safe once more, and your name will be remembered as a hero.
                  </p>
                  <div className="mt-4">
                    <VoiceIndicator type="speaker" size="sm" isAnimating={gameEnding === "victory"} />
                  </div>
                </div>
              </div>

              {/* Escape Path */}
              <div className={`relative rounded-xl border-2 p-5 transition-all duration-500 overflow-hidden ${
                gameEnding === "escape" 
                  ? "border-accent bg-accent/20 ring-2 ring-accent/50 scale-105" 
                  : "border-border bg-muted/50 opacity-50"
              }`}>
                {/* Background Glow */}
                {gameEnding === "escape" && (
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-primary/10" />
                )}
                
                <div className="relative flex flex-col items-center text-center">
                  <div className="relative mb-3">
                    <Home className="h-14 w-14 text-accent" />
                    {gameEnding === "escape" && (
                      <>
                        <Heart className="absolute -top-2 -right-2 h-5 w-5 text-destructive animate-pulse" />
                        <Star className="absolute -top-1 -left-1 h-4 w-4 text-accent animate-bounce" />
                      </>
                    )}
                  </div>
                  <h4 className="text-lg font-bold text-foreground">Safe Escape!</h4>
                  <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                    You escaped to a peaceful village! Sometimes wisdom is knowing when to retreat. Live to fight another day.
                  </p>
                  <div className="mt-4">
                    <VoiceIndicator type="speaker" size="sm" isAnimating={gameEnding === "escape"} />
                  </div>
                </div>
              </div>
            </div>
          </SceneCard>

          <ConnectorArrow direction="down" />

          {/* Scene 7: Ending Screen */}
          <SceneCard title="ENDING" sceneNumber={7} hasVoice isActive={gameEnding !== "none"}>
            <div className="relative rounded-xl bg-gradient-to-br from-primary/20 via-card to-accent/20 p-10 overflow-hidden">
              {/* Background Effects */}
              <div className="absolute inset-0">
                {/* Corner Flames */}
                <Flame className="absolute top-4 left-4 h-10 w-10 text-primary/50 animate-pulse" />
                <Flame className="absolute top-4 right-4 h-10 w-10 text-primary/50 animate-pulse" style={{ animationDelay: '0.3s' }} />
                <Flame className="absolute bottom-4 left-4 h-8 w-8 text-accent/40 animate-pulse" style={{ animationDelay: '0.6s' }} />
                <Flame className="absolute bottom-4 right-4 h-8 w-8 text-accent/40 animate-pulse" style={{ animationDelay: '0.9s' }} />
                
                {/* Sparkles */}
                <Sparkles className="absolute top-1/4 left-1/4 h-6 w-6 text-accent/60 animate-bounce" />
                <Sparkles className="absolute top-1/4 right-1/4 h-5 w-5 text-primary/60 animate-bounce" style={{ animationDelay: '0.5s' }} />
                <Sparkles className="absolute bottom-1/4 left-1/3 h-4 w-4 text-accent/50 animate-bounce" style={{ animationDelay: '1s' }} />
                <Sparkles className="absolute bottom-1/4 right-1/3 h-5 w-5 text-primary/50 animate-bounce" style={{ animationDelay: '0.7s' }} />
                
                {/* Stars */}
                {gameEnding !== "none" && [...Array(12)].map((_, i) => (
                  <Star
                    key={i}
                    className="absolute h-3 w-3 text-foreground/20 animate-pulse"
                    style={{
                      top: `${10 + Math.random() * 80}%`,
                      left: `${10 + Math.random() * 80}%`,
                      animationDelay: `${Math.random() * 2}s`,
                    }}
                  />
                ))}
              </div>

              {/* Main Content */}
              <div className="relative flex flex-col items-center text-center">
                {/* Crown Icon */}
                <div className="relative mb-6">
                  <Crown className="h-20 w-20 text-primary animate-bounce" />
                  <div className="absolute inset-0 rounded-full bg-primary/20 blur-2xl" />
                </div>
                
                {/* THE END Text */}
                <h2 className="text-5xl font-bold text-foreground mb-4 drop-shadow-lg tracking-wider">
                  THE END
                </h2>
                
                {/* Ending Message */}
                <p className="text-lg text-muted-foreground mb-6 max-w-md leading-relaxed">
                  {gameEnding === "victory" && "Your bravery will echo through the ages! The forest celebrates its savior."}
                  {gameEnding === "escape" && "Sometimes the wisest choice is to live and fight another day. Your story continues..."}
                  {gameEnding === "none" && "Make a choice above to discover your ending!"}
                </p>
                
                {/* Voice & AI Indicators */}
                <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
                  <VoiceIndicator type="speaker" label="End Credits" size="md" isAnimating={gameEnding !== "none"} />
                </div>

                {/* Play Again Button */}
                <button
                  onClick={resetGame}
                  className="group flex items-center gap-3 rounded-xl border-2 border-primary bg-card/80 backdrop-blur-sm px-8 py-4 font-bold text-primary transition-all hover:bg-primary hover:text-primary-foreground hover:scale-105 hover:shadow-xl hover:shadow-primary/30"
                >
                  <Play className="h-6 w-6 transition-transform group-hover:scale-110" />
                  <span className="text-lg">Play Again</span>
                  <Sparkles className="h-5 w-5 animate-pulse" />
                </button>
              </div>
            </div>
          </SceneCard>
        </div>

        {/* Storyboard Footer */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-3 rounded-2xl bg-card border border-border px-6 py-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              <span className="text-sm text-foreground font-medium">AI-Powered Fantasy Storyboard</span>
            </div>
            <div className="h-4 w-px bg-border" />
            <div className="flex items-center gap-2">
              <Volume2 className="h-5 w-5 text-accent" />
              <span className="text-sm text-muted-foreground">Visual Voice Indicators</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
