import "./Contact.css";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <div className="section-heading">
          <span>05</span>
          <h2>Let's Connect</h2>
        </div>

        <div className="contact-content">
          <div className="contact-intro">
            <p className="contact-title">
              Have a project, opportunity, or just want to say hello?
            </p>

            <p>
              I'm always open to connecting with people, discussing software
              development, and exploring opportunities where I can learn,
              contribute, and grow.
            </p>

            <div className="contact-details">
              <a href="mailto:magezisumayyah30@gmail.com">
                <FaEnvelope className="contact-icon" />
                <div>
                  <span>Email</span>
                  magezisumayyah30@gmail.com
                </div>
              </a>

              <a
                href="https://github.com/HIBERMAHI"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaGithub className="contact-icon" />
                <div>
                  <span>GitHub</span>
                  github.com/HIBERMAHI
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/magezi-sumayyah-88aab0392/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedin className="contact-icon" />
                <div>
                  <span>LinkedIn</span>
                  linkedin.com/in/magezi-sumayyah
                </div>
              </a>
            </div>
          </div>

          <form className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Your name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="your@email.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="6"
                placeholder="Tell me a little about your message..."
              ></textarea>
            </div>

            <button type="submit" className="contact-button">
              Send Message
              <span>↗</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
