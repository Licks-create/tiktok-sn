import React, { useState } from 'react'

export default function UserInfo({ username, caption }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="user-info">
      <p className="username">{username}</p>
      <p className={`caption ${expanded ? 'expanded' : ''}`}>
        {caption}
        {!expanded && caption.length > 80 && (
          <button className="more-btn" onClick={(e) => { e.stopPropagation(); setExpanded(true) }}>
            ... more
          </button>
        )}
      </p>
    </div>
  )
}
