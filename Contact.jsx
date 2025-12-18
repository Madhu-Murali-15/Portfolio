import React from 'react'

const Contact = ({ data }) => {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <h2 className="section-title-light">Contact</h2>
        <div className="contact-content">
          <p className="contact-tagline">Build, Deploy, Impress!</p>
          <div className="contact-info">
            <div className="contact-item">
              <span>📞</span>
              <a href={`tel:${data.contact.phone}`}>{data.contact.phone}</a>
            </div>
            <div className="contact-item">
              <span>✉️</span>
              <a href={`mailto:${data.contact.email}`}>{data.contact.email}</a>
            </div>
            <div className="contact-item">
              <span>💼</span>
              <a href={`https://${data.contact.linkedin}`} target="_blank" rel="noopener noreferrer">
                {data.contact.linkedin}
              </a>
            </div>
            <div className="contact-item">
              <span>🔗</span>
              <a href={`https://${data.contact.github}`} target="_blank" rel="noopener noreferrer">
                {data.contact.github}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact

