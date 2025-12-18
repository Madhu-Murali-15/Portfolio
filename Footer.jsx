import React from 'react'

const Footer = ({ data }) => {
  return (
    <footer className="footer">
      <p>&copy; 2024 <span>{data.name}</span>. All rights reserved.</p>
    </footer>
  )
}

export default Footer

