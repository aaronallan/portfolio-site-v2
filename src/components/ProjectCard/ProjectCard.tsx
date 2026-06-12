interface ProjectCardProps {
  title: string;
  techStack: string[];
  description?: string;
  href?: string;
  imageSrc?: string;
  imageAlt?: string;
}

export default function ProjectCard({
  title,
  techStack,
  description,
  href,
  imageSrc,
  imageAlt,
}: ProjectCardProps) {
  return (
    <div className="product">
      <div className="product-inner">
        {imageSrc && (
          <img src={imageSrc} alt={imageAlt ?? title} className="product-image" />
        )}
        <div className="product-info">
          <h3 className="product-title">
            <span>{title}</span>
            {href && (
              <a href={href} target="_blank" rel="noopener noreferrer" className="product-link">
                ℹ️
              </a>
            )}
          </h3>
          {description && (
            <p data-testid="project-description" className="product-description">
              {description}
            </p>
          )}
          <p className="product-tech">{techStack.join(', ')}</p>
        </div>
      </div>
    </div>
  );
}
