import profileImage from '../assets/profile_pic.png'

export default function Hero() {
    return (
        <section id="hero" className="hero">
            <div className="hero-inner">
                <div className="hero-content">
                <p className="hero-intro">Hello, I'm</p>

                <h1>John<br /><em>Idoghor</em></h1>

                <div className="hero-role">
                    <span>//</span> Web Developer &amp; Software Builder
                </div>

                <p className="hero-description">
                    I build practical web applications and reliable software
                    tools with clean code, thoughtful interfaces, and a focus
                    on solving real problems.
                </p>

                <div className="hero-buttons">
                    <a href="#projects">View My Work <span aria-hidden="true">→</span></a>
                    <a href="#contact">Contact Me</a>
                </div>

                <div className="hero-stats" aria-label="Quick facts">
                    <div>
                        <strong>9+</strong>
                        <span>Projects built</span>
                    </div>
                    <div>
                        <strong>Go · Python</strong>
                        <span>Core languages</span>
                    </div>
                </div>
                </div>

                <div className="hero-portrait">
                    <div className="portrait-frame">
                        <img src={profileImage} alt="John Idoghor" />
                    </div>
                    <span className="portrait-label">Available for meaningful work</span>
                </div>
            </div>
            <a className="scroll-hint" href="#about">
                <span>Scroll to explore</span>
                <i aria-hidden="true" />
            </a>
        </section>
    )
}