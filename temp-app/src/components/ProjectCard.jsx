const ProjectCard = ({ title, type, date, description, tech, link }) => {
  return (
    <article className="project-card">
      <div className="project-card-header">
        <span>{type}</span>
        <time>{date}</time>
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="tech-list">
        {tech.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
      <a className="project-link" href={link} target="_blank" rel="noreferrer">
        Voir le projet
      </a>
    </article>
  );
};

export default ProjectCard;
