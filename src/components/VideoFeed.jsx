import React, { useState, useRef, useCallback, useEffect } from 'react'
import VideoItem from './VideoItem'
import { videos } from '../data/videos'

export default function VideoFeed() {
  const [activeIndex, setActiveIndex] = useState(0)
  const containerRef = useRef(null)
  const touchStartY = useRef(null)
  const isScrolling = useRef(false)

  const total = videos.length

  const goTo = useCallback((index) => {
    // Wrap around for infinite loop
    const next = ((index % total) + total) % total
    setActiveIndex(next)
    const container = containerRef.current
    if (container) {
      container.scrollTo({ top: next * window.innerHeight, behavior: 'smooth' })
    }
  }, [total])

  // Wheel / trackpad scroll
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    function onWheel(e) {
      e.preventDefault()
      if (isScrolling.current) return
      isScrolling.current = true
      if (e.deltaY > 0) {
        setActiveIndex(prev => {
          const next = (prev + 1) % total
          container.scrollTo({ top: next * window.innerHeight, behavior: 'smooth' })
          return next
        })
      } else if (e.deltaY < 0) {
        setActiveIndex(prev => {
          const next = ((prev - 1) + total) % total
          container.scrollTo({ top: next * window.innerHeight, behavior: 'smooth' })
          return next
        })
      }
      setTimeout(() => { isScrolling.current = false }, 700)
    }

    container.addEventListener('wheel', onWheel, { passive: false })
    return () => container.removeEventListener('wheel', onWheel)
  }, [total])

  // Touch swipe
  function onTouchStart(e) {
    touchStartY.current = e.touches[0].clientY
  }

  function onTouchEnd(e) {
    if (touchStartY.current === null) return
    const diff = touchStartY.current - e.changedTouches[0].clientY
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        goTo(activeIndex + 1)
      } else {
        goTo(activeIndex - 1)
      }
    }
    touchStartY.current = null
  }

  // Keyboard navigation
  useEffect(() => {
    function onKey(e) {
      if (e.key === 'ArrowDown') goTo(activeIndex + 1)
      if (e.key === 'ArrowUp') goTo(activeIndex - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activeIndex, goTo])

  return (
    <div
      ref={containerRef}
      className="video-feed"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {videos.map((video, i) => (
        <VideoItem key={video.id} video={video} isActive={i === activeIndex} />
      ))}
    </div>
  )
}
