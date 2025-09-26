import { useState, useRef, useCallback, useEffect } from 'react'
import { VoiceSearchState, AudioContextState } from '@/types/search'

interface UseVoiceSearchReturn {
  state: VoiceSearchState
  startListening: () => Promise<void>
  stopListening: () => void
  isSupported: boolean
}

export const useVoiceSearch = (onResult: (text: string) => void): UseVoiceSearchReturn => {
  const [state, setState] = useState<VoiceSearchState>({
    isSupported: false,
    isListening: false,
    isProcessing: false,
    error: null
  })

  const recognitionRef = useRef<SpeechRecognition | null>(null)
  const audioContextRef = useRef<AudioContextState>({
    context: null,
    oscillator: null,
    gainNode: null
  })

  // Проверка поддержки Web Speech API
  useEffect(() => {
    const isSupported = 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window
    setState(prev => ({ ...prev, isSupported }))
  }, [])

  // Создание звукового контекста
  const createAudioContext = useCallback(() => {
    if (!audioContextRef.current.context) {
      audioContextRef.current.context = new (window.AudioContext || (window as any).webkitAudioContext)()
    }
    return audioContextRef.current.context
  }, [])

  // Воспроизведение звукового сигнала
  const playBeep = useCallback((frequency: number, duration: number) => {
    try {
      const audioContext = createAudioContext()
      const oscillator = audioContext.createOscillator()
      const gainNode = audioContext.createGain()

      oscillator.connect(gainNode)
      gainNode.connect(audioContext.destination)

      oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime)
      oscillator.type = 'sine'

      gainNode.gain.setValueAtTime(0, audioContext.currentTime)
      gainNode.gain.linearRampToValueAtTime(0.3, audioContext.currentTime + 0.01)
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration)

      oscillator.start(audioContext.currentTime)
      oscillator.stop(audioContext.currentTime + duration)

      audioContextRef.current.oscillator = oscillator
      audioContextRef.current.gainNode = gainNode
    } catch (error) {
      console.warn('Audio playback failed:', error)
    }
  }, [createAudioContext])

  // Инициализация распознавания речи
  const initializeRecognition = useCallback(() => {
    if (!state.isSupported) return null

    const SpeechRecognition = window.SpeechRecognition || (window as any).webkitSpeechRecognition
    const recognition = new SpeechRecognition()

    recognition.continuous = false
    recognition.interimResults = false
    recognition.lang = 'ru-RU' // Русский язык для распознавания
    recognition.maxAlternatives = 1

    recognition.onstart = () => {
      setState(prev => ({ ...prev, isListening: true, isProcessing: false, error: null }))
      playBeep(800, 0.2) // Звук начала записи
    }

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      const transcript = event.results[0][0].transcript
      if (transcript.trim()) {
        onResult(transcript.trim())
      }
    }

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      console.error('Speech recognition error:', event.error)
      setState(prev => ({ 
        ...prev, 
        isListening: false, 
        isProcessing: false,
        error: `Ошибка распознавания: ${event.error}`
      }))
      playBeep(400, 0.3) // Звук ошибки
    }

    recognition.onend = () => {
      setState(prev => ({ ...prev, isListening: false, isProcessing: false }))
      playBeep(600, 0.15) // Звук окончания записи
    }

    return recognition
  }, [state.isSupported, onResult, playBeep])

  // Запуск прослушивания
  const startListening = useCallback(async () => {
    if (!state.isSupported) {
      setState(prev => ({ ...prev, error: 'Голосовой поиск не поддерживается в вашем браузере' }))
      return
    }

    if (state.isListening) return

    try {
      setState(prev => ({ ...prev, isProcessing: true, error: null }))
      
      const recognition = initializeRecognition()
      if (recognition) {
        recognitionRef.current = recognition
        recognition.start()
      }
    } catch (error) {
      console.error('Failed to start voice recognition:', error)
      setState(prev => ({ 
        ...prev, 
        isProcessing: false, 
        error: 'Не удалось запустить голосовой поиск' 
      }))
    }
  }, [state.isSupported, state.isListening, initializeRecognition])

  // Остановка прослушивания
  const stopListening = useCallback(() => {
    if (recognitionRef.current && state.isListening) {
      recognitionRef.current.stop()
    }
  }, [state.isListening])

  // Очистка при размонтировании
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort()
      }
      if (audioContextRef.current.context) {
        audioContextRef.current.context.close()
      }
    }
  }, [])

  return {
    state,
    startListening,
    stopListening,
    isSupported: state.isSupported
  }
}
