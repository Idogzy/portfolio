const skillGroups = [
    {
        title: 'Languages',
        icon: '</>',
        skills: ['Go', 'Python', 'JavaScript', 'PHP'],
    },
    {
        title: 'Web & data',
        icon: '◈',
        skills: ['HTML', 'CSS', 'Laravel', 'MySQL'],
    },
    {
        title: 'Tools',
        icon: '⚙',
        skills: ['Git', 'Bootstrap', 'Responsive design', 'Problem solving'],
    },
]

export default function Skills() {
    return (
        <section id="skills" className="skills">
            <div className="section-heading">
                <p>02 / toolkit</p>
                <h2>What I work with</h2>
            </div>

            <div className="skills-grid">
                {skillGroups.map((group) => (
                    <div className="skill-group" key={group.title}>
                        <h3><span>{group.icon}</span>{group.title}</h3>
                        <div className="skill-cards">
                            {group.skills.map((skill) => (
                                <span className="skill-card" key={skill}>{skill}</span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}