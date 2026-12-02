import "./Hero.css";
import profile from "../assets/images/love.jpg";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-intro">Hi, I'm</p>

        <h1>
          Magezi <span>Sumayyah Hiber</span>
        </h1>

        <h2>Full Stack Software Engineer</h2>

        <p className="hero-description">
          I’m always learning, improving my skills, and exploring better ways to
          build useful and reliable applications.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn-primary">
            View My Work
          </a>

          <a
            href="/Magezi_Sumayyah_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            View Resume
          </a>
        </div>
      </div>

      <div className="hero-image">
        <div className="image-frame">
          <img src={profile} alt="Magezi Sumayyah Hiber" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
