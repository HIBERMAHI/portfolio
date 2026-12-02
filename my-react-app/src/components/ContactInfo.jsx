import "./ContactInfo.css";

function ContactInfo() {
  return (
    <div className="contact-info">

      <h2>Get In Touch</h2>

      <p>
        I am always open to discussing new projects,
        opportunities, and collaborations.
      </p>


      <div className="contact-item">
        <h3>Email</h3>
        <p>
          <a href="mailto:magezisumayyah@gmail.com">
            magezisumayyah@gmail.com
          </a>
        </p>
      </div>


      <div className="contact-item">
        <h3>Phone</h3>
        <p>
          <a href="tel:+256789730185">
            256789730185
          </a>
        </p>
      </div>


      <div className="contact-item">
        <h3>Location</h3>
        <p>Mukono</p>
      </div>


      <div className="contact-item">
        <h3>LinkedIn</h3>
        <p>
          <a 
            href="https://www.linkedin.com/in/magezi-sumayyah-88aab0392"
            target="_blank"
            rel="noopener noreferrer"
          >
            Magezi Sumayyah
          </a>
        </p>
      </div>


      <div className="contact-item">
        <h3>GitHub</h3>
        <p>
          <a 
            href="https://github.com/HIBERMAHI"
            target="_blank"
            rel="noopener noreferrer"
          >
            github.com/your-profile
          </a>
        </p>
      </div>


    </div>
  );
}

export default ContactInfo;