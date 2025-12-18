import React from 'react'

const Resume = ({ data }) => {
  return (
    <section id="resume" className="resume-section">
      <div className="resume-container">
        <div className="resume-grid">
          {/* Education */}
          <div className="education-section">
            <h2 className="section-title-light">Education</h2>
            <div className="education-timeline">
              {data.education.map((edu, index) => (
                <div key={index} className="education-card">
                  <div className="education-card-header">
                    <div className="education-icon">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M12 14L9 11L10.41 9.59L12 11.17L15.59 7.58L17 9M19 3H5C3.89 3 3 3.89 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.89 20.1 3 19 3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <div className="education-year">{edu.duration.split('-')[0]}</div>
                  </div>
                  <div className="education-card-body">
                    <h3 className="education-degree">{edu.degree}</h3>
                    <p className="education-course">{edu.course}</p>
                    <p className="education-institution">{edu.institution}</p>
                    <div className="education-meta">
                      <span className="education-location">{edu.location}</span>
                      <span className="education-score">{edu.score}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="skills-section">
            <h2 className="section-title-white">Skills</h2>
            <div className="skills-grid">
              {data.skills.map((skill, index) => (
                <div key={index} className="skill-category">
                  <div className="skill-category-title">{skill.category}</div>
                  <div className="skill-items">
                    {skill.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="skill-item">
                        <div className="skill-icon">{item.icon}</div>
                        <span>{item.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Resume

