import { Component } from "react";
import projects from "./data/projects";

class Project extends Component {
    render() {
        const { title, description, image, link } = this.props.project;
        return (
            <div className="project" style={{ display: 'inline-block', width: 300, margin: '10px' }}>
                <img src={image} alt={title} style={{ width: 200, height: 150 }} />
                <h3>{title}</h3>
                <p>{description}</p>
                <a href={link} target="_blank" rel="noopener noreferrer">
                    {link}
                </a>
            </div>
        );
    }
}

class Projects extends Component {
    render() {
        return (
            <main>
                <header>
                    <h2 style={{ textAlign: 'center' }}>Highlighted Projects</h2>
                </header>
                <section className="projects">
                    {projects.map((project) => (
                        <Project key={project.id} project={project} />
                    ))}
                </section>
            </main>
        );
    }
}

export default Projects;