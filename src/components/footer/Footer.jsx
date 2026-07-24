import "./footer.css";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa";

function Footer() {
  return (
    <footer
  className="footer"
  data-aos="fade-up"
>

      <a href="#home" className="back-top">
        <FaArrowUp />
      </a>

      <h2>Guyo Boru</h2>

      <p>
        Information System Student | Java & React Full Stack Developer
      </p>

      <div className="footer-social">

        <a
          href="https://github.com/Guyo-Boru"
          target="_blank"
          rel="noreferrer"
        >
          <FaGithub />
        </a>

        <a
          href="https://www.linkedin.com/in/guyo-boru"
          target="_blank"
          rel="noreferrer"
        >
          <FaLinkedin />
        </a>

        <a href="mailto:guyoboruhalake1@gmail.com">
          <FaEnvelope />
        </a>

      </div>

      <p className="copyright">
        © {new Date().getFullYear()} Guyo Boru. All Rights Reserved.
      </p>

    </footer>
  );
}

export default Footer;