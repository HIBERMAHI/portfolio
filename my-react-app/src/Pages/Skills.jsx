import "./Skills.css";

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">

        <div className="section-heading">
          <span>02</span>
          <h2>Skills</h2>
        </div>

        <p className="skills-intro">
          Technologies and tools I use to design, build, and manage
          modern web applications.
        </p>

        <div className="skills-grid">

          {/* FRONTEND */}

          <div className="skill-card">
            <div className="skill-number">01</div>

            <h3>Frontend</h3>

            <p>
              Building responsive and user-friendly interfaces with
              modern frontend technologies.
            </p>

            <div className="skill-list">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>React</span>
              <span>Vue</span>
            </div>
          </div>

          {/* BACKEND */}

          <div className="skill-card">
            <div className="skill-number">02</div>

            <h3>Backend</h3>

            <p>
              Developing APIs and server-side applications that handle
              application logic and data.
            </p>

            <div className="skill-list">
              <span>Node.js</span>
              <span>Express.js</span>
              <span>REST APIs</span>
            </div>
          </div>

          {/* DATABASE */}

          <div className="skill-card">
            <div className="skill-number">03</div>

            <h3>Database</h3>

            <p>
              Designing and working with databases to store and manage
              application data efficiently.
            </p>

            <div className="skill-list">
              <span>MongoDB</span>
              <span>PostgreSQL</span>
              <span>Mongoose</span>
            </div>
          </div>

          {/* TOOLS */}

          <div className="skill-card">
            <div className="skill-number">04</div>

            <h3>Tools</h3>

            <p>
              Tools I use for development, version control, design,
              and project management.
            </p>

            <div className="skill-list">
              <span>Git</span>
              <span>GitHub</span>
              <span>VS Code</span>
              <span>Figma</span>
              <span>Canva</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Skills;