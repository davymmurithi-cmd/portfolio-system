function Skills() {
  const skillGroups = [
    {
      title: "Frontend",
      skills: [
        { name: "React", level: 90 },
        { name: "JavaScript (ES6+)", level: 90 },
        { name: "HTML5", level: 95 },
        { name: "CSS3 / Tailwind", level: 85 },
      ],
    },
    {
      title: "Backend",
      skills: [
        { name: "Python", level: 85 },
        { name: "Flask", level: 80 },
        { name: "REST APIs", level: 80 },
        { name: "Node.js (basic)", level: 65 },
      ],
    },
    {
      title: "Database",
      skills: [
        { name: "MySQL", level: 85 },
        { name: "SQLite", level: 80 },
        { name: "Database Design", level: 75 },
      ],
    },
    {
      title: "Tools & DevOps",
      skills: [
        { name: "Git / GitHub", level: 90 },
        { name: "VS Code", level: 95 },
        { name: "Linux CLI", level: 75 },
      ],
    },
    {
      title: "Cybersecurity",
      skills: [
        { name: "Network Basics", level: 70 },
        { name: "TryHackMe Labs", level: 65 },
        { name: "Web Security Basics", level: 70 },
      ],
    },
  ];

  return (
    <section className="section">
      <h2>Skills & Expertise</h2>

      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <div className="skill-card" key={index}>
            <h3>{group.title}</h3>

            {group.skills.map((skill, i) => (
              <div className="skill-item" key={i}>
                <div className="skill-header">
                  <span>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>

                <div className="bar">
                  <div
                    className="bar-fill"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;