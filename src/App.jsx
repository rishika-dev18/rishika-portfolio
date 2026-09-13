import { useEffect } from "react";
import "./App.css";
import profile from "./assets/profile.png";


function App() {
  useEffect(() => {
    // Typing animation
    const nameElement = document.getElementById("typeName");
    const roleElement = document.getElementById("typeRole");

    const nameText = "Rishika Anuragi";
    const roleText = "Frontend Developer";

    let nameIndex = 0;
    let roleIndex = 0;

    function typeName() {
      if (nameElement && nameIndex < nameText.length) {
        nameElement.textContent += nameText.charAt(nameIndex);
        nameIndex++;
        setTimeout(typeName, 80);
      } else {
        setTimeout(typeRole, 300);
      }
    }

    function typeRole() {
      if (roleElement && roleIndex < roleText.length) {
        roleElement.textContent += roleText.charAt(roleIndex);
        roleIndex++;
        setTimeout(typeRole, 70);
      }
    }

    typeName();

    // Mobile menu
    const menuToggle = document.getElementById("menuToggle");
    const sidenav = document.getElementById("sidenav");

    function toggleMenu() {
      if (!menuToggle || !sidenav) return;

      menuToggle.classList.toggle("open");
      sidenav.classList.toggle("open");

      menuToggle.setAttribute(
        "aria-expanded",
        sidenav.classList.contains("open")
      );
    }

    if (menuToggle) {
      menuToggle.addEventListener("click", toggleMenu);
    }

    // Close mobile menu after clicking a navigation link
    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (sidenav && menuToggle) {
          sidenav.classList.remove("open");
          menuToggle.classList.remove("open");
          menuToggle.setAttribute("aria-expanded", "false");
        }
      });
    });

    // Scroll progress + active navigation
    const progressFill = document.getElementById("progressFill");
    const sections = document.querySelectorAll("main section");

    function handleScroll() {
      const scrollTop = window.scrollY;
      const documentHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const progress =
        documentHeight > 0 ? (scrollTop / documentHeight) * 100 : 0;

      if (progressFill) {
        progressFill.style.width = `${progress}%`;
      }

      let currentSection = "home";

      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 200;

        if (scrollTop >= sectionTop) {
          currentSection = section.id;
        }
      });

      navLinks.forEach((link) => {
        link.classList.toggle(
          "active",
          link.dataset.section === currentSection
        );
      });
    }

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    // Contact form → Gmail
    const contactForm = document.getElementById("contactForm");

    function handleSubmit(event) {
      event.preventDefault();

      const name = document.getElementById("cf-name")?.value || "";
      const email = document.getElementById("cf-email")?.value || "";
      const message = document.getElementById("cf-message")?.value || "";

      const subject = encodeURIComponent(
        `Portfolio contact from ${name}`
      );

      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
      );

      window.location.href =
        `mailto:rishikaanuragi18@gmail.com?subject=${subject}&body=${body}`;
    }

    if (contactForm) {
      contactForm.addEventListener("submit", handleSubmit);
    }

    // Cleanup
    return () => {
      if (menuToggle) {
        menuToggle.removeEventListener("click", toggleMenu);
      }

      navLinks.forEach((link) => {
        link.removeEventListener("click", () => {});
      });

      window.removeEventListener("scroll", handleScroll);

      if (contactForm) {
        contactForm.removeEventListener("submit", handleSubmit);
      }
    };
  }, []);

  return (
    <>
      {/* Progress bar */}
      <div className="progress-rail" aria-hidden="true">
        <div className="progress-fill" id="progressFill"></div>
      </div>

      {/* Side Navigation */}
      <nav className="sidenav" id="sidenav">
        <div className="brand">
          <span className="brand-mark">RA</span>
        </div>

        <ul className="nav-list">
          <li>
            <a href="#home" className="nav-link active" data-section="home">
              <span className="tag">01</span>
              home
            </a>
          </li>

          <li>
            <a href="#about" className="nav-link" data-section="about">
              <span className="tag">02</span>
              about
            </a>
          </li>

          <li>
            <a href="#skills" className="nav-link" data-section="skills">
              <span className="tag">03</span>
              skills
            </a>
          </li>

          <li>
            <a href="#learning" className="nav-link" data-section="learning">
              <span className="tag">04</span>
              learning
            </a>
          </li>

          <li>
            <a href="#education" className="nav-link" data-section="education">
              <span className="tag">05</span>
              education
            </a>
          </li>

          <li>
            <a
              href="#certifications"
              className="nav-link"
              data-section="certifications"
            >
              <span className="tag">06</span>
              certs
            </a>
          </li>

          <li>
            <a href="#contact" className="nav-link" data-section="contact">
              <span className="tag">07</span>
              contact
            </a>
          </li>
        </ul>

        <div className="side-socials">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            GH
          </a>

          <a
            href="https://www.linkedin.com/in/rishika-anuragi-4915ba379/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            IN
          </a>

          <a
            href="mailto:rishikaanuragi18@gmail.com"
            aria-label="Email"
          >
            @
          </a>
        </div>
      </nav>

      {/* Mobile menu button */}
      <button
        className="menu-toggle"
        id="menuToggle"
        aria-label="Toggle menu"
        aria-expanded="false"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <main>
        {/* HOME */}
        <section id="home" className="section hero">
          <div className="hero-inner">
            <div className="profile-photo">
            <img src={profile} alt="Rishika Anuragi" />
            </div>
            <p className="hero-kicker">portfolio · v1.0</p>

            <div className="terminal">
              <div className="terminal-bar">
                <span className="dot red"></span>
                <span className="dot yellow"></span>
                <span className="dot green"></span>

                <span className="terminal-title">
                  rishika@portfolio ~
                </span>
              </div>

              <div className="terminal-body">
                <p className="line">
                  <span className="prompt">$</span> whoami
                </p>

                <h1 className="type-target" id="typeName"></h1>

                <p className="line">
                  <span className="prompt">$</span> role --current
                </p>

                <p className="type-role" id="typeRole"></p>

                <p className="cursor-line">
                  <span className="prompt">$</span>{" "}
                  <span className="blink-cursor">▍</span>
                </p>
              </div>
            </div>

            <p className="hero-blurb">
              BCA student building interfaces and solving problems one
              commit at a time. Currently looking for an internship where
              I can turn what I've learned into something people actually
              use.
            </p>

            <div className="hero-actions">
              <a href="#contact" className="btn btn-primary">
                Get in touch
              </a>

              <a
              href="/Rishika_Anuragi_Resume.pdf"
              className="btn btn-ghost"
      
              download
              >
              Download résumé
            </a>
              
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="section">
          <div className="section-head">
            <span className="section-num">02</span>
            <h2>About</h2>
          </div>

          <div className="about-grid">
            <div className="about-text">
              <p>
                I'm a Bachelor of Computer Applications student at{" "}
                <strong>
                  Allenhouse Business School (CSJM University)
                </strong>
                , expected to graduate in <strong>2028</strong>. My focus
                so far has been web development and programming — HTML,
                CSS, C, C++, and Python — with a growing interest in
                building things that live on the front end.
              </p>

              <p>
                I like projects that force me to make actual decisions:
                layout, structure, how something should feel to use.
                Outside of coursework, I'm building a habit of shipping
                small, complete things rather than half-finished big ones.
              </p>
            </div>

            <dl className="about-facts">
              <div className="fact">
                <dt>Degree</dt>
                <dd>BCA, Computer Applications</dd>
              </div>

              <div className="fact">
                <dt>College</dt>
                <dd>Allenhouse Business School</dd>
              </div>

              <div className="fact">
                <dt>Graduating</dt>
                <dd>2028</dd>
              </div>

              <div className="fact">
                <dt>Based in</dt>
                <dd>Hamirpur, Uttar Pradesh</dd>
              </div>

              <div className="fact">
                <dt>Looking for</dt>
                <dd>Frontend / web dev internship</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="section">
          <div className="section-head">
            <span className="section-num">03</span>
            <h2>Skills</h2>
          </div>

          <div className="skills-grid">
            <div className="skill-group">
              <h3>Languages</h3>

              <ul className="chip-list">
                <li className="chip">C</li>
                <li className="chip">C++</li>
                <li className="chip">Python</li>
              </ul>
            </div>

            <div className="skill-group">
              <h3>Web</h3>

              <ul className="chip-list">
                <li className="chip">HTML</li>
                <li className="chip">CSS</li>
                <li className="chip">JavaScript</li>
              </ul>
            </div>

            <div className="skill-group">
              <h3>Tools &amp; platforms</h3>

              <ul className="chip-list">
                <li className="chip">Git</li>
                <li className="chip">GitHub</li>
              </ul>
            </div>

            <div className="skill-group">
              <h3>Core</h3>

              <ul className="chip-list">
                <li className="chip">Problem solving</li>
                <li className="chip">Responsive design</li>
              </ul>
            </div>
          </div>

          <div className="project-card">
            <div className="project-head">
              <h3>Personal Portfolio Website</h3>
              <span className="project-tag">
                React.js · HTML · CSS
              </span>
            </div>

            <ul className="project-points">
              <li>
                Built a responsive personal site in React to showcase
                skills, education, certifications and projects.
              </li>

              <li>
                Structured the UI as reusable React components with a
                clean, professional interface.
              </li>

              <li>
                Designed a responsive layout that holds up across screen
                sizes.
              </li>

              <li>
                Organised content into clear sections for easy navigation.
              </li>
            </ul>
          </div>
        </section>

        {/* LEARNING */}
        <section id="learning" className="section">
          <div className="section-head">
            <span className="section-num">04</span>
            <h2>Currently learning</h2>
          </div>

          <div className="learning-grid">
            <div className="learning-card">
              <h3>JavaScript</h3>
              <p>
                Moving from static pages to interactive ones — DOM
                manipulation, events, and cleaner logic.
              </p>
            </div>

            <div className="learning-card">
              <h3>React.js</h3>
              <p>
                Component thinking, props and state, and building UI
                that's easy to reuse and extend.
              </p>
            </div>

            <div className="learning-card">
              <h3>Git &amp; GitHub</h3>
              <p>
                Version control habits — branching, commits that make
                sense, and a portfolio worth showing.
              </p>
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" className="section">
          <div className="section-head">
            <span className="section-num">05</span>
            <h2>Education</h2>
          </div>

          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-date">2025 — 2028</div>

              <div className="timeline-content">
                <h3>
                  Bachelor of Computer Applications (BCA)
                </h3>

                <p>
                  Allenhouse Business School, CSJM University —
                  currently pursuing
                </p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-date">2023 — 2024</div>

              <div className="timeline-content">
                <h3>Senior Secondary (Class 12)</h3>

                <p>Seth Chhotelal Academy, Rath — 72%</p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-date">2021 — 2022</div>

              <div className="timeline-content">
                <h3>Secondary School (Class 10)</h3>

                <p>Seth Chhotelal Academy — 74%</p>
              </div>
            </div>
          </div>
        </section>

        {/* CERTIFICATIONS */}
        <section id="certifications" className="section">
          <div className="section-head">
            <span className="section-num">06</span>
            <h2>Certifications</h2>
          </div>

          <div className="cert-list">
            <div className="cert-item">
              <h3>AI DevOps Analyst</h3>
              <p>Skill India Digital Hub · 2026</p>
            </div>

            <div className="cert-item">
              <h3>MATH MANIA 2026</h3>
              <p>
                Certificate of Participation · Allenhouse Business
                School · 2026
              </p>
            </div>

            <div className="cert-item">
              <h3>ISP 58 First Trainings Contest Webinar</h3>
              <p>
                International Student Partner Team · 2026
              </p>
            </div>

            <div className="cert-item">
              <h3>ICCNSML-25</h3>
              <p>
                3rd Int'l Conference on Cryptology &amp; Network
                Security with ML · Certificate of Participation ·
                Allenhouse Institute of Technology · 2025
              </p>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section contact-section">
          <div className="section-head">
            <span className="section-num">07</span>
            <h2>Contact</h2>
          </div>

          <div className="contact-grid">
            <div className="contact-info">
              <p>
                Have an internship opening or just want to say hi? The
                fastest way to reach me is email — the form sends it
                straight to my Gmail.
              </p>

              <ul className="contact-links">
                <li>
                  <span className="contact-label">Email</span>
                  <a href="mailto:rishikaanuragi18@gmail.com">
                    rishikaanuragi18@gmail.com
                  </a>
                </li>

                <li>
                  <span className="contact-label">Phone</span>
                  <a href="tel:+919559240854">
                    +91 95592 40854
                  </a>
                </li>

                <li>
                  <span className="contact-label">LinkedIn</span>
                  <a
                    href="https://www.linkedin.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    linkedin.com/in/rishika-anuragi
                  </a>
                </li>

                <li>
                  <span className="contact-label">GitHub</span>
                  <a
                    href="https://github.com/rishika-dev18"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                  >
                    github.com/rishika-anuragi
                  </a>
                </li>
              </ul>
            </div>

            <form className="contact-form" id="contactForm">
              <label>
                Name
                <input
                  type="text"
                  name="name"
                  id="cf-name"
                  required
                  placeholder="Your name"
                />
              </label>

              <label>
                Email
                <input
                  type="email"
                  name="email"
                  id="cf-email"
                  required
                  placeholder="you@example.com"
                />
              </label>

              <label>
                Message
                <textarea
                  name="message"
                  id="cf-message"
                  rows="4"
                  required
                  placeholder="What's this about?"
                ></textarea>
              </label>

              <button
                type="submit"
                className="btn btn-primary full"
              >
                Send via Gmail
              </button>

              <p className="form-note">
                Opens Gmail with your message pre-filled — nothing is
                sent without you hitting send there.
              </p>
            </form>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="site-footer">
          <p>Designed &amp; built by Rishika Anuragi · 2026</p>
        </footer>
      </main>
    </>
  );
}

export default App;