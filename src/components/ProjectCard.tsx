import ArrowIcon from "./ArrowIcon";

function ProjectCard({
    index,
    title,
    description,
    technologies,
    link,
}: {
    index: number;
    title: string;
    description: string;
    technologies: string[];
    link: string;
}) {
    return (
        <article className="project-entry" id={`project-${index}`}>
            <span className="project-entry-index">{String(index).padStart(2, "0")}</span>
            <div className="project-entry-main">
                <h3>{title}</h3>
                <p>{description}</p>
                <ul className="project-tags" aria-label={`${title} technologies`}>
                    {technologies.map((technology) => <li key={technology}>{technology}</li>)}
                </ul>
            </div>
            <a href={link} target="_blank" rel="noopener noreferrer" aria-label={`View ${title} on GitHub`} className="project-link">
                Repository <ArrowIcon />
            </a>
        </article>
    );
}

export default ProjectCard;
