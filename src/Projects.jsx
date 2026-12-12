import projects from "./data/projects";

function Project({ project }) {
    const { title, description, image, link } = project;

    return (
        <article className="project">
            <img src={image} alt={title} />
            <h3>{title}</h3>
            <p>{description}</p>
            <a href={link} target="_blank" rel="noopener noreferrer">
                {link}
            </a>
        </article>
    );
}

export default function Projects() {
    return (
        <section className="projects" aria-labelledby="projects-heading">
            <h2 id="projects-heading">Highlighted Projects</h2>
            {projects.map(project => (
                <Project key={project.id} project={project} />
            ))}
        </section>
    );
}