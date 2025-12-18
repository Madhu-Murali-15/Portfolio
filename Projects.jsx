import React from 'react'

const Projects = ({ data }) => {
  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">
        <h2 className="section-title-white">Projects</h2>
        <div className="projects-grid">
          {data.projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-header">
                <div>
                  <div className="project-title">{project.title}</div>
                  <div className="project-type">{project.type}</div>
                </div>
                <div className="project-year">{project.year}</div>
              </div>
              <div className="project-problem">
                <strong>Problem Statement:</strong> {project.problem}
              </div>
              <div className="project-solution">
                <strong>Solution:</strong> {project.solution}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects

