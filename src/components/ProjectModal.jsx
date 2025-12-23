export default function ProjectModal({ project, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        <div className="modal-header">
          <h3 className="modal-title">{project.role}</h3>
          <p className="modal-subtitle">{project.company}</p>
          <p className="modal-date">{project.date}</p>
        </div>
        <div className="modal-body">
          {project.details && (
            <>
              <p className="modal-description">{project.details.description}</p>

              <h4>Key Achievements</h4>
              <ul className="modal-achievements">
                {project.details.achievements.map((achievement, index) => (
                  <li key={index}>{achievement}</li>
                ))}
              </ul>

              <h4>Technologies Used</h4>
              <div className="modal-tech">
                {project.details.tech.map((tech, index) => (
                  <span className="tech-tag" key={index}>{tech}</span>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
