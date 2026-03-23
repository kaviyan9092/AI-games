import { useEffect, useRef } from "react"

export function useSpeechToText(onResult: (text: string) => void, enabled: boolean = true) {
  const recognitionRef = useRef<any>(null)

  useEffect(() => {
    if (!enabled || typeof window === "undefined" || !(window as any).webkitSpeechRecognition) return
    const SpeechRecognition = (window as any).webkitSpeechRecognition
    const recognition = new SpeechRecognition()
    recognition.lang = "en-US"
    recognition.interimResults = false
    recognition.maxAlternatives = 1
    recognition.continuous = false

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript
      onResult(transcript)
    }
    recognition.onerror = () => {}
    recognitionRef.current = recognition
    return () => recognition.stop()
  }, [enabled, onResult])

  const start = () => {
    if (recognitionRef.current) recognitionRef.current.start()
  }
  const stop = () => {
    if (recognitionRef.current) recognitionRef.current.stop()
  }

  return { start, stop }
}
