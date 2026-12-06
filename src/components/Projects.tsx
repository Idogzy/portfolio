import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import customerFeedbackAnalyzerImage from '../assets/projects/customer-feedback-analyzer.png'
import marioblogImage from '../assets/projects/marioblog.png'
import mariobankImage from '../assets/projects/mariobank.png'
import storyBlogImage from '../assets/projects/story-blog.png'

const projects = [
    {
        title: 'Bank API',
        description: 'A FastAPI banking application for account registration, balances, deposits, withdrawals, transfers, and transaction history, backed by PostgreSQL or SQLite.',
        technologies: ['Python', 'FastAPI', 'PostgreSQL', 'SQLite'],
        image: mariobankImage,
        github: 'https://github.com/Idogzy/bank-api',
    },
    {
        title: 'Story Blog',
        description: 'A Flask blog for publishing and browsing stories, with an authenticated admin dashboard for managing posts and featured images.',
        technologies: ['Python', 'Flask', 'SQLite'],
        image: storyBlogImage,
        demo: 'https://story-blog-cs4a.onrender.com/',
        github: 'https://github.com/Idogzy/story-blog',
    },
    {
        title: 'Customer Feedback Analyzer',
        description: 'A collaborative Flask application that collects categorized customer feedback, applies rule-based sentiment and topic analysis, and presents feedback analytics.',
        technologies: ['Python', 'Flask', 'PostgreSQL'],
        image: customerFeedbackAnalyzerImage,
        demo: 'https://customer-feedback-analyzer-two.vercel.app/',
        github: 'https://github.com/Idogzy/customer-feedback-analyzer',
    },
    {
        title: 'Mario Blog',
        description: 'A Go-powered blog for publishing posts, with reader comments and reactions and an admin panel for post and profile management; content is stored in JSON files.',
        technologies: ['Go', 'HTML', 'CSS'],
        image: marioblogImage,
        demo: 'https://marioblog.onrender.com/',
        github: 'https://github.com/Idogzy/marioblog',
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
