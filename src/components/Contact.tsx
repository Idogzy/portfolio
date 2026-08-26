import { Mail } from 'lucide-react'

function GithubIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
        </svg>
    )
}

function LinkedinIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.32 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM3.54 20.45h3.56V9H3.54v11.45Z" />
        </svg>
    )
}

export default function Contact() {
    return (
        <section id="contact" className="contact">
            <div className="section-heading">
                <p>05 / contact</p>
                <h2>Let's build something useful</h2>
            </div>

            <div className="contact-content">
                <p>
                    Have a project in mind or want to work together?
                    Feel free to reach out.
                </p>

                <a
                    href="mailto:johnidoghor@gmail.com"
                    className="contact-link contact-button"
                >
                    Get In Touch
                </a>

            </div>

            <footer className="footer">
                <div className="footer-socials" aria-label="Contact links">
                    <a
                        href="https://github.com/Idogzy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="footer-social"
                        aria-label="GitHub"
                    >
                        <GithubIcon />
                    </a>
                    <a
                        href="https://www.linkedin.com/in/john-idoghor-62051b147"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="footer-social"
                        aria-label="LinkedIn"
                    >
                        <LinkedinIcon />
                    </a>
                    <a
                        href="mailto:johnidoghor@gmail.com"
                        className="footer-social"
                        aria-label="Email"
                    >
                        <Mail aria-hidden="true" />
                    </a>
                </div>
                <p>© 2026 John Idoghor. All rights reserved.</p>
            </footer>
        </section>
    )
}