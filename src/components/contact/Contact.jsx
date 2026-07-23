import "./contact.css";

import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="contact">

      <div className="section-title">
        <h2>Contact Me</h2>
        <p>Let's connect and build something amazing together.</p>
      </div>

      <div className="contact-container">

        <div className="contact-info">

          <div className="info-box">
            <FaEnvelope />
            <div>
              <h3>Email</h3>
              <p>guyoboru414@gmail.com</p>
            </div>
          </div>

          <div className="info-box">
            <FaPhone />
            <div>
              <h3>Phone</h3>
              <p>+251 900 522 043</p>
            </div>
          </div>

          <div className="info-box">
            <FaMapMarkerAlt />
            <div>
              <h3>Location</h3>
              <p>Addis Ababa, Ethiopia</p>
            </div>
          </div>

          <div className="social-links">

            <a
              href="https://github.com/YOUR_GITHUB"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/in/YOUR_LINKEDIN"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>

          </div>

        </div>

        <form className="contact-form">

          <input
            type="text"
            placeholder="Your Name"
          />

          <input
            type="email"
            placeholder="Your Email"
          />

          <input
            type="text"
            placeholder="Subject"
          />

          <textarea
            rows="6"
            placeholder="Your Message"
          ></textarea>

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;