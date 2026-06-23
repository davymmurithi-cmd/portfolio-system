import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

function Contact() {
  return (
    <motion.section
      id="contact"
      className="section contact"
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
    >
      <motion.h2 variants={item}>Let’s Work Together</motion.h2>

      <motion.p variants={item} className="contact-subtext">
        I’m available for freelance and full-time opportunities. Let’s build
        something amazing.
      </motion.p>

      {/* CONTACT CARD */}
      <motion.div className="contact-card" variants={item}>
        <p><b>Phone:</b> 0705700871</p>
        <p><b>Email:</b> davy.m.murithi@gmail.com</p>

        <a
          href="https://wa.me/254705700871"
          target="_blank"
          rel="noreferrer"
          className="contact-btn"
        >
          Chat on WhatsApp
        </a>
      </motion.div>

      {/* SOCIAL ICONS */}
      <motion.div className="socials" variants={item}>
        <a
          href="https://www.linkedin.com/in/david-murithi-5a367a33b"
          target="_blank"
          rel="noreferrer"
        >
          <FaLinkedin />
        </a>

        <a
          href="https://wa.me/254705700871"
          target="_blank"
          rel="noreferrer"
        >
          <FaWhatsapp />
        </a>
      </motion.div>
    </motion.section>
  );
}

export default Contact;