import "./Projects.css";

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">
        <div className="section-heading">
          <span>03</span>
          <h2>Selected Projects</h2>
        </div>

        <p className="projects-intro">
          A selection of projects I've built while developing my skills in
          frontend, backend, databases, and full-stack application development.
        </p>

        {/* PROJECT 1 */}

        <article className="project-card">
          <div className="project-info">
            <span className="project-label">01 / Full Stack</span>

            <h3>Nyondo Hardware Management System</h3>

            <p>
              A hardware inventory, sales, and credit management system designed
              to help manage products, customer transactions, suppliers, and
              stock efficiently.
            </p>

            <div className="project-technologies">
              <span>Node.js</span>
              <span>Express.js</span>
              <span>MongoDB</span>
              <span>Mongoose</span>
              <span>JavaScript</span>
            </div>

            <div className="project-links">
              <a
                href="https://github.com/HIBERMAHI/Precious"
                className="project-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>

              <a
                href="https://precious-93nz.onrender.com"
                className="project-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                Live Demo ↗
              </a>
            </div>
          </div>

          <div className="project-visual">
            <div className="project-placeholder">
              <span>NYONDO</span>
              <small>Hardware Management System</small>
            </div>
          </div>
        </article>

        {/* PROJECT 2 */}

        <article className="project-card project-reverse">
          <div className="project-info">
            <span className="project-label">02 / Full Stack</span>

            <h3>MiniTube</h3>

            <p>
              A video-sharing application where users can upload videos, add
              thumbnails, and watch uploaded content through a simple and
              responsive interface.
            </p>

            <div className="project-technologies">
              <span>React</span>
              <span>Node.js</span>
              <span>Express.js</span>
              <span>MongoDB</span>
              <span>Multer</span>
            </div>

            <div className="project-links">
              <a href="#" className="project-link">
                GitHub ↗
              </a>

              <a href="#" className="project-link">
                Live Demo ↗
              </a>
            </div>
          </div>

          <div className="project-visual">
            <div className="project-placeholder">
              <span>MINITUBE</span>
              <small>Video Upload & Watch Application</small>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

export default Projects;
