import React, { useRef, useEffect, useState, useCallback } from 'react'
import ActionBar from './ActionBar'
import UserInfo from './UserInfo'
import MusicDisc from './MusicDisc'
import ProgressBar from './ProgressBar'

export default function VideoItem({ video, isActive }) {
  const videoRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [showIcon, setShowIcon] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const iconTimerRef = useRef(null)

  // Auto-play / pause based on active state
  useEffect(() => {
    const el = videoRef.current
    if (!el) return

    if (isActive) {
      el.play().then(() => setIsPlaying(true)).catch(() => {})
    } else {
      el.pause()
      el.currentTime = 0
      setIsPlaying(false)
      setCurrentTime(0)
    }
  }, [isActive])

  const flashIcon = useCallback(() => {
    setShowIcon(true)
    clearTimeout(iconTimerRef.current)
    iconTimerRef.current = setTimeout(() => setShowIcon(false), 900)
  }, [])

  function handleTap() {
    const el = videoRef.current
    if (!el) return
    if (el.paused) {
      el.play().then(() => setIsPlaying(true)).catch(() => {})
    } else {
      el.pause()
      setIsPlaying(false)
    }
    flashIcon()
  }

  function handleTimeUpdate() {
    const el = videoRef.current
    if (el) setCurrentTime(el.currentTime)
  }

  function handleLoadedMetadata() {
    const el = videoRef.current
    if (el) setDuration(el.duration)
  }

  // Cleanup timer on unmount
  useEffect(() => () => clearTimeout(iconTimerRef.current), [])

  return (
    <div className="video-item" onClick={handleTap}>
      <video
        ref={videoRef}
        src={video.url}
        className="video-el"
        loop
        muted
        playsInline
        preload="metadata"
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {/* Play/Pause flash icon */}
      <div className={`play-icon-overlay ${showIcon ? 'visible' : ''}`}>
        <span>{isPlaying ? '▶' : '⏸'}</span>
      </div>

      {/* Bottom overlays */}
      <div className="video-overlays">
        <UserInfo username={video.username} caption={video.caption} />
        <MusicDisc avatar={video.avatar} musicName={video.musicName} isPlaying={isPlaying} />
      </div>

      {/* Right action bar */}
      <ActionBar
        likes={video.likes}
        comments={video.comments}
        shares={video.shares}
        bookmarks={video.bookmarks}
      />

      {/* Progress bar */}
      <ProgressBar currentTime={currentTime} duration={duration} />
    </div>
  )
}
