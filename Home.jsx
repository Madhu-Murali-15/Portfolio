import React from 'react'

const Home = ({ data, onShowToast }) => {
  const handleScrollToProjects = () => {
    const projectsSection = document.querySelector('#projects')
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' })
      if (onShowToast) {
        onShowToast('Scrolling to Projects section', 'info')
      }
    }
  }

  const handleScrollToContact = () => {
    const contactSection = document.querySelector('#contact')
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' })
      if (onShowToast) {
        onShowToast("Scrolling to Contact section", 'info')
      }
    }
  }

  return (
    <section id="home" className="home-section">
      <div className="home-background-gradient"></div>
      <div className="home-container">
        <div className="home-content-landscape">
          <div className="home-text-left">
            <div className="home-badge">
              <span className="badge-text">Gen AI Specialist </span>
            </div>
            
            <h1 className="home-title">
              <span className="title-line-1">Transforming Ideas Into</span>
              <span className="title-line-2">Intelligent Solutions</span>
            </h1>
            
            <p className="home-subtitle">Building AI-powered applications with cutting-edge technology and innovative thinking.</p>
          </div>
          
          <div className="home-text-right">
            <div className="home-profile-photo">
              <img 
                src={data.profilePhoto || "/profile-photo.png"} 
                alt={data.name}
                className="profile-image"
              />
            </div>
            
            <p className="home-quote">
              Transforming complex challenges into innovative AI solutions through cutting-edge technology and creative problem-solving. - <span className="quote-name">{data.name}</span>
            </p>
            
            <div className="home-buttons">
              <button className="btn-primary" onClick={handleScrollToProjects}>
                <span>Explore Projects</span>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button className="btn-secondary" onClick={handleScrollToContact}>
                <span>Let's Connect</span>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M2.5 6.66667L10 11.6667L17.5 6.66667M2.5 13.3333H17.5V3.33333H2.5V13.3333Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button className="btn-tertiary" onClick={() => window.open(`https://${data.contact.linkedin}`, '_blank')}>
                <span>View Resume</span>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10 2.5V17.5M2.5 10H17.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Home

