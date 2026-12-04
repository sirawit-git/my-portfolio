
import "./App.css";

function App() {
  return (
    <main className="website">

      {/* Navigation */}
      <nav className="navbar">
        <a href="#" className="logo">
          S<span>.</span>A
        </a>

        <div className="nav-links">
          <a href="#about">ABOUT</a>
          <a href="#interests">INTERESTS</a>
          <a href="#contact">CONTACT</a>
        </div>

        <div className="nav-status">
          <span className="status-dot"></span>
          PERSONAL ARCHIVE / 2026
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">

        <div className="hero-top">
          <span>INDEPENDENT HUMAN PROJECT</span>
          <span>EST. 200X — STILL LOADING...</span>
        </div>

        {/* Background text */}
        <h1 className="hero-title">
          NOT YOUR
          <br />
          <span className="outline-text">AVERAGE</span>
          <br />
          <span className="red-text">PERSON.</span>
        </h1>

        {/* Main profile image */}
        <div className="photo-frame">
          <img
            src="/images/profile.JPG"
            alt="My portrait"
            className="profile-image"
          />
          <span className="photo-label">
            FIG. 001 — THE HUMAN
          </span>
        </div>

        {/* Floating stickers */}
        <div className="sticker sticker-star">
          ✳
        </div>

        <div className="sticker sticker-text">
          NO RULES.
          <br />
          JUST VIBES.
        </div>

        <div className="sticker sticker-circle">
          ★
          <span>EXPLORE ME</span>
        </div>

        <div className="hero-description">
          <p>
            HELLO WORLD,
            <br />
            I'M JUST SOMEONE
            <br />
            WITH TOO MANY
            <span> INTERESTS.</span>
          </p>
        </div>

        <a href="#about" className="explore-button">
          EXPLORE MY WORLD
          <span>↗</span>
        </a>

        <div className="hero-bottom">
          <span>SCROLL TO DISCOVER ↓</span>
          <span>MADE OF RANDOM THINGS & MEMORIES.</span>
        </div>

      </section>

      {/* Marquee */}
      <div className="marquee">
        <div className="marquee-track">
          {Array.from({ length: 4 }).map((_, index) => (
            <span key={index}>
              NO LABELS ✳ JUST ME ✳ NO LABELS ✳ JUST ME ✳
            </span>
          ))}
        </div>
      </div>

      
{/* About Section */}
<section className="about-section" id="about">

  <div className="section-tag">
    [ 001 — ABOUT ME ]
  </div>

  <div className="about-layout">

    {/* LEFT SIDE */}
    <div className="about-left">

      <h2>
        A LITTLE
        <br />
        <span>ABOUT</span> ME.
      </h2>

      <div className="about-text">

        <p>
          Not a resume. Not a portfolio.
          Just a small corner of the internet
          where you can get to know me.
          My thoughts, my interests, my life
          and everything in between.
        </p>

        <p>
          Champ. - Hey! I'm all about freedom,
          art, and design. In my free time,
          I love shooting hoops and sketching
          at cafés. I'm also really into
          theories and open-ended questions
          that make you think. Nice to meet you!
        </p>

      </div>

      <div className="about-note">
        <span>✳</span>
        STILL FIGURING THINGS OUT.
      </div>

    </div>

    {/* RIGHT SIDE - COLLAGE IMAGE */}
    <div className="about-visual">

      <div className="image-sticker">
        NO. 001
      </div>

      <div className="image-tape"></div>

      <div className="about-photo-frame">

        <img
          src="/images/about-photo.jpg"
          alt="A portrait of me"
          className="about-photo"
        />

        <div className="photo-caption">
          <span>THAT'S ME.</span>
          <span>EST. 2026</span>
        </div>

      </div>

      <div className="photo-decoration">
        ✳
      </div>

      <div className="photo-side-text">
        A MOMENT IN MY WORLD
      </div>

    </div>

  </div>

</section>


      {/* Interests Section */}
      <section className="interests-section" id="interests">
        <div className="section-tag">
          [ 002 — THINGS I LIKE ]
        </div>

        <h2>MY UNIVERSE.</h2>

        <div className="interest-grid">
          <div className="interest-card card-basketball">
            <span>01 / SPORTS</span>
            <h3>BASKET<br />BALL.</h3>
            <span className="card-icon">🏀</span>
          </div>

          <div className="interest-card card-music">
            <span>02 / SOUND</span>
            <h3>MUSIC<br />& VIBES.</h3>
            <span className="card-icon">♫</span>
          </div>

          <div className="interest-card card-tech">
            <span>03 / DIGITAL</span>

            <h3>
              TECH<br />
              & GAMES.
            </h3>

          <div className="game-description">
            <span className="game-label">CURRENTLY PLAYING</span>
            <p>
              RoV / Minecraft
              <br />
              Valorant / Roblox
              <br />
              Call of Duty Mobile
            </p>
          </div>

          <span className="card-icon">⌘</span>
          </div>

          <div className="interest-card card-art">
            <span>04 / CREATIVE</span>
            <h3>ART<br />& DESIGN.</h3>
            <span className="card-icon">✳</span>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section" id="contact">
        <span className="section-tag">
          [ 003 — FIND ME ]
        </span>

        <h2>
          LET'S
          <br />
          <span>TALK.</span>
        </h2>

        <a
          href="https://www.instagram.com/38.dollar/"
          target="_blank"
          rel="noreferrer"
          className="instagram-button"
        >
          INSTAGRAM ↗
        </a>
      </section>

      {/* Footer */}
      <footer className="footer">
        <span>© 2026 PERSONAL ARCHIVE</span>
        <span>DESIGNED BY ME, FOR ME.</span>
        <a href="#">BACK TO TOP ↑</a>
      </footer>

    </main>
  );
}

export default App;
