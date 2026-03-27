import React, { useState } from 'react'

function formatCount(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M'
  if (n >= 1000) return (n / 1000).toFixed(1) + 'K'
  return n
}

function ActionButton({ icon, count, onClick, active, activeClass }) {
  return (
    <button
      className={`action-btn ${active ? activeClass : ''}`}
      onClick={(e) => { e.stopPropagation(); onClick() }}
      aria-label={icon}
    >
      <span className="action-icon">{icon}</span>
      <span className="action-count">{formatCount(count)}</span>
    </button>
  )
}

export default function ActionBar({ likes, comments, shares, bookmarks }) {
  const [liked, setLiked] = useState(false)
  const [bookmarked, setBookmarked] = useState(false)
  const [likeCount, setLikeCount] = useState(likes)
  const [bookmarkCount, setBookmarkCount] = useState(bookmarks)

  function handleLike() {
    setLiked(prev => !prev)
    setLikeCount(prev => liked ? prev - 1 : prev + 1)
  }

  function handleBookmark() {
    setBookmarked(prev => !prev)
    setBookmarkCount(prev => bookmarked ? prev - 1 : prev + 1)
  }

  return (
    <div className="action-bar">
      <ActionButton
        icon="❤️"
        count={likeCount}
        onClick={handleLike}
        active={liked}
        activeClass="liked"
      />
      <ActionButton
        icon="💬"
        count={comments}
        onClick={() => {}}
        active={false}
        activeClass=""
      />
      <ActionButton
        icon="↗️"
        count={shares}
        onClick={() => {}}
        active={false}
        activeClass=""
      />
      <ActionButton
        icon="🔖"
        count={bookmarkCount}
        onClick={handleBookmark}
        active={bookmarked}
        activeClass="bookmarked"
      />
    </div>
  )
}
