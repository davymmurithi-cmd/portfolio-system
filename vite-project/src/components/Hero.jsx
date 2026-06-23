import { TypeAnimation } from "react-type-animation";

function Hero({ setShowProposal }) {
  return (
    <section className="hero">
      <div className="badge">
        <span className="live-dot"></span>
        Available for work
      </div>

      <h1>
        Hi, I'm <span>David Murithi</span>
      </h1>

      <h2 className="typing-text">
        <TypeAnimation
          sequence={[
            "Software Developer",
            1500,
            "Freelancer",
            1500,
            "Cybersecurity Enthusiast",
            1500,
          ]}
          speed={50}
          repeat={Infinity}
        />
      </h2>

      <p>
        A software developer crafting clean, fast and reliable web experiences
        with <b>React</b>, <b>JavaScript</b> and <b>Python</b>.
      </p>

   <div className="hero-buttons">
  <button
    className="primary-btn"
    onClick={() => setShowProposal(true)}
  >
    Hire Me →
  </button>

  <a
    href="https://wa.me/254705700871?text=Hello%20David,%20I%20saw%20your%20portfolio"
    target="_blank"
    rel="noreferrer"
    className="whatsapp-btn"
  >
    Chat on WhatsApp
  </a>
</div>
    </section>
  );
}

export default Hero;