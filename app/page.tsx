import Link from "next/link";
import ProjectBrowser from "./components/project-browser";
import ThemeToggle from "./components/theme-toggle";
import { projects } from "./data/projects";

export default function Home() {
  const featured = projects.filter((project) => project.featured).slice(0, 4);

  return (
    <main id="top">
      <header className="site-header">
        <nav className="nav shell" aria-label="Main navigation">
          <Link className="brand" href="/" aria-label="Ajay Mishra home">AM<span>®</span></Link>
          <div className="nav-links">
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#approach">Approach</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="nav-actions">
            <ThemeToggle />
            <a className="nav-cta" href="https://github.com/ajaymishra14" target="_blank" rel="noopener noreferrer">GitHub <span>↗</span></a>
          </div>
        </nav>
      </header>

      <section className="hero shell">
        <div className="hero-main">
          <p className="eyebrow"><span className="eyebrow-dot" /> INDEPENDENT SOFTWARE BUILDER <span className="eyebrow-divider">/</span> COMPUTER SCIENCE</p>
          <h1>Engineering ideas into <em>useful software.</em></h1>
          <p className="hero-intro">
            I&apos;m <strong>Ajay Mishra</strong> — a Computer Science Engineering student building across AI, full-stack products, developer tools and applied technology.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#work">Explore selected work <span>↘</span></a>
            <a className="text-link" href="https://www.linkedin.com/in/ajaymishra14/" target="_blank" rel="noopener noreferrer">Connect on LinkedIn ↗</a>
          </div>
          <div className="hero-meta">
            <span>BASED IN INDIA</span>
            <span>AI / SOFTWARE / PRODUCT</span>
            <span>BUILDING IN PUBLIC</span>
          </div>
        </div>
        <aside className="hero-aside" aria-label="Current focus">
          <div className="hero-graphic">
            <div className="graphic-ring ring-one" />
            <div className="graphic-ring ring-two" />
            <div className="graphic-core">AM<span>.</span></div>
            <span className="graphic-coordinate coordinate-one">26°N</span>
            <span className="graphic-coordinate coordinate-two">80°E</span>
            <span className="graphic-cross cross-one">+</span>
            <span className="graphic-cross cross-two">+</span>
          </div>
          <div className="focus-note">
            <span className="mini-label">CURRENT INTERESTS</span>
            <p>AI systems, software architecture, programming languages and products with real-world utility.</p>
          </div>
        </aside>
      </section>

      <div className="ticker" aria-label="Areas of interest">
        <div className="ticker-track">
          <span>ARTIFICIAL INTELLIGENCE</span><b>✳</b><span>FULL-STACK ENGINEERING</span><b>✳</b><span>PROGRAMMING LANGUAGES</span><b>✳</b><span>APPLIED SYSTEMS</span><b>✳</b><span>ARTIFICIAL INTELLIGENCE</span><b>✳</b><span>FULL-STACK ENGINEERING</span>
        </div>
      </div>

      <section className="section shell featured-section" id="work">
        <div className="section-heading">
          <div>
            <p className="eyebrow">01 / SELECTED WORK</p>
            <h2>Ideas, explored<br />through <em>engineering.</em></h2>
          </div>
          <p className="section-aside">A selection of software products, AI experiments and systems I&apos;m building. Open any project to explore its scope, technology and available links.</p>
        </div>
        <div className="featured-grid">
          {featured.map((project) => (
            <Link className="featured-card" href={"/projects/" + project.slug} key={project.slug}>
              <div className="featured-card-top">
                <span>{project.number} / FEATURED</span>
                <span>{project.status}</span>
              </div>
              <div className="featured-visual" aria-hidden="true">
                <span className="featured-visual-number">{project.number}</span>
                <span className="featured-visual-rule" />
                <span className="featured-visual-type">{project.category}</span>
              </div>
              <div className="featured-card-copy">
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
              </div>
              <div className="featured-card-bottom"><span>View case study</span><span>↗</span></div>
            </Link>
          ))}
        </div>
        <div className="all-work-link"><Link href="#all-projects">Browse all {projects.length} projects <span>↘</span></Link></div>
      </section>

      <section className="about-band" id="about">
        <div className="shell about-layout">
          <div>
            <p className="eyebrow">02 / A LITTLE ABOUT ME</p>
            <h2>Curiosity is the<br />starting point.<br /><em>Building is the work.</em></h2>
          </div>
          <div className="about-body">
            <p className="about-lead">I enjoy understanding how things work — from the logic inside a compiler to the architecture behind a realtime application or an AI system.</p>
            <p>My work moves between product ideas and hands-on engineering. I explore the full journey: framing a problem, designing a system, implementing features, testing assumptions and improving the result.</p>
            <p>I&apos;m currently pursuing Computer Science Engineering and developing an independent body of work across software, AI and emerging technology.</p>
            <a className="text-link light-link" href="https://github.com/ajaymishra14" target="_blank" rel="noopener noreferrer">Explore my GitHub profile ↗</a>
          </div>
        </div>
      </section>

      <section className="section shell approach-section" id="approach">
        <div className="section-heading">
          <div>
            <p className="eyebrow">03 / HOW I THINK</p>
            <h2>From first principles<br />to <em>working products.</em></h2>
          </div>
          <p className="section-aside">I value clarity, useful outcomes and a strong understanding of the systems behind the interface.</p>
        </div>
        <div className="approach-grid">
          <article><span>01</span><h3>Understand</h3><p>Start with the problem, constraints and people who will use the product.</p></article>
          <article><span>02</span><h3>Architect</h3><p>Choose a clear structure and tools that fit the real requirements.</p></article>
          <article><span>03</span><h3>Build</h3><p>Implement in small, testable steps with attention to detail.</p></article>
          <article><span>04</span><h3>Improve</h3><p>Measure what works, fix what does not and keep learning.</p></article>
        </div>
      </section>

      <section className="projects-directory" id="all-projects">
        <div className="shell">
          <div className="section-heading directory-heading">
            <div>
              <p className="eyebrow">04 / PROJECT DIRECTORY</p>
              <h2>The wider <em>body of work.</em></h2>
            </div>
            <p className="section-aside">Search, filter and open every project. Live demos and repositories appear only where a link is available.</p>
          </div>
          <ProjectBrowser />
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="shell contact-inner">
          <p className="eyebrow">05 / CONTACT</p>
          <h2>Have an interesting<br />problem to <em>solve?</em></h2>
          <p>I&apos;m open to thoughtful conversations about software, AI, collaboration, internships and freelance web projects.</p>
          <div className="contact-actions">
            <a className="button button-light" href="https://www.linkedin.com/in/ajaymishra14/" target="_blank" rel="noopener noreferrer">Connect on LinkedIn ↗</a>
            <a className="contact-github" href="https://github.com/ajaymishra14" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          </div>
        </div>
      </section>

      <footer className="footer shell">
        <Link className="footer-brand" href="/">AM<span>®</span></Link>
        <span>© {new Date().getFullYear()} Ajay Mishra</span>
        <span>Designed with intent. Built with curiosity.</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
