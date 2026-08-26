import profileImage from '../assets/profile_pic.png'

export default function About() {
    return (
        <section id="about" className="about">
            <div className="section-heading">
                <p>01 / about</p>
                <h2>Building with purpose</h2>
            </div>

            <div className="about-content">
                <div className="about-image-frame">
                    <img
                        src={profileImage}
                        alt="John Idoghor"
                        className="about-image"
                    />
                </div>

                <div className="about-text">
                    <h3>Turning ideas into useful digital experiences.</h3>

                    <p>
                        I'm a web developer focused on building clean,
                        responsive and user-friendly websites. I enjoy
                        turning ideas into functional digital experiences.
                    </p>

                    <p>
                        I work with modern web technologies and I'm
                        constantly learning and improving my skills.
                    </p>

                    <div className="about-badges">
                        <span>Web development</span>
                        <span>Backend systems</span>
                        <span>Always learning</span>
                    </div>
                </div>
            </div>
        </section>
    )
}