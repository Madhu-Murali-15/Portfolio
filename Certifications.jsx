import React, { useState } from 'react'

const Certifications = ({ data }) => {
  const [showAll, setShowAll] = useState(false)
  const displayedCerts = showAll ? data.certifications : data.certifications.slice(0, 3)

  const handleShowMore = () => {
    setShowAll(!showAll)
  }

  return (
    <section id="certifications" className="certifications-section">
      <div className="certifications-container">
        <h2 className="section-title-light">Certifications</h2>
        <h3 className="recent-certifications-title">Recent certifications</h3>
        <div className="certificates-grid">
          {displayedCerts.map((cert, index) => (
            <div key={index} className="certificate-card">
              <div className="certificate-title">{cert.title}</div>
              <div className="certificate-issuer">{cert.issuer}</div>
              <div className="certificate-date">{cert.date}</div>
              <div className="certificate-description">{cert.description}</div>
            </div>
          ))}
        </div>
        {data.certifications.length > 3 && (
          <button className="show-more-btn" onClick={handleShowMore}>
            {showAll ? 'Show Less' : 'Show More'}
          </button>
        )}
      </div>
    </section>
  )
}

export default Certifications

