

import { useEffect, useState } from 'react'
import './styles.css'

const projects = [
  {
    name: 'Weather API App',
    description: 'A Python application using API integration to access weather information.',
    language: 'Python',
    url: 'https://github.com/AakritiSah7/Weather-API-app',
  },
  {
    name: 'Expense Tracker',
    description: 'A command-line application to add, view and manage expenses.',
    language: 'Python',
    url: 'https://github.com/AakritiSah7/Expense-Tracker',
  },
  {
    name: 'Text Editor App',
    description: 'A simple text editor application built using Python.',
    language: 'Python',
    url: 'https://github.com/AakritiSah7/Text-Editor-App',
  },
  {
    name: 'Banking Program',
    description: 'A beginner-friendly banking program implementing basic banking operations.',
    language: 'Python',
    url: 'https://github.com/AakritiSah7/Banking-Program',
  },
]

const skills = [
  'Python',
  'Data Structures & Algorithms',
  'AI / ML',
  'Git & GitHub',
  'Problem Solving',
]

function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem('portfolio-theme') || 'light'
  )

  const [menuOpen, setMenuOpen] = useState(false)
  const [profile, setProfile] = useState(null)
  const [profileError, setProfileError] = useState(false)

  // Apply selected theme
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  // Fetch your actual GitHub profile
  useEffect(() => {
    let active = true

    fetch('https://api.github.com/users/AakritiSah7')
      .then((response) => {
        if (!response.ok) {
          throw new Error('GitHub profile unavailable')
        }
        return response.json()
      })
      .then((data) => {
        if (active) {
          setProfile(data)
        }
      })
      .catch(() => {
        if (active) {
          setProfileError(true)
        }
      })

    return () => {
      active = false
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-wrapper">

      {/* NAVIGATION */}
      <header className="navbar">
        <a className="logo" href="#home" onClick={closeMenu}>
          a<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#github" onClick={closeMenu}>GitHub</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>

        <button
          className="theme-toggle"
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          aria-label="Toggle theme"
        >
          {theme === 'light' ? '☾' : '☀'}
        </button>
      </header>

      <main>

        {/* HERO */}
        <section className="hero section" id="home">
          <div className="hero-content">
            <p className="eyebrow">HELLO, I'M</p>

            <h1>
              Aakriti <span>Sah.</span>
            </h1>

            <h2>
              Mechanical Engineering Student | Aspiring AI/ML Engineer
            </h2>

            <p className="hero-description">
              Learning, experimenting and building my way through Python,
              problem-solving and the world of Artificial Intelligence.
            </p>

            <div className="hero-actions">
              <a className="primary-button" href="#projects">
                Explore my work ↗
              </a>

              <a
                className="secondary-button"
                href="https://github.com/AakritiSah7"
                target="_blank"
                rel="noreferrer"
              >
                GitHub Profile ↗
              </a>
            </div>

            <div className="hero-socials">
              <a
                href="https://github.com/AakritiSah7"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>

              <span>·</span>

              <a
                href="https://www.linkedin.com/in/aakriti-sah/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <div className="hero-side">
            <div className="hero-card">
              <span className="card-number">01 / CURRENT FOCUS</span>

              <div className="code-symbol">&lt; / &gt;</div>

              <h3>Learning by building.</h3>

              <p>
                Exploring programming fundamentals and gradually turning
                what I learn into practical projects.
              </p>

              <div className="focus-tags">
                <span>Python</span>
                <span>AI / ML</span>
                <span>DSA</span>
              </div>
            </div>

            <div className="hero-decoration">A.</div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="section about-section" id="about">
          <div className="section-heading">
            <p className="eyebrow">A LITTLE ABOUT ME</p>
            <h2>
              Curious mind. <span>Continuous learner.</span>
            </h2>
          </div>

          <div className="about-content">
            <p>
              I'm a B.Tech Mechanical Engineering student at NIT Patna,
              interested in exploring the intersection of technology,
              programming and Artificial Intelligence.
            </p>

            <p>
              I started learning Python and gradually became interested in
              problem-solving, Data Structures and Algorithms, and AI/ML.
              Along the way, I've been working on small projects and
              learning through experimentation, mistakes and practice.
            </p>

            <p>
              I'm still at the beginning of this journey, and I'm looking
              forward to learning more, building useful things and
              contributing to open-source projects.
            </p>
          </div>
        </section>

        {/* SKILLS */}
        <section className="section skills-section" id="skills">
          <div className="section-heading">
            <p className="eyebrow">WHAT I'M LEARNING</p>
            <h2>
              Skills & <span>interests.</span>
            </h2>
          </div>

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div className="skill-card" key={skill}>
                <span className="skill-index">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <span>{skill}</span>

                <span className="skill-arrow">↗</span>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section projects-section" id="projects">
          <div className="section-heading project-heading">
            <div>
              <p className="eyebrow">SOME THINGS I'VE BUILT</p>
              <h2>
                Learning through <span>projects.</span>
              </h2>
            </div>

            <a
              className="text-link"
              href="https://github.com/AakritiSah7?tab=repositories"
              target="_blank"
              rel="noreferrer"
            >
              All repositories ↗
            </a>
          </div>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.name}>
                <div className="project-top">
                  <span className="project-number">
                    PROJECT / {String(index + 1).padStart(2, '0')}
                  </span>

                  <span className="project-icon">↗</span>
                </div>

                <h3>{project.name}</h3>

                <p>{project.description}</p>

                <div className="project-bottom">
                  <span className="language-tag">
                    {project.language}
                  </span>

                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View repository ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* GITHUB PROFILE */}
        <section className="section github-section" id="github">
          <div className="section-heading">
            <p className="eyebrow">MY OPEN-SOURCE CORNER</p>

            <h2>
              Find me on <span>GitHub.</span>
            </h2>
          </div>

          <div className="github-card">
            <div className="github-profile">
              {profile?.avatar_url ? (
                <img
                  className="github-avatar"
                  src={profile.avatar_url}
                  alt="Aakriti Sah GitHub profile picture"
                />
              ) : (
                <div className="github-avatar avatar-placeholder">
                  A
                </div>
              )}

              <div>
                <h3>{profile?.name || 'Aakriti Sah'}</h3>

                <p>@AakritiSah7</p>

                <p className="github-bio">
                  {profile?.bio || 'Learning, building and exploring.'}
                </p>
              </div>
            </div>

            <div className="github-stats">
              <div>
                <strong>{profile?.public_repos ?? '—'}</strong>
                <span>Public repositories</span>
              </div>

              <div>
                <strong>{profile?.followers ?? '—'}</strong>
                <span>Followers</span>
              </div>

              <div>
                <strong>{profile?.following ?? '—'}</strong>
                <span>Following</span>
              </div>
            </div>

            {profileError && (
              <p className="github-bio">
                GitHub profile details could not be loaded.
                Please visit the profile directly.
              </p>
            )}

            <a
              className="primary-button"
              href="https://github.com/AakritiSah7"
              target="_blank"
              rel="noreferrer"
            >
              Visit my GitHub ↗
            </a>
          </div>
        </section>

        {/* CONTACT */}
        <section className="section contact-section" id="contact">
          <p className="eyebrow">LET'S CONNECT</p>

          <h2>
            Always open to <span>learning and connecting.</span>
          </h2>

          <p>
            Whether it's about programming, AI/ML, projects or learning
            opportunities, feel free to connect.
          </p>

          <div className="contact-links">
            <a
              className="primary-button"
              href="mailto:aakritisah007@gmail.com"
            >
              Email Me ↗
            </a>

            <a
              className="primary-button"
              href="https://www.linkedin.com/in/aakriti-sah/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>

            <a
              className="secondary-button"
              href="https://github.com/AakritiSah7"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a className="logo" href="#home">
          a<span>.</span>
        </a>

        <p>Designed & built by Aakriti Sah.</p>

        <p>
          © {new Date().getFullYear()} · Still learning, still building.
        </p>
      </footer>
    </div>
  )
}

export default App
