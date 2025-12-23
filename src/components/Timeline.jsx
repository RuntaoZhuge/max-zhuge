import { useState } from 'react';
import { projects } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

function TimelineCard({ project, onClick }) {
  return (
    <div className="storyline-card" onClick={onClick}>
      <div className="timeline-dot"></div>
      <div className="storyline-header">
        <div className="storyline-role">
          <span className="storyline-role-icon">{project.icon}</span>
          {project.role}
        </div>
        <span className="storyline-date">{project.date}</span>
      </div>
      <div className="storyline-company">{project.company}</div>
      <p className="storyline-preview">{project.preview}</p>
      <div className="storyline-tags">
        {project.tags.map((tag, index) => (
          <span className="storyline-tag" key={index}>{tag}</span>
        ))}
      </div>
    </div>
  );
}

export default function Timeline() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <>
      <section id="projects">
        <div className="pixel-box">
          <h2>STORYLINE</h2>
          <div className="storyline-timeline">
            {projects.map((project) => (
              <TimelineCard
                key={project.id}
                project={project}
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </div>
        </div>
      </section>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </>
  );
}
