
import './App.css'

const skills = [
  'HTML',
  'CSS',
  'JavaScript',
  'React',
  'Java',
  'C++',
]

function App() {
  return (
    <div className="portfolio">

      {/* Navigation */}
      <nav className="navbar">
        <a href="#home" className="logo">
          CHAMP<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-contact">
          Let's Talk ↗
        </a>
      </nav>

      {/* Hero */}
      <section className="hero" id="home">

        <div className="hero-content">
          <p className="greeting">
            <span className="status-dot"></span>
            HELLO, WORLD! I'M
          </p>

          <h1>
            Sirawit
            <br />
            <span>Ariyawattanawong.</span>
          </h1>

          <h2 className="hero-role">
            Computer Engineering Student
          </h2>

          <p className="description">
            Exploring the intersection of technology,
            creativity and design. Passionate about
            building things and turning ideas into reality.
          </p>

          <div className="hero-interests">
            <span>Art & Design</span>
            <span>UX/UI</span>
            <span>Drawing</span>
            <span>Technology</span>
          </div>

          <div className="hero-buttons">
            <a href="#about" className="btn-primary">
              Explore More ↘
            </a>

            <a href="#projects" className="btn-secondary">
              View Projects ↗
            </a>
          </div>
        </div>

        {/* Profile */}
        <div className="hero-visual">
          <div className="visual-glow"></div>

          <div className="portrait-frame">
            <img
              src="/images/profile.JPG"
              alt="Sirawit Ariyawattanawong"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
              }}
            />
            <div className="photo-fallback">
              <span>CHAMP</span>
              <small>ADD YOUR PHOTO</small>
            </div>
          </div>

          <div className="floating-card">
            <span>BASED IN</span>
            <strong>THAILAND 🇹🇭</strong>
          </div>

          <div className="floating-number">
            01 / PORTFOLIO
          </div>
        </div>

      </section>

      {/* About */}
      <section className="section about" id="about">
        <div className="section-heading">
          <span className="section-label">01 — ABOUT ME</span>
          <h2>
            A LITTLE BIT
            <br />
            <span>ABOUT MYSELF.</span>
          </h2>
        </div>

        <div className="about-content">
          
          <p className="about-intro">
            Hi, I'm Champ. A Computer Engineering
            student at <span className="nowrap">Chiang Mai</span>
           {' '}University.
          </p>

          <p className="about-description">
            I enjoy exploring different forms of creativity,
            from art and drawing to digital design and
            technology. I believe that great ideas can come
            from anywhere, and I love learning new things
            along the way.
          </p>

          <div className="interest-grid">
            <div className="interest-card">
              <span>✳</span>
              <h3>Art & Design</h3>
              <p>UX/UI, visual design and drawing.</p>
            </div>

            <div className="interest-card">
              <span>⌁</span>
              <h3>Nature</h3>
              <p>Finding inspiration in the natural world.</p>
            </div>

            <div className="interest-card">
              <span>☕</span>
              <h3>Coffee</h3>
              <p>A little coffee makes everything better.</p>
            </div>

            <div className="interest-card">
              <span>♫</span>
              <h3>Games & Music</h3>
              <p>Things I enjoy in my free time.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="section skills" id="skills">
        <div className="section-heading">
          <span className="section-label">02 — MY SKILLS</span>
          <h2>
            TOOLS I
            <br />
            <span>WORK WITH.</span>
          </h2>
        </div>

        <p className="skills-description">
          Technologies and programming languages
          I have been learning and working with.
        </p>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={skill}>
              <span className="skill-number">
                0{index + 1}
              </span>
              <h3>{skill}</h3>
              <span className="skill-arrow">↗</span>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="section projects" id="projects">
        <div className="section-heading">
          <span className="section-label">03 — MY WORK</span>
          <h2>
            SELECTED
            <br />
            <span>PROJECTS.</span>
          </h2>
        </div>

        <div className="project-placeholder">
          <span>COMING SOON</span>
          <h3>Something interesting is on the way.</h3>
          <p>
            This space will showcase my projects,
            experiments and creative works.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section className="section contact" id="contact">
        <span className="section-label">04 — GET IN TOUCH</span>

        <h2>
          LET'S CREATE
          <br />
          <span>SOMETHING GREAT.</span>
        </h2>

        <p>
          Have an idea or just want to say hello?
          Feel free to reach out.
        </p>

        <a
          href="https://www.instagram.com/38.dollar/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
          >
            My Artwork ↗
      </a>
      </section>

      <footer>
        <a href="#home" className="logo">
          CHAMP<span>.</span>
        </a>

        <p>DESIGNED & BUILT BY SIRAWIT © 2026</p>

        <a href="#home">BACK TO TOP ↑</a>
      </footer>

    </div>
  )
}

export default App
