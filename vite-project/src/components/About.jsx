import { motion } from "framer-motion";
import { FaGraduationCap } from "react-icons/fa";
import { BsCodeSlash } from "react-icons/bs";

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

function About() {
  return (
    <motion.section
      id="about"
      className="section about"
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
    >
      <motion.small variants={item} className="about-tag">
        ABOUT ME
      </motion.small>

      <motion.h2 variants={item}>
        A developer with a foundation in ICT.
      </motion.h2>

      <motion.p variants={item}>
        I hold a Bachelor's degree in Information Communication Technology from{" "}
        <b>KCA University</b>. My focus is on building products that are simple
        to use and a pleasure to maintain.
      </motion.p>

      <motion.p variants={item}>
        From responsive interfaces to backend systems, I enjoy turning ideas
        into real-world applications — one line of code at a time.
      </motion.p>

      {/* PREMIUM CARDS */}
      <div className="about-cards">
        <motion.div className="about-card" variants={item} whileHover={{ y: -8 }}>
          <FaGraduationCap className="about-icon" />
          <h3>Education</h3>
          <p>BSc. ICT</p>
          <span>KCA University</span>
        </motion.div>

        <motion.div className="about-card" variants={item} whileHover={{ y: -8 }}>
          <BsCodeSlash className="about-icon" />
          <h3>Development</h3>
          <p>React • Python</p>
          <span>Frontend + Backend</span>
        </motion.div>
      </div>
    </motion.section>
  );
}

export default About;