import "./About.css";
import profile from "../assets/images/love.jpg";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <div className="section-heading">
          <span>01</span>
          <h2>About Me</h2>
        </div>

        <div className="about-content">
          <div className="about-image">
            <img src={profile} alt="Magezi Sumayyah Hiber" />
          </div>

          <div className="about-text">
           

            <p>
              Through working on different projects, I have developed skills in
              HTML, CSS, JavaScript, React, Node.js, Express.js, MongoDB,
              PostgreSQL, and REST APIs. My project experience has also
              strengthened my problem-solving and debugging abilities, teaching
              me how to identify issues, research solutions, test different
              approaches, and improve my applications.
            </p>

            <p>
              I use Git and GitHub for version control, tracking changes,
              managing code, and collaborating on projects.
            </p>

            <div className="about-details">
              <div>
                <span>Location</span>
                <strong>Uganda-Kampala-Mukono</strong>
              </div>

              <div>
                <span>Role</span>
                <strong>Full Stack Engineer</strong>
              </div>

              <div>
                <span>Focus</span>
                <strong>Web Development</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
