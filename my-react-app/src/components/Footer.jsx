import "./Footer.css";

import { FaGithub, FaLinkedinIn } from "react-icons/fa";

import {
  FiArrowUp,
  FiUser,
  FiCode,
  FiFolder,
  FiBookOpen,
  FiBriefcase,
  FiMail,
} from "react-icons/fi";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          {/* Brand */}
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              MSH<span>.</span>
            </a>

            <p>
              Full Stack Software Engineer building practical and user-focused
              web applications.
            </p>
          </div>

          {/* Navigation */}
          <div className="footer-links">
            <a href="#about">
              <FiUser />
              <span>About</span>
            </a>

            <a href="#skills">
              <FiCode />
              <span>Skills</span>
            </a>

            <a href="#projects">
              <FiFolder />
              <span>Projects</span>
            </a>

            <a href="#education">
              <FiBookOpen />
              <span>Education</span>
            </a>

            <a href="#experience">
              <FiBriefcase />
              <span>Experience</span>
            </a>

            <a href="#contact">
              <FiMail />
              <span>Contact</span>
            </a>
          </div>

          {/* Socials */}
          <div className="footer-socials">
            <a
              href="https://github.com/HIBERMAHI"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
              <span>GitHub</span>
              <FiArrowUp className="external-icon" />
            </a>

            <a
              href="https://www.linkedin.com/in/magezi-sumayyah-88aab0392/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn />
              <span>LinkedIn</span>
              <FiArrowUp className="external-icon" />
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Magezi Sumayyah Hiber. All rights
            reserved.
          </p>

          <a href="#home" className="back-to-top">
            Back to top
            <FiArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
