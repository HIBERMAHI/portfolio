import "./Experience.css";

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="experience-container">

        <div className="section-heading">
          <span>05</span>
          <h2>Experience</h2>
        </div>

        <div className="experience-content">

          {/* NYONDO CARD */}
          <div className="experience-item">
            <div className="experience-date">2026</div>

            <div className="experience-details">
              <h3>NYONDO Hardware Management System</h3>
              <h4>Refactory Academy</h4>

              <p>
                Developed a hardware management system for managing stock,
                sales, suppliers, credit, and customer deposits.
              </p>

              <p>
                <strong>Technologies:</strong> Node.js, Express.js, MongoDB,
                Mongoose, Pug, CSS, and JavaScript.
              </p>

              <p>
                <strong>Version Control:</strong> Used Git and GitHub for code
                management, branching, commits, merging, pushing, and
                collaborative development.
              </p>

              <p>
                <strong>Achievement:</strong> Earned a Certificate in Software
                Engineering (CSE).
              </p>
            </div>
          </div>

          {/* INDUSTRIAL TRAINING CARD */}
          <div className="experience-item">
            <div className="experience-date">Currently Ongoing</div>

            <div className="experience-details">
              <h3>Industrial Training</h3>
              <h4>Refactory Academy</h4>

              <p>
                Currently undergoing industrial training at Refactory Academy,
                gaining practical experience through real-world software
                development projects and hands-on technical work.
              </p>

              <p>
                <strong>Focus:</strong> Applying software engineering knowledge,
                solving problems, working on projects, and improving
                professional development skills.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Experience;