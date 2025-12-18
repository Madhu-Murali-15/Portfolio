import React from 'react'

const Toast = ({ message, visible, type = 'info' }) => {
  if (!message) return null

  return (
    <div className={`toast-container ${visible ? 'toast-visible' : ''}`}>
      <div className={`toast toast-${type}`}>
        <span className="toast-message">{message}</span>
      </div>
    </div>
  )
}

export default Toast

