import ProjectCard from "../components/ProjectCard";
import projectData from "../data/projectsdata.json";
import type { Project } from "../types/projects";
import ArrowIcon from "../components/ArrowIcon";

function Projects() {
    const projects: Project[] = projectData;

    return (
        <section id="projects" aria-labelledby="projects-title" className="section projects-section">
            <div className="page-width">
                <div className="section-heading section-heading-inline">
                    <div>
                        <h2 id="projects-title">Selected projects.</h2>
                    </div>
                    <p className="section-summary">A closer look at small tools and systems built to solve specific problems.</p>
                </div>
                <div className="projects-register">
                    {projects.map(({ id, title, description, technologies, link }) => (
                        <ProjectCard key={id} index={id} title={title} description={description} technologies={technologies} link={link} />
                    ))}
                </div>
                <a className="all-projects-link" href="https://github.com/dnafolayan" target="_blank" rel="noopener noreferrer">
                    Browse all repositories <ArrowIcon />
                </a>
            </div>
        </section>
    );
}

export default Projects;
