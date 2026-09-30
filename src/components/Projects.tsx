import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import sudokuImage from '../assets/projects/sudoku.png'
import marioblogImage from '../assets/projects/marioblog.png'
import marioWishesImage from '../assets/projects/mario-wishes.png'
import asciiArtImage from '../assets/projects/ascii-art.png'
import asciiArtNeumorphImage from '../assets/projects/ascii-art-neumorph.png'
import goReloadedImage from '../assets/projects/go-reloaded.png'
import mariobankImage from '../assets/projects/mariobank.png'
import todoListCliImage from '../assets/projects/todo-list-cli.png'
import caesarCipherCliImage from '../assets/projects/caesar-cipher-cli.png'

const projects = [
    {
        title: 'Sudoku Solver',
        description: 'A web-based Sudoku solver.',
        technologies: ['Go', 'JavaScript'],
        image: sudokuImage,
        demo: 'https://sudoku-solver-1-bkw0.onrender.com/',
        github: 'https://github.com/Idogzy/sudoku-solver',
    },
    {
        title: 'Marioblog',
        description: 'A blog application built with Go.',
        technologies: ['Php'],
        image: marioblogImage,
        demo: 'https://marioblog.onrender.com',
        github: 'https://github.com/Idogzy/marioblog',
    },
    {
        title: 'Mario Wishes',
        description: 'A web project built and deployed on Render.',
        technologies: ['Web'],
        image: marioWishesImage,
        demo: 'https://mario-wishes.onrender.com',
        github: 'https://github.com/Idogzy/birthday-wishes',
    },
    {
        title: 'ASCII Art',
        description: 'An ASCII art web application.',
        technologies: ['Go', 'HTML', 'CSS', 'Javascript'],
        image: asciiArtImage,
        demo: 'https://ascii-art-dockerize.onrender.com/',
        github: 'https://github.com/Idogzy/ascii-art-web-docker',
    },
    {
        title: 'ASCII Art Web',
        description: 'A web version of the ASCII art generator.',
        technologies: ['Go', 'HTML', 'CSS', 'Javascript'],
        image: asciiArtNeumorphImage,
        demo: 'https://ascii-art-web-docker.onrender.com/',
        github: 'https://github.com/Idogzy/ascii-art-dockerize',
    },
    {
        title: 'Go-Reloaded',
        description: 'A text transformation web application built with Go.',
        technologies: ['Go', 'HTML', 'CSS'],
        image: goReloadedImage,
        demo: 'https://go-reloaded-maak.onrender.com',
        github: 'https://github.com/Idogzy/go-reloaded',
    },
    {
        title: 'Bank',
        description: 'A command-line banking application built with Python.',
        technologies: ['Python'],
        image: mariobankImage,
        demo: 'https://bank-api-yey2.onrender.com/app',
        github: 'https://github.com/Idogzy/bank',
    },
    {
        title: 'Todo List',
        description: 'A command-line todo list application.',
        technologies: ['Python'],
        image: todoListCliImage,
        github: 'https://github.com/Idogzy/todo-list',
    },
    {
        title: 'Caesar Cipher',
        description: 'A command-line Caesar cipher implementation.',
        technologies: ['Python'],
        image: caesarCipherCliImage,
        github: 'https://github.com/Idogzy/caesar-cipher',
    },
]

export default function Projects() {
    const projectsViewport = useRef<HTMLDivElement>(null)

    const scrollProjects = (direction: 'left' | 'right') => {
        const viewport = projectsViewport.current

        if (!viewport) {
            return
        }

        const maxScroll = viewport.scrollWidth - viewport.clientWidth
        const isAtStart = viewport.scrollLeft <= 2
        const isAtEnd = viewport.scrollLeft >= maxScroll - 2

        if (direction === 'right' && isAtEnd) {
            viewport.scrollTo({ left: 0, behavior: 'smooth' })
            return
        }

        if (direction === 'left' && isAtStart) {
            viewport.scrollTo({ left: maxScroll, behavior: 'smooth' })
            return
        }

        viewport.scrollBy({
            left: direction === 'right'
                ? viewport.clientWidth
                : -viewport.clientWidth,
            behavior: 'smooth',
        })
    }

    return (
        <section id="projects" className="projects">
            <div className="section-heading">
                <p>03 / projects</p>
                <h2>Selected work</h2>
            </div>

            <div className="projects-carousel">
                <button
                    type="button"
                    className="carousel-button"
                    onClick={() => scrollProjects('left')}
                    aria-label="Show previous projects"
                >
                    <ChevronLeft aria-hidden="true" />
                </button>

                <div className="projects-viewport">
                    <div className="projects-grid" ref={projectsViewport}>
                        {projects.map((project) => (
                            <div className="project-card" key={project.title}>
                                {project.image && (
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="project-image"
                                    />
                                )}

                                <div className="project-content">
                                    <h3>{project.title}</h3>
                                    <p>{project.description}</p>

                                    <div className="project-technologies">
                                        {project.technologies.map((technology) => (
                                            <span key={technology}>
                                                {technology}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="project-links">
                                        {project.demo && (
                                            <a
                                                href={project.demo}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="project-demo"
                                            >
                                                Live Demo
                                            </a>
                                        )}

                                        {project.github && (
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="project-github"
                                            >
                                                GitHub
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <button
                    type="button"
                    className="carousel-button"
                    onClick={() => scrollProjects('right')}
                    aria-label="Show next projects"
                >
                    <ChevronRight aria-hidden="true" />
                </button>
            </div>
        </section>
    )
}
