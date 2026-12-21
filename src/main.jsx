import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Github, Linkedin, Sun, Moon,
  Menu, X, Code2, GraduationCap, Terminal, GitBranch, Sparkles, ExternalLink,
  BookOpen, Braces, Cpu, Layers3, CloudSun, Wallet, FileText, Landmark,
  CircleDot, Activity, GitCommitHorizontal
} from 'lucide-react'
import './styles.css'

const GITHUB = 'https://github.com/AakritiSah7'
const LINKEDIN = 'https://www.linkedin.com/in/aakriti-sah/'
const projects = [
  {
    name: 'Weather API App', type: 'API project', icon: CloudSun, number: '01',
    description: 'A project exploring how an application can work with weather data through an API.',
    link: 'https://github.com/AakritiSah7/Weather-API-app',
    commit: 'https://github.com/AakritiSah7/Weather-API-app/commit/638061f3180baf0a9dad9d887b4da246ef4decc7',
    note: 'Repository details'
  },
  {
    name: 'Expense Tracker', type: 'Python project', icon: Wallet, number: '02',
    description: 'A small Python project for recording and reviewing expenses.',
    link: 'https://github.com/AakritiSah7/Expense-Tracker',
    commit: 'https://github.com/AakritiSah7/Expense-Tracker/commit/682d04c92ca928eb33d108cf81f8b93216d3d68b',
    note: 'Repository details'
  },
  {
    name: 'Text Editor App', type: 'Application', icon: FileText, number: '03',
    description: 'A text editor application built as part of hands-on programming practice.',
    link: 'https://github.com/AakritiSah7/Text-Editor-App',
    commit: 'https://github.com/AakritiSah7/Text-Editor-App/commit/0d2ead960df8151828bdf69a77f7e317d00e6a37',
    note: 'Repository details'
  },
  {
    name: 'Banking Program', type: 'Python project', icon: Landmark, number: '04',
    description: 'A beginner project focused on practising programming logic through a banking-themed program.',
    link: 'https://github.com/AakritiSah7/Banking-Program',
    commit: 'https://github.com/AakritiSah7/Banking-Program/commit/c7c32badbea644353ef9f597486530ffbfc0fe12',
    note: 'Repository details'
  }
]

const learning = [
  ['Python programming', 'Strengthening fundamentals and writing small programs.', 'In progress'],
  ['Data Structures & Algorithms', 'Practising core concepts and learning to approach problems.', 'In progress'],
  ['Problem-solving', 'Working through coding challenges on LeetCode.', 'Practising'],
  ['Artificial Intelligence & Machine Learning', 'Exploring the foundations and possible applications.', 'Exploring'],
  ['Open-source contribution', 'Learning how collaborative projects work and how to contribute.', 'Exploring']
]

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'light')
  const [menuOpen, setMenuOpen] = useState(false)
  const [repos, setRepos] = useState([])
  const [repoState, setRepoState] = useState('loading')
  const [profile, setProfile] = useState(null)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  useEffect(() => {
    let active = true
    fetch('https://api.github.com/users/AakritiSah')
      .then(r => { if (!r.ok) throw new Error('Profile unavailable'); return r.json() })
      .then(data => { if (active) setProfile(data) })
      .catch(() => {})
    fetch('https://api.github.com/users/AakritiSah/repos?sort=updated&per_page=100')
      .then(r => { if (!r.ok) throw new Error('Repositories unavailable'); return r.json() })
      .then(data => { if (active) { setRepos(Array.isArray(data) ? data : []); setRepoState('ready') } })
      .catch(() => { if (active) setRepoState('error') })
    return () => { active = false }
  }, [])

  const closeMenu = () => setMenuOpen(false)
  const nav = [['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Journey', '#journey'], ['GitHub', '#github']]
  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="wordmark" href="#home" onClick={closeMenu}><span className="mark">a.</span><span>Aakriti Sah</span></a>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let’s connect <ArrowUpRight size={14}/></a>
        </nav>
        <div className="header-actions">
          <button className="icon-button theme-toggle" aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`} onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
            {theme === 'light' ? <Moon size={17}/> : <Sun size={17}/>}
          </button>
          <button className="icon-button menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={19}/> : <Menu size={19}/>}</button>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot"/> OPEN TO LEARNING & COLLABORATION</div>
            <h1>Curious by nature.<br/><span>Learning by building.</span></h1>
            <p className="hero-lead">Hi, I’m <strong>Aakriti Sah</strong> — a Mechanical Engineering student at NIT Patna, exploring the world of Python, problem-solving, and Artificial Intelligence & Machine Learning.</p>
            <p className="hero-sub">I’m learning one concept at a time, experimenting with ideas, and turning what I learn into small, practical projects.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my projects <ArrowUpRight size={16}/></a>
              <a className="button button-quiet" href={GITHUB} target="_blank" rel="noreferrer"><Github size={17}/> View GitHub</a>
            </div>
            <div className="hero-meta"><span><GraduationCap size={15}/> NIT Patna</span><i/> <span><Code2 size={15}/> Python · AI/ML</span></div>
          </div>
          <div className="hero-art" aria-label="Decorative code illustration">
            <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/>
            <div className="code-window">
              <div className="window-top"><span/><span/><span/><small>learning.py</small></div>
              <div className="code-content">
                <div><b>01</b><span className="purple">class</span> <span className="blue">LearningJourney</span>:</div>
                <div><b>02</b>&nbsp;&nbsp;<span className="purple">def</span> <span className="yellow">__init__</span>(self):</div>
                <div><b>03</b>&nbsp;&nbsp;&nbsp;&nbsp;self.focus = [</div>
                <div><b>04</b>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="green">'Python'</span>,</div>
                <div><b>05</b>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="green">'Problem Solving'</span>,</div>
                <div><b>06</b>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="green">'AI / ML'</span></div>
                <div><b>07</b>&nbsp;&nbsp;&nbsp;&nbsp;]</div>
                <div><b>08</b>&nbsp;&nbsp;&nbsp;&nbsp;self.keep_going = <span className="orange">True</span></div>
                <div className="code-cursor"><b>09</b><span className="cursor"/> </div>
              </div>
              <div className="window-foot"><span><CircleDot size={11}/> learning in progress</span><span>Python 3</span></div>
            </div>
            <div className="float-chip chip-top"><Braces size={15}/> Curiosity</div>
            <div className="float-chip chip-bottom"><GitBranch size={15}/> Build · Learn · Repeat</div>
          </div>
          <a href="#about" className="scroll-hint">SCROLL TO EXPLORE <ArrowDownRight size={14}/></a>
        </section>

        <section className="intro-strip">
          <div className="section-wrap strip-inner"><span>MECHANICAL ENGINEERING</span><span className="strip-star">✳</span><span>COMPUTATIONAL THINKING</span><span className="strip-star">✳</span><span>ARTIFICIAL INTELLIGENCE</span><span className="strip-star">✳</span><span>LEARNING IN PUBLIC</span></div>
        </section>

        <section className="section-wrap section-block about-section" id="about">
          <div className="section-label">01 / A LITTLE ABOUT ME</div>
          <div className="about-grid">
            <div><h2>Different disciplines.<br/><em>One curious mind.</em></h2></div>
            <div className="about-text">
              <p>I’m a B.Tech student in Mechanical Engineering at <strong>NIT Patna</strong>, with a growing interest in programming and Artificial Intelligence & Machine Learning.</p>
              <p>I enjoy exploring how technology can solve real-world problems and turning concepts into practical applications. Right now, I’m focused on strengthening my programming fundamentals, practising Data Structures and Algorithms in Python, and building projects that help me learn through hands-on experience.</p>
              <p>I’m also interested in open-source development and the idea of learning alongside a community. I’m continuously exploring new technologies, improving my problem-solving skills, and expanding my technical knowledge.</p>
              <div className="signature">Always curious, always learning, and focused on building meaningful solutions.</div>
            </div>
          </div>
        </section>

        <section className="skills-band" id="skills">
          <div className="section-wrap section-block">
            <div className="section-label">02 / WHAT I’M WORKING WITH</div>
            <div className="section-heading-row"><h2>Skills & <em>toolkit</em></h2><p>A growing toolkit — built through practice, projects, and a willingness to keep learning.</p></div>
            <div className="skill-grid">
              <Skill icon={<Code2/>} title="Programming" items={['Python']} status="Building foundations"/>
              <Skill icon={<Layers3/>} title="CS fundamentals" items={['Data Structures', 'Algorithms']} status="Learning & practising"/>
              <Skill icon={<Terminal/>} title="Developer tools" items={['Git', 'GitHub', 'VS Code']} status="Using in projects"/>
              <Skill icon={<Sparkles/>} title="Currently exploring" items={['Machine Learning', 'Artificial Intelligence', 'Open Source']} status="Exploring"/>
            </div>
          </div>
        </section>

        <section className="section-wrap section-block projects-section" id="projects">
          <div className="section-label">03 / THINGS I’VE BUILT</div>
          <div className="section-heading-row"><h2>Learning through <em>projects.</em></h2><p>Small projects, real practice. Each one is a chance to understand a little more than I did before.</p></div>
          <div className="project-grid">
            {projects.map(p => <article className="project-card" key={p.name}>
              <div className="project-top"><span className="project-number">{p.number} / PROJECT</span><p className="project-type">{p.type}</p></div>
              <div className="project-visual"><div className="visual-grid"/><div className="project-icon"><p.icon size={32} strokeWidth={1.45}/></div><span className="visual-caption">A PROJECT IN PROGRESS</span></div>
              <div className="project-info"><h3>{p.name}</h3><p>{p.description}</p><div className="project-detail-note">Implementation details are available in the repository.</div>
                <div className="project-links"><a href={p.link} target="_blank" rel="noreferrer">View repository <ArrowUpRight size={15}/></a><a className="commit-link" href={p.commit} target="_blank" rel="noreferrer" title="Open supplied commit">Commit <GitCommitHorizontal size={14}/></a></div>
              </div>
            </article>)}
          </div>
          <div className="projects-foot"><span>More experiments will find their way here.</span><a href={GITHUB} target="_blank" rel="noreferrer">Explore all repositories <ArrowUpRight size={15}/></a></div>
        </section>

        <section className="journey-section" id="journey">
          <div className="section-wrap section-block">
            <div className="section-label">04 / THE WORK IN PROGRESS</div>
            <div className="section-heading-row"><h2>Currently <em>learning.</em></h2><p>Not a checklist to finish — a journey I’m enjoying, one step at a time.</p></div>
            <div className="learning-list">
              {learning.map(([title, desc, status], i) => <div className="learning-item" key={title}><span className="learning-index">0{i+1}</span><div className="learning-copy"><h3>{title}</h3><p>{desc}</p></div><span className="learning-status"><span/> {status}</span><ArrowUpRight className="learning-arrow" size={17}/></div>)}
            </div>
            <p className="journey-note"><BookOpen size={16}/> I believe progress comes from staying curious, asking questions, and being willing to start small.</p>
          </div>
        </section>

        <section className="section-wrap section-block github-section" id="github">
          <div className="section-label">05 / MY OPEN NOTEBOOK</div>
          <div className="github-layout">
            <div className="github-copy"><h2>A little more of<br/><em>my GitHub story.</em></h2><p>My GitHub is where I keep the things I’m trying, the projects I’m building, and the progress I make along the way.</p><a className="button button-primary" href={GITHUB} target="_blank" rel="noreferrer"><Github size={17}/> Visit my GitHub <ArrowUpRight size={15}/></a>
              {profile && <div className="github-mini-stats"><div><strong>{profile.public_repos ?? '—'}</strong><span>Public repositories</span></div><div><strong>{profile.followers ?? '—'}</strong><span>Followers</span></div></div>}
            </div>
            <div className="github-panel">
              <div className="panel-heading"><div><Github size={18}/><strong>Recent public repositories</strong></div><span>LIVE FROM GITHUB</span></div>
              {repoState === 'loading' && <div className="api-state"><span className="loader"/> Fetching public repositories…</div>}
              {repoState === 'error' && <div className="api-state">GitHub’s API is unavailable right now. <a href={GITHUB}>Browse repositories directly <ArrowUpRight size={13}/></a></div>}
              {repoState === 'ready' && repos.slice(0, 5).map(repo => <a className="repo-row" key={repo.id} href={repo.html_url} target="_blank" rel="noreferrer"><div><strong>{repo.name}</strong><span>{repo.description || 'A public repository from my learning journey.'}</span></div><small>{repo.language || 'Repository'} <ArrowUpRight size={13}/></small></a>)}
              <div className="panel-footer"><span><Activity size={14}/> Public profile data</span><a href={GITHUB} target="_blank" rel="noreferrer">See all on GitHub <ArrowRight size={14}/></a></div>
            </div>
          </div>
          <div className="contrib-card"><div className="contrib-heading"><div><GitBranch size={17}/><strong>Contribution activity</strong></div><span>PUBLIC ACTIVITY</span></div><p>A snapshot of public GitHub contributions. The graph is served by a third-party contribution chart.</p><div className="contrib-image-wrap"><img src="https://ghchart.rshah.org/2f776b/AakritiSah" alt="GitHub contribution graph for AakritiSah" loading="lazy" onError={e => { e.currentTarget.style.display='none'; e.currentTarget.nextSibling.style.display='block' }}/><span className="chart-fallback">Contribution graph unavailable at the moment. <a href={`${GITHUB}?tab=overview`}>View GitHub activity</a>.</span></div></div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner"><div className="section-label">06 / SAY HELLO</div><h2>Good things begin<br/>with a <em>conversation.</em></h2><p>I’m always happy to connect with people who enjoy learning, building, and sharing ideas.</p><div className="contact-actions"><a href={LINKEDIN} target="_blank" rel="noreferrer" className="button button-light"><Linkedin size={17}/> Connect on LinkedIn <ArrowUpRight size={15}/></a><a href={GITHUB} target="_blank" rel="noreferrer" className="contact-github"><Github size={18}/> GitHub <ArrowUpRight size={14}/></a></div></div>
        </section>
      </main>
      <footer className="footer"><div className="section-wrap footer-inner"><a className="wordmark" href="#home"><span className="mark">a.</span><span>Aakriti Sah</span></a><span>Made with curiosity & a little bit of code.</span><span>© {new Date().getFullYear()} Aakriti Sah</span></div></footer>
    </div>
  )
}

function Skill({ icon, title, items, status }) {
  return <article className="skill-card"><div className="skill-icon">{icon}</div><h3>{title}</h3><div className="skill-items">{items.map(x => <span key={x}>{x}</span>)}</div><p><span/> {status}</p></article>
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>)
