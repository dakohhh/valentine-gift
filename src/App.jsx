import { useState, useEffect, useCallback, useRef } from 'react'

const PET_NAME = 'lovebug'

const CLOUDFRONT_BASE = 'https://d3h47daqb8uw9u.cloudfront.net'

// Slideshow: each slide has src, type, and a short line for her (media from CloudFront)
const slideshowSlides = [
  { type: 'video', src: `${CLOUDFRONT_BASE}/videos/vid1.mov`, caption: 'The beginning of us — my favourite story.' },
  { type: 'image', src: `${CLOUDFRONT_BASE}/images/pic.JPG`, caption: 'You make every moment worth keeping.' },
  { type: 'video', src: `${CLOUDFRONT_BASE}/videos/vid2.MP4`, caption: 'Peace, you are my calm and my joy.' },
  { type: 'image', src: `${CLOUDFRONT_BASE}/images/pic2.JPG`, caption: 'With you, ordinary days feel like magic.' },
  { type: 'video', src: `${CLOUDFRONT_BASE}/videos/vid3.MP4`, caption: 'Nine months in, and I still get butterflies.' },
  { type: 'image', src: `${CLOUDFRONT_BASE}/images/pic3.JPG`, caption: 'Thank you for being you, lovebug.' },
  { type: 'image', src: `${CLOUDFRONT_BASE}/images/pic4.JPG`, caption: 'Here’s to us — and to forever.' },
]

const epistles = [
  {
    title: 'To My Peace',
    body: 'Effiong Peace Sunday — every time I say your name, I feel a little more at home. You are the calm in my chaos and the smile I carry with me. This Valentine’s, I just want you to know: I love you, and I choose you, today and every day.',
  },
  {
    title: 'My Lovebug',
    body: 'You’re not just my girlfriend; you’re my best friend, my peace, and my joy. Thank you for being you. Happy Valentine’s Day, lovebug. I love you so much.',
  },
  {
    title: 'For You Only',
    body: 'I don’t need a special day to tell you how much you mean to me, but I’m still glad we have one. Effiong Peace, you make my world brighter. Here’s to us — and to many more Valentine’s Days together.',
  },
]

function PetNameModal({ onCorrect }) {
  const [input, setInput] = useState('')
  const [error, setError] = useState('')
  const [shake, setShake] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = input.trim().toLowerCase()
    if (trimmed === PET_NAME.toLowerCase()) {
      setError('')
      onCorrect()
    } else {
      setError('not-quite')
      setShake(true)
      setTimeout(() => setShake(false), 500)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-rose-950/90 backdrop-blur-sm p-4">
      <div
        className={`bg-gradient-to-b from-rose-50 to-pink-50 rounded-2xl shadow-2xl border border-rose-200 p-8 max-w-md w-full animate-fade-in ${shake ? 'animate-shake' : ''}`}
        style={shake ? { animation: 'shake 0.5s ease-in-out' } : {}}
      >
        <div className="text-center mb-6">
          <span className="text-4xl animate-float inline-block">💕</span>
          <h2 className="font-script text-2xl text-rose-800 mt-2">
            A little secret for you
          </h2>
        </div>
        <form onSubmit={handleSubmit}>
          <label className="block text-rose-900 font-serif text-sm font-medium mb-2">
            Enter my pet name for you:
          </label>
          <input
            type="text"
            value={input}
            onChange={(e) => {
              setInput(e.target.value)
              setError('')
            }}
            placeholder="Type here..."
            className="w-full px-4 py-3 rounded-xl border-2 border-rose-200 focus:border-rose-400 focus:ring-2 focus:ring-rose-200 outline-none transition font-serif text-rose-900 placeholder-rose-300"
            autoFocus
          />
          {error && (
            <div className="mt-3 space-y-2">
              <p className="text-base text-rose-700 font-serif">
                Not quite! Think of what I call you when I’m being sweet.
              </p>
              <p className="text-lg font-script text-rose-500 italic">
                Psst… it starts with Love… 🙈
              </p>
            </div>
          )}
          <button
            type="submit"
            className="w-full mt-4 py-3 bg-rose-500 hover:bg-rose-600 text-white font-serif font-semibold rounded-xl transition shadow-lg hover:shadow-rose-300/50"
          >
            Enter
          </button>
        </form>
      </div>
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-6px); }
          75% { transform: translateX(6px); }
        }
        .animate-shake { animation: shake 0.5s ease-in-out; }
      `}</style>
    </div>
  )
}

const SLIDE_DURATION_MS = 6000

function MemorySlideshow() {
  const [index, setIndex] = useState(0)
  const [failedMedia, setFailedMedia] = useState(new Set())
  const prevIndexRef = useRef(0)
  const total = slideshowSlides.length

  const markFailed = useCallback((src) => {
    setFailedMedia((prev) => new Set(prev).add(src))
  }, [])

  // Start with no failed state on mount so we always try loading (fixes stale state after CORS etc.)
  useEffect(() => {
    setFailedMedia(new Set())
  }, [])

  // When leaving a slide, clear its failed state so we retry when user comes back
  useEffect(() => {
    const prev = prevIndexRef.current
    setFailedMedia((s) => {
      const next = new Set(s)
      const leavingSlide = slideshowSlides[prev]
      if (leavingSlide?.src) next.delete(leavingSlide.src)
      return next
    })
    prevIndexRef.current = index
  }, [index])

  const goNext = useCallback(() => {
    setIndex((i) => (i + 1) % total)
  }, [total])

  const goPrev = useCallback(() => {
    setIndex((i) => (i - 1 + total) % total)
  }, [total])

  useEffect(() => {
    const t = setInterval(goNext, SLIDE_DURATION_MS)
    return () => clearInterval(t)
  }, [goNext])

  const slide = slideshowSlides[index]
  const isFirstSlide = index === 0

  return (
    <section className="w-full max-w-4xl mx-auto px-4 pb-16">
      <h2 className="font-script text-3xl md:text-4xl text-rose-800 text-center mb-2">
        Our early days
      </h2>
      <p className="font-serif text-rose-600 text-center mb-8">
        Nine months and counting — moments I’ll never forget 💕
      </p>

      <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-rose-200/80 bg-rose-100">
        {/* Slide media */}
        <div className="relative aspect-[4/3] md:aspect-video bg-rose-900">
          {slide.type === 'video' ? (
            failedMedia.has(slide.src) ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <span className="text-4xl mb-2">💕</span>
                <p className="font-serif text-rose-200 text-sm">This video couldn’t load — but the moment still counts.</p>
              </div>
            ) : (
              <video
                key={slide.src}
                src={slide.src}
                className="absolute inset-0 w-full h-full object-contain"
                playsInline
                muted
                loop
                autoPlay
                preload="auto"
                referrerPolicy="no-referrer"
                disablePictureInPicture
                disableRemotePlayback
                onError={() => markFailed(slide.src)}
              />
            )
          ) : failedMedia.has(slide.src) ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
              <span className="text-4xl mb-2">💕</span>
              <p className="font-serif text-rose-200 text-sm">This image couldn’t load.</p>
            </div>
          ) : (
            <img
              src={slide.src}
              alt=""
              className="absolute inset-0 w-full h-full object-contain"
              decoding="async"
              referrerPolicy="no-referrer"
              fetchPriority={isFirstSlide ? 'high' : 'auto'}
              loading="eager"
              onError={() => markFailed(slide.src)}
            />
          )}
          {/* Gradient overlay for text */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-rose-950/90 via-rose-950/20 to-transparent"
            aria-hidden
          />
          {/* Caption */}
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-center">
            <p className="font-script text-xl md:text-2xl text-white drop-shadow-lg">
              {slide.caption}
            </p>
          </div>
        </div>

        {/* Prev / Next */}
        <button
          type="button"
          onClick={goPrev}
          className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-rose-700 shadow-lg flex items-center justify-center transition z-10"
          aria-label="Previous"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          type="button"
          onClick={goNext}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-rose-700 shadow-lg flex items-center justify-center transition z-10"
          aria-label="Next"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Dots */}
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {slideshowSlides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              className={`w-2.5 h-2.5 rounded-full transition ${
                i === index ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/80'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function MusicControl({ isPlaying, muted, onPlay, onToggleMute, visible }) {
  if (!visible) return null
  const handleClick = isPlaying ? onToggleMute : onPlay
  const label = !isPlaying ? 'Play background music' : muted ? 'Unmute music' : 'Mute music'
  const title = !isPlaying ? 'Play music' : muted ? 'Unmute' : 'Mute'
  return (
    <button
      type="button"
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-white/90 hover:bg-white shadow-lg border border-rose-200 flex items-center justify-center text-rose-600 transition hover:scale-105"
      aria-label={label}
      title={title}
    >
      {!isPlaying ? (
        <svg className="w-5 h-5 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M8 5v14l11-7L8 5z" />
        </svg>
      ) : muted ? (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
        </svg>
      ) : (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
        </svg>
      )}
    </button>
  )
}

function MainContent({ isMusicPlaying, musicMuted, onPlayMusic, onToggleMusic, isUnlocked }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 via-pink-50 to-rose-100">
      <MusicControl
        isPlaying={isMusicPlaying}
        muted={musicMuted}
        onPlay={onPlayMusic}
        onToggleMute={onToggleMusic}
        visible={isUnlocked}
      />
      {/* Hero */}
      <header className="pt-16 pb-12 px-4 text-center">
        <h1 className="font-script text-4xl md:text-5xl text-rose-800 animate-fade-in">
          For My Lovebug
        </h1>
        <p className="font-serif text-xl text-rose-700 mt-2 italic animate-fade-in" style={{ animationDelay: '0.1s' }}>
          Effiong Peace Sunday
        </p>
        <p className="font-script text-2xl text-rose-600 mt-4 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          I love you so much 💖
        </p>
      </header>

      {/* Slideshow — before epistles */}
      <MemorySlideshow />

      {/* Epistles */}
      <section className="max-w-2xl mx-auto px-4 pt-4 pb-20 space-y-8">
        {epistles.map((epistle, i) => (
          <article
            key={i}
            className="bg-white/80 backdrop-blur rounded-2xl p-6 md:p-8 shadow-lg border border-rose-100 animate-fade-in"
            style={{ animationDelay: `${0.2 + i * 0.1}s` }}
          >
            <h3 className="font-script text-2xl text-rose-700 mb-3">
              {epistle.title}
            </h3>
            <p className="font-serif text-rose-800 leading-relaxed text-lg">
              {epistle.body}
            </p>
          </article>
        ))}
      </section>

      {/* A little message for you */}
      <section className="max-w-2xl mx-auto px-4 pb-16">
        <h2 className="font-script text-3xl text-rose-800 text-center mb-6">
          A little message for you
        </h2>
        <article className="bg-white/80 backdrop-blur rounded-2xl p-6 md:p-8 shadow-lg border border-rose-100">
          <p className="font-script text-2xl text-rose-700 mb-4">My Love,</p>
          <p className="font-script text-xl text-rose-600 mb-6">Happy Valentine’s Day ❤️</p>
          <div className="font-serif text-rose-800 leading-relaxed text-lg space-y-4">
            <p>
              I just want to take this day to tell you how much I love you. We’ve been through so many things together, moments that could have caused us to break up, moments that tested us, but we’re still here. Still strong. Still choosing each other.
            </p>
            <p>That means everything to me.</p>
            <p>
              Today isn’t just about celebrating love. For me, it’s about reassurance and intentionality. It’s about reminding you that I choose you on purpose. I love you on purpose. I’m here because I want to be, and because what we have is real and worth fighting for.
            </p>
            <p>
              No matter what we face, I’m proud of us for staying strong and growing together. Thank you for loving me, for sticking by me, and for being you.
            </p>
            <p className="font-script text-xl text-rose-700 pt-2">I love you babe ❤️</p>
          </div>
        </article>
      </section>

      <footer className="text-center py-8 text-rose-600 font-serif text-sm">
        Made with love for you, Peace. Happy Valentine’s Day. 💕
      </footer>
    </div>
  )
}

const BACKGROUND_MUSIC_SRC = '/audio/backgroud.mp3'

export default function App() {
  const [unlocked, setUnlocked] = useState(false)
  const [musicMuted, setMusicMuted] = useState(false)
  const [isMusicPlaying, setIsMusicPlaying] = useState(false)
  const audioRef = useRef(null)

  useEffect(() => {
    const saved = localStorage.getItem('valentine-unlocked')
    if (saved === 'lovebug') setUnlocked(true)
  }, [])

  const startMusic = useCallback(() => {
    const audio = audioRef.current
    if (audio) {
      audio.volume = 0.4
      setMusicMuted(false)
      audio.play().catch(() => {})
    }
  }, [])

  const handleCorrect = () => {
    localStorage.setItem('valentine-unlocked', 'lovebug')
    setUnlocked(true)
    startMusic()
  }

  return (
    <>
      {!unlocked && <PetNameModal onCorrect={handleCorrect} />}
      <audio
        ref={audioRef}
        src={BACKGROUND_MUSIC_SRC}
        loop
        muted={musicMuted}
        preload="auto"
        aria-hidden
        onPlay={() => setIsMusicPlaying(true)}
        onPause={() => setIsMusicPlaying(false)}
      />
      <MainContent
        isMusicPlaying={isMusicPlaying}
        musicMuted={musicMuted}
        onPlayMusic={startMusic}
        onToggleMusic={() => setMusicMuted((m) => !m)}
        isUnlocked={unlocked}
      />
    </>
  )
}
