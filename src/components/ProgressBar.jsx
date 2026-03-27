import React from 'react'

export default function ProgressBar({ currentTime, duration }) {
  const pct = duration > 0 ? (currentTime / duration) * 100 : 0

  return (
    <div className="progress-bar-track">
      <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
    </div>
  )
}
