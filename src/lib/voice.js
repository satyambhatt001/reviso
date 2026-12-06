import { useCallback, useEffect, useRef, useState } from 'react'

// Everything here uses browser APIs only: speechSynthesis to read questions out,
// MediaRecorder to keep a recording, and SpeechRecognition (Chrome/Edge) for the transcript.

const hasWindow = typeof window !== 'undefined'
export const canSpeak = hasWindow && 'speechSynthesis' in window
const SR = hasWindow ? window.SpeechRecognition || window.webkitSpeechRecognition : null
export const canTranscribe = Boolean(SR)
export const canRecord = hasWindow && Boolean(navigator.mediaDevices?.getUserMedia) && typeof MediaRecorder !== 'undefined'

// Markdown is for reading, not for listening.
export function plainForSpeech(md) {
  return md
    .replace(/```[\s\S]*?```/g, ' (the code is on screen) ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[(.*?)\]\(.*?\)/g, '$1')
    .replace(/[*_#>|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

// macOS ships joke voices ("Bad News", "Bubbles"…) that make a strange interviewer
const NOVELTY = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Good News|Jester|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Fred|Junior|Kathy|Ralph|Grandma|Grandpa|Eddy|Flo|Reed|Rocko|Sandy|Shelley)\b/i

export function useVoices() {
  const [voices, setVoices] = useState([])
  useEffect(() => {
    if (!canSpeak) return
    const load = () =>
      setVoices(
        window.speechSynthesis
          .getVoices()
          .filter((v) => v.lang?.toLowerCase().startsWith('en') && !NOVELTY.test(v.name)),
      )
    load()
    window.speechSynthesis.addEventListener('voiceschanged', load)
    return () => window.speechSynthesis.removeEventListener('voiceschanged', load)
  }, [])
  return voices
}

export function pickDefaultVoice(voices) {
  const prefer = [/en-IN/i, /Google UK English Male/i, /Google US English/i, /en-GB/i, /en-US/i]
  for (const re of prefer) {
    const v = voices.find((x) => re.test(x.lang) || re.test(x.name))
    if (v) return v.voiceURI
  }
  return voices[0]?.voiceURI || ''
}

// Chrome cuts off long utterances, so speak sentence by sentence.
export function speak(text, voiceURI, onDone) {
  if (!canSpeak) {
    onDone?.()
    return
  }
  const synth = window.speechSynthesis
  synth.cancel()
  const voice = synth.getVoices().find((v) => v.voiceURI === voiceURI)
  const parts = plainForSpeech(text).match(/[^.!?]+[.!?]*\s*/g) || [text]
  parts.forEach((part, i) => {
    const u = new SpeechSynthesisUtterance(part.trim())
    if (voice) {
      u.voice = voice
      u.lang = voice.lang
    }
    u.rate = 0.98
    if (i === parts.length - 1) {
      u.onend = () => onDone?.()
      u.onerror = () => onDone?.()
    }
    synth.speak(u)
  })
}

export const stopSpeaking = () => canSpeak && window.speechSynthesis.cancel()

const MAX_SECONDS = 180

// Records the answer and transcribes it live. Transcription is best-effort:
// if it fails, the recording still works and the answer can be typed in.
export function useAnswerRecorder(lang = 'en-IN') {
  const [recording, setRecording] = useState(false)
  const [seconds, setSeconds] = useState(0)
  const [transcript, setTranscript] = useState('')
  const [interim, setInterim] = useState('')
  const [audioUrl, setAudioUrl] = useState(null)
  const [error, setError] = useState(null)
  const [transcribeError, setTranscribeError] = useState(null)

  const ref = useRef({})

  const cleanup = useCallback(() => {
    const r = ref.current
    r.active = false
    clearInterval(r.timer)
    try {
      r.recognition?.stop()
    } catch {
      /* already stopped */
    }
    if (r.recorder && r.recorder.state !== 'inactive') r.recorder.stop()
    r.stream?.getTracks().forEach((t) => t.stop())
  }, [])

  useEffect(() => cleanup, [cleanup])

  const stop = useCallback(() => {
    cleanup()
    setRecording(false)
    setInterim('')
    const r = ref.current
    setTranscript((r.committed + ' ' + (r.sessionFinal || '')).replace(/\s+/g, ' ').trim())
  }, [cleanup])

  const start = useCallback(async () => {
    setError(null)
    setTranscribeError(null)
    setTranscript('')
    setInterim('')
    setSeconds(0)
    if (audioUrl) URL.revokeObjectURL(audioUrl)
    setAudioUrl(null)

    const r = (ref.current = { committed: '', sessionFinal: '', active: true, chunks: [] })

    if (canRecord) {
      try {
        r.stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      } catch {
        setError('Microphone access was blocked. Allow it from the icon in the address bar, then try again.')
        r.active = false
        return
      }
      r.recorder = new MediaRecorder(r.stream)
      r.recorder.ondataavailable = (e) => e.data.size && r.chunks.push(e.data)
      r.recorder.onstop = () => setAudioUrl(URL.createObjectURL(new Blob(r.chunks, { type: r.recorder.mimeType })))
      r.recorder.start()
    }

    if (SR) {
      const startRecognition = () => {
        const rec = new SR()
        rec.lang = lang
        rec.continuous = true
        rec.interimResults = true
        rec.onresult = (e) => {
          // late results can arrive just after Stop; don't overwrite the user's edits
          if (!r.active && r.edited) return
          let fin = ''
          let tmp = ''
          for (let i = 0; i < e.results.length; i++) {
            if (e.results[i].isFinal) fin += e.results[i][0].transcript + ' '
            else tmp += e.results[i][0].transcript
          }
          r.sessionFinal = fin
          setTranscript((r.committed + ' ' + fin).replace(/\s+/g, ' ').trim())
          setInterim(tmp)
        }
        rec.onerror = (e) => {
          if (e.error === 'no-speech' || e.error === 'aborted') return
          setTranscribeError(
            e.error === 'not-allowed'
              ? 'Speech-to-text was blocked. You can still record and type the answer.'
              : `Live transcript stopped (${e.error}). Keep talking; you can type or fix the answer afterwards.`,
          )
          r.noRestart = true
        }
        // Chrome ends recognition after a pause; keep it going until Stop is pressed
        rec.onend = () => {
          r.committed = (r.committed + ' ' + r.sessionFinal).trim()
          r.sessionFinal = ''
          if (r.active && !r.noRestart) {
            try {
              startRecognition()
            } catch {
              /* ignore */
            }
          }
        }
        r.recognition = rec
        rec.start()
      }
      try {
        startRecognition()
      } catch {
        setTranscribeError('Live transcript could not start. You can type the answer afterwards.')
      }
    } else {
      setTranscribeError("This browser can't transcribe speech (Chrome or Edge can). Record, then type the answer.")
    }

    const t0 = Date.now()
    r.timer = setInterval(() => {
      const s = Math.floor((Date.now() - t0) / 1000)
      setSeconds(s)
      if (s >= MAX_SECONDS) stop()
    }, 250)
    setRecording(true)
  }, [lang, audioUrl, stop])

  const reset = useCallback(() => {
    cleanup()
    setRecording(false)
    setTranscript('')
    setInterim('')
    setSeconds(0)
    setError(null)
    setTranscribeError(null)
    if (audioUrl) URL.revokeObjectURL(audioUrl)
    setAudioUrl(null)
  }, [cleanup, audioUrl])

  const editTranscript = useCallback((t) => {
    ref.current.edited = true
    setTranscript(t)
  }, [])

  return { recording, seconds, transcript, setTranscript: editTranscript, interim, audioUrl, error, transcribeError, start, stop, reset }
}

// Simple delivery stats from the transcript. Speech-to-text often drops "um"/"uh",
// so the filler count is a lower bound.
const FILLERS = /\b(um+|uh+|erm+|hmm+|you know|basically|kind of|sort of|i mean)\b/gi
export function deliveryStats(text, seconds) {
  const words = text.trim() ? text.trim().split(/\s+/).length : 0
  const fillers = (text.match(FILLERS) || []).length
  return { seconds, words, wpm: seconds > 5 ? Math.round((words / seconds) * 60) : null, fillers }
}
