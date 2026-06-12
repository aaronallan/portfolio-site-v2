interface ProjectCardProps {
  title: string;
  description: string;
  techStack: string[];
  href?: string;
  imageSrc?: string;
  imageAlt?: string;
}

export default function ProjectCard({
  title,
  description,
  techStack,
  href,
  imageSrc,
  imageAlt,
}: ProjectCardProps) {
  return (
    <div className="project-card">
      {imageSrc && <img src={imageSrc} alt={imageAlt} className="project-card__image" />}
      <div className="project-card__body">
        <h3 className="project-card__title">{title}</h3>
        <p className="project-card__description">{description}</p>
        <ul className="project-card__stack">
          {techStack.map((tech) => (
            <li key={tech} className="project-card__tag">
              {tech}
            </li>
          ))}
        </ul>
        {href && (
          <a href={href} target="_blank" rel="noopener noreferrer" className="project-card__link">
            View project
          </a>
        )}
      </div>
    </div>
  );
}
